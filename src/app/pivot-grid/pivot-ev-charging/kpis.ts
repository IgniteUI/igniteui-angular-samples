import { ChargingRecord } from '../../data/ev-charging-data';
import { maturity } from './pivot-config';
import { CAL, CURRENT_QUARTER_START, monLong, monShort, qFirst, qLast, ym } from './calendar';

/** KPI cards shown above the grid for each saved view, computed from the same records. */
/** Card status: a 4 px accent on the left (warning, error) and a red value (error). */
export type Status = 'none' | 'warning' | 'error';
export interface Kpi {
  /** Shown in uppercase: what and when, e.g. 'Network uptime · Q3 2026'. */
  label: string;
  value: string;
  /** Change chip: green ▲ when good, red ▼ when bad. */
  change?: { text: string; good: boolean; up: boolean };
  /** Grey text after the chip (or alone). */
  comparison: string;
  status: Status;
  /** Optional link to another saved view. */
  action?: { label: string; view: string };
  /** Value updates live (shown with a green dot). */
  live?: boolean;
  /** Smaller unit after the value. */
  unit?: string;
}

type Pred = (r: ChargingRecord) => boolean;
const sum = (rows: ChargingRecord[], k: keyof ChargingRecord) => rows.reduce((a, r) => a + (r[k] as number), 0);
const uptime = (rows: ChargingRecord[]) => 1 - sum(rows, 'DowntimeHours') / sum(rows, 'AvailableHours');
const util = (rows: ChargingRecord[]) => sum(rows, 'ChargingHours') / sum(rows, 'AvailableHours');
const pct = (v: number) => (v * 100).toFixed(1) + '%';
const pp = (v: number) => (v >= 0 ? '+' : '−') + Math.abs(v * 100).toFixed(1) + ' pp';
/** A change chip; `higherIsGood` decides the colour. */
const chg = (d: number, text: string, higherIsGood = true) => ({ text, up: d >= 0, good: (d >= 0) === higherIsGood });
const ppAbs = (v: number) => Math.abs(v * 100).toFixed(1) + ' pp';
const nf = new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 });
const uptimeStatus = (v: number): Status => (v < 0.97 ? 'error' : v < 0.98 ? 'warning' : 'none');

