import { AfterViewChecked, ChangeDetectionStrategy, Component, DestroyRef, ElementRef, ViewEncapsulation, booleanAttribute, computed, inject, input, signal, viewChild } from '@angular/core';
import { IgxButtonDirective, IgxIconButtonDirective, IgxTooltipDirective, IgxTooltipTargetDirective } from 'igniteui-angular/directives';
import { IgxButtonGroupComponent } from 'igniteui-angular/button-group';
import { IgxIconComponent } from 'igniteui-angular/icon';
import { IgxBadgeComponent } from 'igniteui-angular/badge';
import { IgxCardActionsComponent, IgxCardComponent, IgxCardContentDirective } from 'igniteui-angular/card';
import { IgxChipComponent } from 'igniteui-angular/chips';
import { IgxPrefixDirective } from 'igniteui-angular/input-group';
import { IgxStringFilteringOperand } from 'igniteui-angular/core';
import { IgxPivotDataSelectorComponent, IgxPivotGridComponent, IgxPivotValueChipTemplateDirective } from 'igniteui-angular/grids/pivot-grid';
import { IgxExcelExporterOptions, IgxExcelExporterService, IgxGridToolbarActionsComponent, IgxGridToolbarComponent, IgxGridToolbarTitleComponent, IPivotConfiguration } from 'igniteui-angular/grids/core';
import { CAL, DATA, monLong } from './calendar';
import { VIEWS, ViewState, tierKey } from './pivot-config';
import { kpis } from './kpis';

@Component({
  host: { '(document:keydown.escape)': 'onEscape()', '[class.docs]': 'docs()' },
  selector: 'app-pivot-ev-charging',
  imports: [IgxGridToolbarComponent, IgxGridToolbarTitleComponent, IgxGridToolbarActionsComponent, IgxIconButtonDirective, IgxTooltipDirective, IgxTooltipTargetDirective, IgxCardComponent, IgxCardContentDirective, IgxCardActionsComponent, IgxButtonGroupComponent, IgxPivotGridComponent, IgxPivotValueChipTemplateDirective, IgxPivotDataSelectorComponent, IgxButtonDirective,
            IgxIconComponent, IgxBadgeComponent,
            IgxChipComponent, IgxPrefixDirective],
  providers: [IgxExcelExporterService],
  templateUrl: './pivot-ev-charging.component.html',
  styleUrl: './pivot-ev-charging.component.scss',
  // The cell classes from IPivotValue.styles land inside the grid's own elements, so the styles are not encapsulated;
  // every rule is scoped under the app-pivot-ev-charging element instead.
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.Eager
})
export class PivotEvChargingComponent implements AfterViewChecked {
  protected readonly data = DATA;
  /** Docs page variant: only the grid, with Reset, Legend and Fields in its toolbar (no KPI cards, views, export or chips). */
  public readonly docs = input(false, { transform: booleanAttribute });
  protected readonly cal = CAL;
  /** Title in the grid toolbar (igx-grid-toolbar-title): the view name, or the sample name on the docs page. */
  protected readonly toolbarTitle = computed(() => this.docs() ? 'Charging network performance' : (VIEWS.find(v => v.id === this.active())?.label ?? ''));
  protected readonly monthName = monLong;
  /** Clock for the live KPI value; ticks every 2 s. */
  private readonly now = signal(Date.now());
  private readonly tick = setInterval(() => this.now.set(Date.now()), 2000);
  private readonly stopTick = inject(DestroyRef).onDestroy(() => clearInterval(this.tick));
  protected readonly views = VIEWS;
  protected readonly active = signal(VIEWS[0].id);
  protected config: IPivotConfiguration = VIEWS[0].config();
  protected readonly cards = computed(() => kpis(this.active(), DATA, this.now()));

  /** Fields panel (pivot data selector) is closed by default so the grid gets the room in a 1100 px docs column. */
  protected readonly fieldsOpen = signal(false);
  protected readonly hasSelection = signal(false);

  /* Cell styles legend: shown over the grid on the first visit, then behind the Legend button.
     On close it shrinks into the button (Web Animations API) so people see where to reopen it. */
  private static readonly LEGEND_KEY = 'ev-pivot-legend-seen';
  protected readonly legendOpen = signal(!PivotEvChargingComponent.legendSeen());
  private readonly legendBtn = viewChild.required('legendBtn', { read: ElementRef<HTMLElement> });
  private readonly legendPanel = viewChild('legendPanel', { read: ElementRef<HTMLElement> });
  private animateLegendIn = false;
  private static legendSeen(): boolean { try { return localStorage.getItem(PivotEvChargingComponent.LEGEND_KEY) === '1'; } catch { return false; } }
  private static reducedMotion(): boolean { return typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches; }
  /** Transform that maps the panel onto the button. */
  private toButton(panel: HTMLElement, btn: HTMLElement): string {
    const p = panel.getBoundingClientRect(), b = btn.getBoundingClientRect();
    const dx = b.left + b.width / 2 - (p.left + p.width / 2), dy = b.top + b.height / 2 - (p.top + p.height / 2);
    return `translate(${dx}px, ${dy}px) scale(${b.width / p.width}, ${b.height / p.height})`;
  }
  protected toggleLegend() {
    if (this.legendOpen()) { this.closeLegend(); return; }
    this.animateLegendIn = true;
    this.legendOpen.set(true);
  }
  protected onEscape() { if (this.legendOpen()) this.closeLegend(); }
  protected closeLegend() {
    try { localStorage.setItem(PivotEvChargingComponent.LEGEND_KEY, '1'); } catch { /* storage unavailable: show again next time */ }
    const panel = this.legendPanel()?.nativeElement, btn = this.legendBtn().nativeElement;
    if (!panel || !panel.animate || PivotEvChargingComponent.reducedMotion()) { this.legendOpen.set(false); btn.focus(); return; }
    const anim = panel.animate(
      [{ transform: 'none', opacity: 1 }, { transform: this.toButton(panel, btn), opacity: 0.3 }],
      { duration: 450, easing: 'cubic-bezier(0.4, 0, 0.2, 1)', fill: 'forwards' });
    anim.onfinish = () => {
      this.legendOpen.set(false);
      btn.focus();
      btn.animate([{ backgroundColor: 'var(--ig-primary-50)' }, { backgroundColor: 'transparent' }], { duration: 700, easing: 'ease-out' });
    };
  }

