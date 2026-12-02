import { FilteringExpressionsTree, FilteringLogic, IgxStringFilteringOperand, SortingDirection } from 'igniteui-angular/core';
import {
  IgxPivotDateDimension,
  IgxPivotNumericAggregate,
  IPivotConfiguration,
  IPivotDimension,
  IPivotValue,
  PivotAggregation
} from 'igniteui-angular/grids/core';
import { ChargingRecord } from '../../data/ev-charging-data';
import { CAL, ym } from './calendar';

/* ---------- ratio-of-sums aggregators: correct at every level ---------- */
const sum = (rows: ChargingRecord[], f: keyof ChargingRecord) =>
  rows.reduce((t, r) => t + (r[f] as number), 0);

export const utilization: PivotAggregation = (_m, data) => { const rows = (data ?? []) as ChargingRecord[]; return sum(rows, 'ChargingHours') / sum(rows, 'AvailableHours'); };
export const uptime: PivotAggregation = (_m, data) => { const rows = (data ?? []) as ChargingRecord[]; return 1 - sum(rows, 'DowntimeHours') / sum(rows, 'AvailableHours'); };
export const avgPrice: PivotAggregation = (_m, data) => { const rows = (data ?? []) as ChargingRecord[]; return sum(rows, 'RevenueEur') / sum(rows, 'EnergyKwh'); };
export const grossMargin: PivotAggregation = (_m, data) => { const rows = (data ?? []) as ChargingRecord[]; return (sum(rows, 'RevenueEur') - sum(rows, 'EnergyCostEur')) / sum(rows, 'EnergyKwh'); };
export const energyPerSession: PivotAggregation = (_m, data) => { const rows = (data ?? []) as ChargingRecord[]; return sum(rows, 'EnergyKwh') / sum(rows, 'Sessions'); };

/* ---------- formatters ---------- */
const nf0 = new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 });
const ok = (v: unknown): v is number => typeof v === 'number' && Number.isFinite(v);
export const fmtMwh = (v: number) => (ok(v) ? nf0.format(v / 1000) : '');
export const fmtEurK = (v: number) => (ok(v) ? nf0.format(v / 1000) : '');
export const fmtInt = (v: number) => (ok(v) ? nf0.format(v) : '');
export const fmtPct = (v: number) => (ok(v) ? (v * 100).toFixed(1) + '%' : '');
export const fmtEur2 = (v: number) => (ok(v) ? v.toFixed(2) : '');
export const fmt1 = (v: number) => (ok(v) ? v.toFixed(1) : '');

/* ---------- conditional styles (supported API: IPivotValue.styles) ---------- */
const r3 = (v: number) => Math.round(v * 1000) / 1000;
/** styles callbacks get (rowData, columnData); the aggregated value lives in rowData.aggregationValues. */
type Rec = { aggregationValues?: Map<string, unknown> };
const cell = (test: (v: number) => boolean) => (row: Rec, col: { field: string }) => {
  const value = row?.aggregationValues?.get(col.field);
  return ok(value) && test(r3(value));
};

/**
 * ▲▼ against the previous period, read from the same row record (public API: rowData.aggregationValues).
 * Field names are paths: '2026-Q2 2026-Utilization' -> previous '2026-Q1 2026-Utilization'; '2026-Utilization' -> '2025-Utilization'.
 * Q1 has no arrow (its previous quarter sits in the collapsed 2025 group).
 */
const prevField = (field: string): string | null => {
  const q = /^(\d{4})-Q([2-4]) \1-(.+)$/.exec(field);
  if (q) return `${q[1]}-Q${+q[2] - 1} ${q[1]}-${q[3]}`;
  const y = /^(\d{4})-([A-Za-z]+)$/.exec(field);
  if (y && +y[1] > CAL.prevYear) return `${+y[1] - 1}-${y[2]}`;
  return null;
};
const delta = (row: Rec, col: { field: string }) => {
  const prev = prevField(col.field);
  const v = row?.aggregationValues?.get(col.field), p = prev ? row?.aggregationValues?.get(prev) : undefined;
  return ok(v) && ok(p) ? v - p : 0;
};
const trend = (threshold: number, skip: (v: number) => boolean = () => false) => ({
  'trend-up': (row: Rec, col: { field: string }) => { const v = row?.aggregationValues?.get(col.field); return ok(v) && !skip(v) && delta(row, col) >= threshold; },
  'trend-down': (row: Rec, col: { field: string }) => { const v = row?.aggregationValues?.get(col.field); return ok(v) && !skip(v) && delta(row, col) <= -threshold; }
});