const between = (from: string, to: string): Pred => r => r.Month >= from && r.Month <= to;
// periods relative to today (see data/calendar.ts): the anchor quarter is the last complete one
const Y = CAL.year, PY = CAL.prevYear;
const AQ = between(qFirst(Y, CAL.q), qLast(Y, CAL.q));
const PQ = between(qFirst(CAL.prevQ.y, CAL.prevQ.q), qLast(CAL.prevQ.y, CAL.prevQ.q));
const YTD = between(ym(Y, 1), ym(Y, CAL.lastMonth));
const PREV_YEAR = between(ym(PY, 1), ym(PY, 12));
/** pp change; hidden when it rounds to 0.0 pp, so no green ▲ for no change. */
const ppChg = (d: number) => (Math.abs(d) < 0.0005 ? undefined : chg(d, ppAbs(d)));
const kwhFmt = new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 });
const dec1 = new Intl.NumberFormat('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const and = (...ps: Pred[]): Pred => r => ps.every(p => p(r));

export function kpis(view: string, data: ChargingRecord[], now = Date.now()): Kpi[] {
  const where = (...ps: Pred[]) => data.filter(and(...ps));
  const de: Pred = r => r.Country === 'Germany';

  if (view === 'overview') {
    const netQ = uptime(where(AQ)), netP = uptime(where(PQ));
    const deQ = uptime(where(AQ, de)), deP = uptime(where(PQ, de));
    const uY = util(where(YTD)), uP = util(where(PREV_YEAR));
    // Live: energy to date = complete months + an estimate for the elapsed part of the current quarter.
    const eAnchor = sum(where(AQ), 'EnergyKwh');
    const qStart = CURRENT_QUARTER_START.getTime();
    const elapsed = Math.max(0, (now - qStart) / 1000);
    // The live year is the current quarter's year (in Q1 it is a new year: only the estimate counts).
    const liveYear = CURRENT_QUARTER_START.getFullYear();
    const newYear = liveYear > Y;
    // Same period one year earlier: the same complete months, plus the same share of that year's version of the current quarter.
    const cmpYear = liveYear - 1, nq = Math.floor(CURRENT_QUARTER_START.getMonth() / 3) + 1;
    const cmpQuarterSeconds = (new Date(cmpYear, 3 * nq, 1).getTime() - new Date(cmpYear, 3 * nq - 3, 1).getTime()) / 1000;
    const eCmpQ = sum(where(between(qFirst(cmpYear, nq), qLast(cmpYear, nq))), 'EnergyKwh');
    const eCmpDone = newYear ? 0 : sum(where(between(ym(cmpYear, 1), ym(cmpYear, CAL.lastMonth))), 'EnergyKwh');
    const share = Math.min(1, elapsed / cmpQuarterSeconds);
    const ePrev = eCmpDone + eCmpQ * share;
    // Estimate for the current quarter: last year's same quarter, grown like the anchor quarter grew year on year.
    const growth = eAnchor / sum(where(between(qFirst(PY, CAL.q), qLast(PY, CAL.q))), 'EnergyKwh');
    const eLive = (newYear ? 0 : sum(where(YTD), 'EnergyKwh')) + eCmpQ * growth * share;
    return [
      { label: `Network uptime · ${CAL.anchor}`, value: pct(netQ), change: ppChg(netQ - netP), comparison: `vs ${CAL.prevQ.label}`, status: uptimeStatus(netQ) },
      { label: `Germany uptime · ${CAL.anchor}`, value: pct(deQ), change: ppChg(deQ - deP), comparison: `vs ${CAL.prevQ.label} · target 97%`, status: uptimeStatus(deQ),
        action: { label: 'See vendors', view: 'vendor' } },
      { label: `Utilization · ${Y} to date`, value: pct(uY), change: ppChg(uY - uP), comparison: `vs ${PY}`, status: 'none' },
      { label: `Energy delivered · ${liveYear} to date`, value: kwhFmt.format(eLive), unit: 'kWh', change: chg(eLive - ePrev, Math.abs((eLive / ePrev - 1) * 100).toFixed(1) + '%'),
        comparison: `vs same period ${cmpYear}`, status: 'none', live: true }
    ];
  }

  if (view === 'vendor') {
    const last = between(ym(Y, CAL.lastMonth), ym(Y, CAL.lastMonth)), first = between(ym(Y, CAL.firstMonth), ym(Y, CAL.firstMonth));
    const tess: Pred = r => r.Vendor === 'Tessera';
    const tLast = uptime(where(de, tess, last)), tFirst = uptime(where(de, tess, first));
    const others = [...new Set(where(de).map(r => r.Vendor))].filter(v => v !== 'Tessera')
      .map(v => uptime(where(de, last, r => r.Vendor === v)));
    // Live: the outage started in the second month of the anchor quarter and is still going on.
    const outStart = CAL.lastMonth - 1;
    const outage = between(ym(Y, outStart), ym(Y, CAL.lastMonth));
    const lastMonthSeconds = (new Date(Y, CAL.lastMonth, 1).getTime() - new Date(Y, CAL.lastMonth - 1, 1).getTime()) / 1000;
    const rateNow = sum(where(de, tess, last), 'DowntimeHours') / lastMonthSeconds; // downtime hours per second
    const ratePrev = sum(where(de, tess, PQ), 'DowntimeHours') / ((new Date(CAL.prevQ.y, 3 * CAL.prevQ.q, 1).getTime() - new Date(CAL.prevQ.y, 3 * CAL.prevQ.q - 3, 1).getTime()) / 1000);
    const downLive = sum(where(de, tess, outage), 'DowntimeHours') + rateNow * Math.max(0, (now - CURRENT_QUARTER_START.getTime()) / 1000);
    const sites = new Set(where(de, tess).map(r => r.Site)).size;
    const lastLabel = `${monShort(CAL.lastMonth)} ${Y}`;
    return [
      { label: `Tessera uptime · ${lastLabel}`, value: pct(tLast), change: ppChg(tLast - tFirst), comparison: `since ${monLong(CAL.firstMonth)}`, status: uptimeStatus(tLast) },
      { label: `Other vendors · ${lastLabel}`, value: pct(Math.min(...others)), comparison: 'lowest of Altior and Halden', status: uptimeStatus(Math.min(...others)) },
      { label: `Tessera downtime · since ${monShort(outStart)}`, value: dec1.format(downLive), unit: 'h', change: chg(1, (rateNow / ratePrev).toFixed(1) + '×', false),
        comparison: `hourly rate vs ${CAL.prevQ.label}`, status: 'error', live: true },
      // the sample data has sites, not connectors (the design shows connectors: 140)
      { label: 'Tessera sites · Germany', value: String(sites), comparison: `all 350 kW · ${CAL.anchor}`, status: 'none',
        action: { label: 'Weekend pressure', view: 'weekends' } }
    ];
  }

  // weekends: the anchor quarter, motorway corridor, mature sites (the view's filters)
  const scope = and(AQ, r => r.LocationType === 'Motorway corridor', r => maturity(r) === 'Mature');
  const we: Pred = r => r.DayType === 'Weekend', wd: Pred = r => r.DayType === 'Weekday';
  const uWe = util(where(scope, we)), uWd = util(where(scope, wd));
  // German cities at weekends (the grid shows city level for Germany)
  const byCity = [...new Set(where(scope, de).map(r => r.City))].map(c => ({ c, u: util(where(scope, we, de, r => r.City === c)) }));
  const top = [...byCity].sort((a, b) => b.u - a.u)[0];
  const hot = byCity.filter(x => x.u >= 0.25).length;
  const kwh = (rows: ChargingRecord[]) => sum(rows, 'EnergyKwh') / sum(rows, 'Sessions');
  return [
    { label: `Weekend utilization · ${CAL.anchor}`, value: pct(uWe), change: ppChg(uWe - uWd), comparison: 'vs weekdays', status: uWe >= 0.25 ? 'warning' : 'none' },
    { label: 'Busiest city · weekends', value: pct(top.u), comparison: `${top.c}${top.u >= 0.25 ? ' · over 25%' : ''}`, status: top.u >= 0.25 ? 'warning' : 'none' },
    { label: 'German cities at 25%+ · weekends', value: `${hot} of ${byCity.length}`, comparison: 'expansion candidates', status: 'warning' },
    { label: 'Energy per session · weekends', value: kwh(where(scope, we)).toFixed(1) + ' kWh',
      change: chg(kwh(where(scope, we)) - kwh(where(scope, wd)), Math.abs(kwh(where(scope, we)) - kwh(where(scope, wd))).toFixed(1) + ' kWh'),
      comparison: 'vs weekdays', status: 'none', action: { label: 'Back to overview', view: 'overview' } }
  ];
}