  protected readonly grid = viewChild.required<IgxPivotGridComponent>('grid');

  constructor(private readonly excel: IgxExcelExporterService) {}

  private pendingState: ViewState | null = VIEWS[0].state;

  /** Quick filters: power tier chips that call the pivot grid's public filterDimension(). */
  protected readonly tiers = ['50 kW', '150 kW', '350 kW'].map(label => ({
    label, cls: 'tier-' + label.split(' ')[0]
  }));
  protected readonly selectedTiers = signal<ReadonlySet<string>>(new Set());

  protected toggleTier(label: string) {
    const next = new Set(this.selectedTiers());
    if (next.has(label)) next.delete(label); else next.add(label);
    this.applyTiers(next);
  }
  protected clearTiers() { this.applyTiers(new Set()); }

  private applyTiers(selected: Set<string>) {
    this.selectedTiers.set(selected);
    const cfg = this.grid().pivotConfiguration;
    const dim = [...cfg.rows ?? [], ...cfg.columns ?? [], ...cfg.filters ?? []].find(d => d.memberName === 'PowerTier');
    if (!dim) return;
    // An empty selection means "all tiers".
    // Values must match the dimension's members, which may be padded by its memberFunction.
    const raw = selected.size ? [...selected] : this.tiers.map(t => t.label);
    const values = new Set(dim.memberFunction ? raw.map(tierKey) : raw);
    this.grid().filterDimension(dim, values, IgxStringFilteringOperand.instance().condition('in'));
  }

  /** Back to the view's initial state: configuration, filters, expansion and sorting (the panels stay as they are). */
  protected reset() { this.show(this.active()); }

  protected show(id: string) {
    this.grid().deselectAllRows();
    this.hasSelection.set(false);
    const v = VIEWS.find(x => x.id === id)!;
    this.selectedTiers.set(new Set());
    this.active.set(id);
    this.config = v.config();
    this.pendingState = v.state;
  }

  /** Initial expansion and sorting for a saved view: row expansionStates, toggleColumn, sort. */
  private applyState(s: ViewState) {
    const grid = this.grid();
    // Rows: everything expanded by default; collapse listed members. With one hierarchical row
    // dimension the expansion key is the member value itself (PivotUtil.getRecordKey).
    grid.expansionStates = new Map(s.collapseRows.map(k => [k, false] as [string, boolean]));
    // Columns: collapse groups one at a time, since each toggle regenerates the columns.
    for (const [field, collapsed] of [...grid.columnGroupStates]) {
      const col = grid.columns.find(c => c.columnGroup && c.field === field);
      if (collapsed && !s.collapseColumns.includes(field) && col) grid.toggleColumn(col);
    }
    const queue = [...s.collapseColumns];
    const next = () => {
      const h = queue.shift();
      if (h === undefined) { this.sortIfNeeded(s); return; }
      const col = grid.columns.find(c => c.columnGroup && c.field === h);
      if (col && !grid.columnGroupStates.get(h)) grid.toggleColumn(col);
      setTimeout(next);
    };
    next();
  }

  private sortIfNeeded(s: ViewState) {
    const grid = this.grid();
    if (s.sortBy) {
      const [group, value, dir] = s.sortBy;
      const col = grid.columns.find(c => !c.columnGroup && c.header === value && c.parent?.header === group);
      if (col) grid.sort({ fieldName: col.field, dir, ignoreCase: false });
    }
  }

  protected exportExcel() {
    this.excel.export(this.grid(), new IgxExcelExporterOptions('ev-charging-' + this.active()));
  }

  ngAfterViewChecked() {
    const panel = this.legendPanel()?.nativeElement;
    if (this.animateLegendIn && panel) {
      this.animateLegendIn = false;
      if (panel.animate && !PivotEvChargingComponent.reducedMotion()) {
        panel.animate([{ transform: this.toButton(panel, this.legendBtn().nativeElement), opacity: 0.3 }, { transform: 'none', opacity: 1 }],
          { duration: 350, easing: 'cubic-bezier(0, 0, 0.2, 1)' });
      }
    }
    if (this.pendingState && this.grid().columns.length) {
      const s = this.pendingState;
      this.pendingState = null;
      setTimeout(() => this.applyState(s));
    }
  }

}