/** Data bar: one class per 5% step of value / 35%, plus tone classes. */
const barSteps: Record<string, unknown> = {};
for (let s = 5; s <= 100; s += 5) {
  barSteps[`bar-${s}`] = cell(v => Math.min(100, Math.max(5, Math.round((v / 0.35) * 20) * 5)) === s);
}
export const utilizationStyles = {
  ...trend(0.005),
  'data-bar': cell(() => true),
  ...barSteps,
  'bar-hot': cell(v => v >= 0.25),
  'bar-low': cell(v => v < 0.08)
};
export const uptimeStyles = {
  // no arrow on a pill: the pill already flags it
  ...trend(0.003, v => v < 0.98),
  'status-warn': cell(v => v >= 0.97 && v < 0.98),
  'status-error': cell(v => v < 0.97)
};
export const marginStyles = { 'status-error': cell(v => v < 0.25) };

/** Heatmap for Uptime (vendor x month): six tones from 'healthy' to 'commitment badly missed'. */
export const uptimeHeatStyles = {
  'heat': cell(() => true),
  'heat-0': cell(v => v >= 0.99),
  'heat-1': cell(v => v >= 0.985 && v < 0.99),
  'heat-2': cell(v => v >= 0.98 && v < 0.985),
  'heat-3': cell(v => v >= 0.97 && v < 0.98),
  'heat-4': cell(v => v >= 0.93 && v < 0.97),
  'heat-5': cell(v => v < 0.93)
};

/**
 * Structure classes added to every value: total and region rows, and the summary column of an
 * expanded column group (a value column whose parent group also holds child groups).
 */
type Row = { dimensions?: { memberName: string }[] };
type Col = { parent?: { children?: { toArray?: () => { columnGroup: boolean }[] } | { columnGroup: boolean }[] } };
const dims = (r: Row) => (r?.dimensions ?? []).map(d => d.memberName);
const isSummaryCol = (c: Col) => {
  const kids = c?.parent?.children as any;
  const list: { columnGroup: boolean }[] = kids?.toArray ? kids.toArray() : kids ?? [];
  return list.some(k => k.columnGroup);
};
export const structureStyles = {
  'row-total': (r: Row) => dims(r).includes('AllRegions'),
  'row-region': (r: Row) => dims(r).includes('Region'),
  'col-summary': (_r: Row, c: Col) => isSummaryCol(c)
};

/* ---------- values ---------- */
const sumAgg = { key: 'SUM', label: 'Sum', aggregator: IgxPivotNumericAggregate.sum };
const ratio = (label: string, aggregator: PivotAggregation) => ({ key: 'RATIO', label, aggregator });

