import { Component, CUSTOM_ELEMENTS_SCHEMA, DestroyRef, ViewChild, inject } from '@angular/core';
import { first } from 'rxjs';
import { IgxAvatarComponent } from 'igniteui-angular/avatar';
import { IgxBadgeComponent, IgxBadgeType } from 'igniteui-angular/badge';
import { IgxChipComponent } from 'igniteui-angular/chips';
import { ISortingExpression, ISortingOptions, SortingDirection } from 'igniteui-angular/core';
import { IgxIconButtonDirective } from 'igniteui-angular/directives';
import {
    IGridEditEventArgs,
    IgxCellTemplateDirective,
    IgxColumnComponent,
    IgxExporterEvent,
    IgxGridToolbarActionsComponent,
    IgxGridToolbarComponent,
    IgxGridToolbarExporterComponent,
    IgxGridToolbarHidingComponent,
    IgxGridToolbarPinningComponent,
    IgxGridToolbarTitleComponent,
    RowType
} from 'igniteui-angular/grids/core';
import { IgxTreeGridComponent } from 'igniteui-angular/grids/tree-grid';
import { IgxIconComponent, IgxIconService } from 'igniteui-angular/icon';
import { IgxPaginatorComponent } from 'igniteui-angular/paginator';
import { IgxLinearProgressBarComponent } from 'igniteui-angular/progressbar';
import { defineComponents, IgcRatingComponent } from 'igniteui-webcomponents';
import { TEAM_WORKLOAD, WorkloadItem } from '../../data/team-workload';
import { WORKLOAD_ICONS } from '../../data/team-workload-icons';

defineComponents(IgcRatingComponent);

/** "1 team", "3 teams". */
function formatCount(count: number, noun: string): string {
    return `${count} ${noun}${count === 1 ? '' : 's'}`;
}

/** Sums up one of the members' own values. */
function sum(members: WorkloadItem[], field: 'Allocated' | 'Capacity' | 'Tasks' | 'Performance'): number {
    return members.reduce((total, member) => total + (member[field] ?? 0), 0);
}

/**
 * Fills in what the grid shows but the data leaves out: the workload and status of every row, and the
 * allocated hours, capacity, tasks, performance and member count of each team and department, from the
 * members under it. Runs when the data loads and again after an edit or a delete.
 */
function updateTotals(items: WorkloadItem[]): WorkloadItem[] {
    // Returns the members under a row, or the row itself when it is a member.
    const update = (item: WorkloadItem): WorkloadItem[] => {
        const children = items.filter((child) => child.ParentID === item.ID);
        const members = item.Role ? [item] : children.flatMap(update);
        if (!item.Role) {
            item.Allocated = sum(members, 'Allocated');
            item.Capacity = sum(members, 'Capacity');
            item.Tasks = sum(members, 'Tasks');
            item.Performance = members.length ? Math.round((sum(members, 'Performance') / members.length) * 10) / 10 : 0;
            const memberCount = formatCount(members.length, 'member');
            item.Details = item.ParentID === -1 ? `${formatCount(children.length, 'team')} · ${memberCount}` : memberCount;
        }
        item.Workload = item.Capacity ? Math.round(((item.Allocated ?? 0) / item.Capacity) * 100) : 0;
        item.Status = item.Workload > 100 ? 'Overloaded' : item.Workload >= 85 ? 'At capacity' : 'Available';
        return members;
    };
    items.filter((item) => item.ParentID === -1).forEach(update);
    return items;
}

