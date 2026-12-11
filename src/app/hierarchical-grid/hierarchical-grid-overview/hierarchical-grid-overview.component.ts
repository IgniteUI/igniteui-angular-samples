import { Component } from '@angular/core';
import { IgxAvatarComponent } from 'igniteui-angular/avatar';
import { IgxBadgeComponent, IgxBadgeType } from 'igniteui-angular/badge';
import { IgxChipComponent, IgxChipTypeVariant } from 'igniteui-angular/chips';
import { IColumnPipeArgs, ISortingExpression, ISortingOptions, SortingDirection } from 'igniteui-angular/core';
import { IgxIconButtonDirective } from 'igniteui-angular/directives';
import {
    IgxCellTemplateDirective,
    IgxColumnComponent,
    IgxGridToolbarActionsComponent,
    IgxGridToolbarComponent,
    IgxGridToolbarTitleComponent,
    RowType
} from 'igniteui-angular/grids/core';
import { IgxHierarchicalGridComponent, IgxRowIslandComponent } from 'igniteui-angular/grids/hierarchical-grid';
import { IgxIconComponent } from 'igniteui-angular/icon';
import { IgxInputDirective, IgxInputGroupComponent, IgxPrefixDirective, IgxSuffixDirective } from 'igniteui-angular/input-group';
import { IgxPaginatorComponent } from 'igniteui-angular/paginator';
import { IgxLinearProgressBarComponent } from 'igniteui-angular/progressbar';
import { JAZZ_ARTISTS, JazzAlbum, JazzArtist } from '../../data/jazz-catalogue';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

@Component({
    selector: 'app-hierarchical-grid-overview',
    styleUrls: ['./hierarchical-grid-overview.component.scss'],
    templateUrl: './hierarchical-grid-overview.component.html',
    imports: [
        IgxHierarchicalGridComponent,
        IgxRowIslandComponent,
        IgxGridToolbarComponent,
        IgxGridToolbarTitleComponent,
        IgxGridToolbarActionsComponent,
        IgxColumnComponent,
        IgxCellTemplateDirective,
        IgxPaginatorComponent,
        IgxInputGroupComponent,
        IgxInputDirective,
        IgxPrefixDirective,
        IgxSuffixDirective,
        IgxAvatarComponent,
        IgxBadgeComponent,
        IgxChipComponent,
        IgxIconComponent,
        IgxIconButtonDirective,
        IgxLinearProgressBarComponent
    ]
})
export class HierarchicalGridOverviewComponent {
    public data: JazzArtist[] = JAZZ_ARTISTS;
    public artistPhotoFolder = 'assets/images/hgrid/jazz/artists/';
    public albumCoverFolder = 'assets/images/hgrid/jazz/albums/';

    // Single sorting: sorting a column removes the sort of the one sorted before. Bound before the
    // initial sort, because changing the sorting options clears the sort.
    public singleSort: ISortingOptions = { mode: 'single' };
    public sorting: ISortingExpression[] = [{ fieldName: 'MonthlyListeners', dir: SortingDirection.Desc, ignoreCase: true }];
    public dateFormat: IColumnPipeArgs = { format: 'MMM dd, yyyy' };

    /** The song shown as playing: Parade Rest, the first song of Second Line Sketches. */
    public playingSongId: number | null = 49;

    /** The theme's colour variants of the style and award chips; Vocal Jazz and Nominated keep the default chip. */
    public chipVariants: Record<string, IgxChipTypeVariant> = {
        'Afro Jazz': 'warning',
        'Cool Jazz': 'primary',
        'Latin Jazz': 'danger',
        'Jazz Fusion': 'success',
        'Grammy winner': 'warning'
    };

    /** The theme's colour variants of the status and song type dots. */
    public dotVariants: Record<string, IgxBadgeType> = {
        'On Tour': 'success',
        'In Studio': 'info',
        'On Break': 'warning',
        Vocal: 'success',
        Instrumental: 'info'
    };

    /** "Nov 5 – Dec 19, 2026"; the start takes its own year when the tour runs into the next one. */
    public formatTourDates(start: Date, end: Date): string {
        const day = (date: Date) => `${MONTHS[date.getMonth()]} ${date.getDate()}`;
        const startYear = start.getFullYear() === end.getFullYear() ? '' : `, ${start.getFullYear()}`;
        return `${day(start)}${startYear} – ${day(end)}, ${end.getFullYear()}`;
    }

    /** "2.41M" from a million up, "984K" below. */
    public formatListeners = (listeners: number): string =>
        listeners >= 1e6 ? `${(listeners / 1e6).toFixed(2)}M` : `${Math.round(listeners / 1e3)}K`;

    /** "+6.3% this month", and a minus sign, not a hyphen, for a fall. */
    public formatListenersChange(change: number): string {
        return `${change < 0 ? '−' : '+'}${Math.abs(change).toFixed(1)}% this month`;
    }

    /** "18.4K" from a thousand up. */
    public formatThousands = (count: number): string => (count >= 1e3 ? `${(count / 1e3).toFixed(1)}K` : `${count}`);

    /** "1 win", "3 wins". */
    public formatCount(count: number, noun: string): string {
        return `${count} ${noun}${count === 1 ? '' : 's'}`;
    }

    public formatRating = (rating: number): string => rating.toFixed(1);

    public formatMinutes = (minutes: number): string => `${minutes} min`;

    public formatPrice = (price: number, album: JazzAlbum): string =>
        `${album.Format.includes(',') ? 'from ' : ''}€${price.toFixed(2)}`;

    public formatTrackNumber = (trackNumber: number): string => `#${trackNumber}`;

    public formatSongDuration = (seconds: number): string =>
        `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;

    public formatPercent = (popularity: number): string => `${popularity}%`;

    /** The five star icons of a rating in halves. */
    public ratingStars(rating: number): string[] {
        return [1, 2, 3, 4, 5].map((star) => (rating >= star ? 'star' : rating >= star - 0.5 ? 'star_half' : 'star_border'));
    }

    /** "WK" for "Wanjiru Kamau". */
    public initials(name: string): string {
        return name.split(' ').map((part) => part[0]).join('');
    }

    /** Shows the root rows whose artist name contains the text, in any case. */
    public searchArtist(grid: IgxHierarchicalGridComponent, text: string): void {
        if (text) {
            grid.filter('Artist', text, grid.getColumnByName('Artist').filters.condition('contains'), true);
        } else {
            grid.clearFilter('Artist');
        }
    }

    public clearSearch(grid: IgxHierarchicalGridComponent, search: HTMLInputElement): void {
        search.value = '';
        this.searchArtist(grid, '');
        search.focus();
    }

    /** Clicks and Space/Enter stay with the buttons, so the grid does not also select or expand the row. */
    public keepFromGrid(event: Event): void {
        if (!(event instanceof KeyboardEvent) || event.key === ' ' || event.key === 'Enter') {
            event.stopPropagation();
        }
    }

    /** Marks or unmarks an artist or an album as a favorite. */
    public toggleFavorite(row: RowType): void {
        row.grid.updateRow({ Favorite: !row.data.Favorite }, row.key);
    }

    /** Plays the song, or pauses it when it is the one playing. */
    public togglePlay(row: RowType): void {
        this.playingSongId = this.playingSongId === row.key ? null : row.key;
        (row.grid as IgxHierarchicalGridComponent).markForCheck();
    }
}