export function values(enabled: string[], opts: { uptimeHeatmap?: boolean } = {}): IPivotValue[] {
  const all: IPivotValue[] = [
    { member: 'Sessions', displayName: 'Sessions', aggregate: sumAgg, formatter: fmtInt, enabled: false },
    { member: 'EnergyKwh', displayName: 'Energy', aggregate: sumAgg, formatter: fmtMwh, enabled: false,
      aggregateList: [sumAgg, { key: 'AVG', label: 'Average', aggregator: IgxPivotNumericAggregate.average },
                      { key: 'MAX', label: 'Max', aggregator: IgxPivotNumericAggregate.max }] },
    { member: 'RevenueEur', displayName: 'Revenue', aggregate: sumAgg, formatter: fmtEurK, enabled: false },
    { member: 'EnergyCostEur', displayName: 'Energy cost', aggregate: sumAgg, formatter: fmtEurK, enabled: false },
    { member: 'Utilization', displayName: 'Utilization', aggregate: ratio('Charging / available hours', utilization),
      formatter: fmtPct, styles: utilizationStyles, enabled: false },
    { member: 'Uptime', displayName: 'Uptime', aggregate: ratio('1 - downtime / available hours', uptime),
      formatter: fmtPct, styles: uptimeStyles, enabled: false },
    { member: 'AvgPrice', displayName: 'Avg price', aggregate: ratio('Revenue / energy', avgPrice), formatter: fmtEur2, enabled: false },
    { member: 'GrossMargin', displayName: 'Margin', aggregate: ratio('(Revenue - cost) / energy', grossMargin),
      formatter: fmtEur2, styles: marginStyles, enabled: false },
    { member: 'EnergyPerSession', displayName: 'Avg kWh', aggregate: ratio('Energy / sessions', energyPerSession), formatter: fmt1, enabled: false }
  ];
  if (opts.uptimeHeatmap) all.find(v => v.member === 'Uptime')!.styles = uptimeHeatStyles;
  for (const v of all) {
    v.styles = { ...structureStyles, ...(v.styles ?? {}) };
    // All measures are numbers: right-aligned header and cells, also for the ratio values.
    v.dataType = 'number';
  }
  // enabled values first, in the requested order; the rest stay available in the data selector
  const on = enabled.map(m => ({ ...all.find(v => v.member === m)!, enabled: true }));
  return [...on, ...all.filter(v => !enabled.includes(v.member))];
}

/* ---------- dimensions ---------- */
const months = (opened: string, month: string) => (Date.parse(month) - Date.parse(opened)) / (30.44 * 864e5);
export const maturity = (r: ChargingRecord) => {
  const m = months(r.OpenedDate, r.Month);
  return m < 6 ? 'New' : m <= 18 ? 'Ramping' : 'Mature';
};
export const period = (r: ChargingRecord) =>
  r.Month < ym(CAL.year, 1) ? String(CAL.prevYear) : `Q${Math.floor((+r.Month.slice(5, 7) - 1) / 3) + 1} ${CAL.year}`;

/** Country flags as emoji in the member value (public memberFunction); a flag-only web font draws them on Windows too. */
const CODES: Record<string, string> = { Germany: 'DE', Netherlands: 'NL', France: 'FR', Spain: 'ES', Italy: 'IT', Poland: 'PL', Romania: 'RO', Bulgaria: 'BG' };
const flagEmoji = (code: string) => String.fromCodePoint(...[...code].map(c => 0x1f1e6 + c.charCodeAt(0) - 65));
export const withFlag = (country: string) => (CODES[country] ? `${flagEmoji(CODES[country])} ${country}` : country);

/** ' 50 kW' < '150 kW' < '350 kW' as text; HTML does not render the leading space. */
export const tierKey = (tier: string) => tier.padStart(6, ' ');

export const geography = (width = '240px'): IPivotDimension => ({
  memberName: 'AllRegions', displayName: 'Geography', memberFunction: () => 'All regions', enabled: true, width,
  childLevel: { memberName: 'Region', enabled: true,
    childLevel: { memberName: 'Country', enabled: true, memberFunction: (r: ChargingRecord) => withFlag(r.Country),
      childLevel: { memberName: 'City', enabled: true,
        childLevel: { memberName: 'Site', enabled: true } } } }
});
const time = (months = true, width = '112px') => {
  const d = new IgxPivotDateDimension({ memberName: 'Month', displayName: 'Time', enabled: true, width },
    { total: false, years: true, quarters: true, months, fullDate: false });
  // The generated year / quarter / month levels do not inherit the width; set it on each level.
  for (let l: IPivotDimension | undefined = d; l; l = l.childLevel) l.width = width;
  // Short labels as in the design: 'Q3 2026' and 'Jul' (public memberFunction on the generated levels).
  const date = (r: any) => new Date(r.Month);
  const quarter = d.childLevel;
  if (quarter) {
    quarter.memberFunction = r => `Q${Math.floor(date(r).getMonth() / 3) + 1} ${date(r).getFullYear()}`;
    if (quarter.childLevel) quarter.childLevel.memberFunction = r => date(r).toLocaleString('en-US', { month: 'short' });
  }
  return d;
};