@Component({
    selector: 'app-tree-grid-overview',
    styleUrls: ['./tree-grid-overview.component.scss'],
    templateUrl: './tree-grid-overview.component.html',
    imports: [
        IgxTreeGridComponent,
        IgxGridToolbarComponent,
        IgxGridToolbarTitleComponent,
        IgxGridToolbarActionsComponent,
        IgxGridToolbarHidingComponent,
        IgxGridToolbarPinningComponent,
        IgxGridToolbarExporterComponent,
        IgxColumnComponent,
        IgxCellTemplateDirective,
        IgxPaginatorComponent,
        IgxAvatarComponent,
        IgxBadgeComponent,
        IgxChipComponent,
        IgxIconComponent,
        IgxIconButtonDirective,
        IgxLinearProgressBarComponent
    ],
    schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class TreeGridOverviewComponent {
    @ViewChild(IgxTreeGridComponent, { static: true })
    public grid: IgxTreeGridComponent;

    public data: WorkloadItem[] = updateTotals(TEAM_WORKLOAD);
    public photoFolder = 'assets/images/treegrid/workload/';

    // Engineering (Backend and Frontend) and Design (Product Design) start expanded. The first team of
    // every other department shows its members as soon as its department is expanded.
    public expansionStates = new Map<number, boolean>(
        ['Engineering', 'Backend', 'Frontend', 'Design', 'Product Design', 'Support', 'Growth', 'Enterprise',
            'Product Management', 'Accounting', 'Logistics', 'Talent', 'Compliance', 'IT Support']
            .map((name) => [this.data.find((item) => item.Name === name).ID, true])
    );

    // Single sorting: sorting a column removes the sort of the one sorted before. Bound before the
    // initial sort, because changing the sorting options clears the sort.
    public singleSort: ISortingOptions = { mode: 'single' };
    public sorting: ISortingExpression[] = [{ fieldName: 'Workload', dir: SortingDirection.Desc, ignoreCase: true }];

    /** The theme's colour variants of the status dots. */
    public dotVariants: Record<string, IgxBadgeType> = {
        Available: 'success',
        'At capacity': 'warning',
        Overloaded: 'error'
    };

    private destroyRef = inject(DestroyRef);

    constructor() {
        // The icons of the cell templates, registered from SVG text in their own collection.
        const iconService = inject(IgxIconService);
        for (const [name, svg] of Object.entries(WORKLOAD_ICONS)) {
            iconService.addSvgIconFromText(name, svg, 'team-workload');
        }
    }

    public formatHours = (hours: number): string => `${hours} h`;

    public formatPercent = (percent: number): string => `${percent}%`;

    public formatRating = (rating: number): string => rating.toFixed(1);

    public formatWeeklyHours = (hours: number[]): string => hours.join(', ');

    /** A rating rounded to a half star, as the design draws it. */
    public roundToHalf = (rating: number): number => Math.round(rating * 2) / 2;

    /** A bar's height in percent of the chart, which shows 0 to 150 % of the row's capacity. */
    public barHeight(hours: number, capacity: number): number {
        return capacity ? (Math.min(hours / capacity, 1.5) / 1.5) * 100 : 0;
    }

    public weeklyHoursLabel(hours: number[]): string {
        return `Hours worked in the last 12 weeks: ${hours.join(', ')}`;
    }

    /**
     * Pins Name only while the grid is at least 600 px wide: on a narrower grid, such as on a phone, the pinned column
     * would leave no room to scroll the others into view. The first state is set as the column initializes, so that the
     * grid renders it from the start. After that, the pin changes only when the width crosses 600 px, so a pin or unpin
     * from the toolbar stays until then, and in the next frame, once the grid has taken its new width.
     */
    public pinNameWhileWide(column: IgxColumnComponent): void {
        if (column.field !== 'Name') {
            return;
        }
        let wide = this.grid.nativeElement.offsetWidth >= 600;
        column.pinned = wide;
        const observer = new ResizeObserver(([entry]) => {
            const isWide = entry.contentRect.width >= 600;
            if (isWide !== wide) {
                wide = isWide;
                requestAnimationFrame(() => {
                    column.pinned = isWide;
                });
            }
        });
        observer.observe(this.grid.nativeElement);
        this.destroyRef.onDestroy(() => observer.disconnect());
    }

    /** Departments and teams show totals, so their rows don't enter edit mode (double click, Enter or F2). */
    public keepTotalsReadOnly(event: IGridEditEventArgs): void {
        event.cancel = !event.rowData.Role;
    }

    /** Starts row editing in the first editable cell, the same as a double click on that cell. */
    public editRow(row: RowType): void {
        const [column] = this.grid.visibleColumns
            .filter((c) => c.editable)
            .sort((a, b) => a.visibleIndex - b.visibleIndex);
        if (!column) {
            return;
        }
        // Activate the cell first, so that Tab, Enter and Escape work in the row as usual.
        this.grid.navigateTo(row.index, column.visibleIndex, ({ target }) => {
            target.activate();
            this.grid.getCellByKey(row.key, column.field).editMode = true;
        });
    }

    /** Deletes the row with the rows under it, and updates the totals above it. */
    public deleteRow(row: RowType): void {
        this.grid.deleteRow(row.key);
        this.refreshTotals();
    }

    /** Recomputes the totals and binds the data again, so that sorting and filtering see the new values. */
    public refreshTotals(): void {
        this.data = updateTotals([...this.data]);
    }

    /** Clicks and Space/Enter stay with the buttons, so the grid does not also select the row or edit its active cell. */
    public keepFromGrid(event: Event): void {
        if (!(event instanceof KeyboardEvent) || event.key === ' ' || event.key === 'Enter') {
            event.stopPropagation();
        }
    }

    /** The Actions column holds only buttons, so it is left out of the exported file. */
    public excludeActions({ exporter }: IgxExporterEvent): void {
        const columns = exporter.columnExporting.subscribe((column) => {
            column.cancel = column.header === 'Actions';
        });
        exporter.exportEnded.pipe(first()).subscribe(() => columns.unsubscribe());
    }
}
