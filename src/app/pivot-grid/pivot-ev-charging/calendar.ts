import { CHARGING_DATA, ChargingRecord } from '../../data/ev-charging-data';

/**
 * Dates relative to today, so the sample always looks recent.
 * The story is anchored on the last complete quarter (in November 2026 that is Q3 2026).
 * The data covers the whole previous year and the current year up to the end of that quarter.
 *
 * The generated template covers 2025-01 to 2026-09 with Q3 2026 as its anchor; it is re-dated here:
 *  - previous-year months use the 2025 template months,
 *  - current-year months use the 2026 template months (Oct-Dec, which the template lacks, use 2025 + 8% growth),
 *  - the Tessera outage (template: Aug-Sep 2026) moves to the last two months of the anchor quarter.
 */
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const MONTH = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

const today = new Date();
let year = today.getFullYear();
let q = Math.floor(today.getMonth() / 3); // the previous quarter, 1-based (0 = Q4 of last year)
if (q === 0) { q = 4; year -= 1; }

export const CAL = {
  year,
  prevYear: year - 1,
  q,
  /** 'Q3 2026' */
  anchor: `Q${q} ${year}`,
  /** previous quarter label as used in comparisons: 'Q2', or 'Q4 2025' across a year boundary */
  prevQ: q === 1 ? { y: year - 1, q: 4, label: `Q4 ${year - 1}` } : { y: year, q: q - 1, label: `Q${q - 1}` },
  firstMonth: 3 * q - 2,
  lastMonth: 3 * q
};
export const pad = (n: number) => String(n).padStart(2, '0');
export const ym = (y: number, m: number) => `${y}-${pad(m)}-01`;
export const monShort = (m: number) => MON[m - 1];
export const monLong = (m: number) => MONTH[m - 1];
export const qFirst = (y: number, qq: number) => ym(y, 3 * qq - 2);
export const qLast = (y: number, qq: number) => ym(y, 3 * qq);
/** Start of the current (incomplete) quarter, for the live estimate. */
export const CURRENT_QUARTER_START = new Date(CAL.lastMonth === 12 ? CAL.year + 1 : CAL.year, CAL.lastMonth === 12 ? 0 : CAL.lastMonth, 1);

/* ---------- re-date the template ---------- */
const GROWTH = 1.08;
const ACTIVITY: (keyof ChargingRecord)[] = ['Sessions', 'EnergyKwh', 'RevenueEur', 'EnergyCostEur', 'ChargingHours'];
const index = new Map<string, ChargingRecord>();
const key = (r: { Site: string; DayType: string }, month: string) => `${r.Site}|${r.DayType}|${month}`;
for (const r of CHARGING_DATA) index.set(key(r, r.Month), r);
const sites = [...new Map(CHARGING_DATA.map(r => [`${r.Site}|${r.DayType}`, r])).values()];
const downRatio = (r: ChargingRecord | undefined) => (r && r.AvailableHours ? r.DowntimeHours / r.AvailableHours : undefined);
const shiftYears = (date: string, dy: number) => `${+date.slice(0, 4) + dy}${date.slice(4)}`;

function rebase(): ChargingRecord[] {
  const out: ChargingRecord[] = [];
  const dy = CAL.year - 2026;
  const outage = [CAL.lastMonth - 1, CAL.lastMonth];
  const months: [number, number][] = [];
  for (let m = 1; m <= 12; m++) months.push([CAL.prevYear, m]);
  for (let m = 1; m <= CAL.lastMonth; m++) months.push([CAL.year, m]);
  for (const s of sites) {
    for (const [y, m] of months) {
      let src: ChargingRecord | undefined, scale = 1;
      if (y === CAL.prevYear) src = index.get(key(s, ym(2025, m)));
      else if (m <= 9) src = index.get(key(s, ym(2026, m)));
      else { src = index.get(key(s, ym(2025, m))) ?? index.get(key(s, ym(2026, 9))); scale = GROWTH; }
      if (!src) continue; // site not open yet in that month of the template
      const r = { ...src, Month: ym(y, m), OpenedDate: shiftYears(src.OpenedDate, dy) } as ChargingRecord;
      for (const k of ACTIVITY) (r as any)[k] = (src[k] as number) * scale;
      if (r.Vendor === 'Tessera') {
        // outage only in the last two months of the anchor quarter
        const inOutage = y === CAL.year && outage.includes(m);
        const ratio = inOutage
          ? downRatio(index.get(key(s, ym(2026, m === outage[0] ? 8 : 9))))
          : src.Month === ym(2026, 8) || src.Month === ym(2026, 9) ? downRatio(index.get(key(s, ym(2026, 7)))) : undefined;
        if (ratio !== undefined) r.DowntimeHours = r.AvailableHours * ratio;
      }
      out.push(r);
    }
  }
  return out;
}

export const DATA: ChargingRecord[] = rebase();