function equals(field: string, value: string) {
  const tree = new FilteringExpressionsTree(FilteringLogic.Or, field);
  tree.filteringOperands.push({ fieldName: field, searchVal: value, condition: IgxStringFilteringOperand.instance().condition('equals') });
  return tree;
}
const dim = (memberName: string, displayName: string, extra: Partial<IPivotDimension> = {}): IPivotDimension =>
  ({ memberName, displayName, enabled: true, ...extra });
const maturityDim = (filter?: string) => dim('SiteMaturity', 'Site maturity', { memberFunction: maturity, ...(filter ? { filter: equals('SiteMaturity', filter) } : {}) });

/* ---------- the three saved views from the use case ---------- */
export interface ViewState {
  /** Row members to collapse (default expand state is true). */
  collapseRows: string[];
  /** Column group fields to collapse after the columns are generated ('2025', '2026-Q1 2026'). */
  collapseColumns: string[];
  /** Sort by a value column: [column-group header, value header, direction]. */
  sortBy?: [string, string, SortingDirection];
}
const COUNTRIES = ['Germany', 'Netherlands', 'France', 'Spain', 'Italy', 'Poland', 'Romania', 'Bulgaria'].map(withFlag);
export const VIEWS: { id: string; label: string; config: () => IPivotConfiguration; state: ViewState }[] = [
  {
    id: 'overview', label: 'Network overview',
    config: () => ({
      rows: [geography()],
      columns: [time(false, '416px')],
      values: values(['EnergyKwh', 'RevenueEur', 'Utilization', 'Uptime']),
      filters: [dim('LocationType', 'Location type'), dim('PowerTier', 'Power tier'), dim('Vendor', 'Vendor'),
                dim('DayType', 'Day type'), maturityDim()]
    }),
    state: { collapseRows: COUNTRIES, collapseColumns: [String(CAL.prevYear)] }
  },
  {
    id: 'vendor', label: 'Tessera uptime by month',
    config: () => ({
      rows: [dim('Vendor', 'Vendor', { sortDirection: SortingDirection.Asc, width: '130px' }),
             // As text '150 kW' sorts before '50 kW'; pad to equal length so the text sort is numeric (leading space is not rendered).
             dim('PowerTier', 'Power tier', { sortDirection: SortingDirection.Asc, width: '150px', memberFunction: (r: ChargingRecord) => tierKey(r.PowerTier) }),
             dim('LocationType', 'Location type', { sortDirection: SortingDirection.Asc, width: '170px' })],
      columns: [time(true, '112px')],
      values: values(['Uptime'], { uptimeHeatmap: true }),
      filters: [dim('Country', 'Geography', { filter: equals('Country', 'Germany') }), dim('DayType', 'Day type'), maturityDim()]
    }),
    state: { collapseRows: [], collapseColumns: [String(CAL.prevYear), ...Array.from({ length: CAL.q - 1 }, (_, i) => `${CAL.year}-Q${i + 1} ${CAL.year}`)] }
  },
  {
    id: 'weekends', label: 'Motorway weekends',
    config: () => ({
      rows: [geography('280px')],
      columns: [dim('DayType', 'Day type', { width: '416px' })],
      values: values(['Sessions', 'EnergyKwh', 'Utilization', 'EnergyPerSession']),
      filters: [dim('Period', 'Time', { memberFunction: period, filter: equals('Period', CAL.anchor) }),
                dim('LocationType', 'Location type', { filter: equals('LocationType', 'Motorway corridor') }),
                maturityDim('Mature'), dim('PowerTier', 'Power tier'), dim('Vendor', 'Vendor')]
    }),
    state: {
      collapseRows: [...['France', 'Netherlands', 'Spain', 'Italy', 'Poland', 'Romania', 'Bulgaria'].map(withFlag), 'Southern Europe',
                     'Central and Eastern Europe', 'Hannover', 'Berlin', 'Köln', 'München', 'Leipzig', 'Hamburg', 'Stuttgart', 'Frankfurt'],
      collapseColumns: [],
      sortBy: ['Weekend', 'Utilization', SortingDirection.Desc]
    }
  }
];
