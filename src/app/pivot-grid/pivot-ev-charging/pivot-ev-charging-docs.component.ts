import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PivotEvChargingComponent } from './pivot-ev-charging.component';

/** Docs page variant of the EV charging sample: only the pivot grid, with Reset, Legend and Fields in its toolbar. */
@Component({
    selector: 'app-pivot-ev-charging-docs',
    templateUrl: './pivot-ev-charging-docs.component.html',
    styleUrl: './pivot-ev-charging-docs.component.scss',
    changeDetection: ChangeDetectionStrategy.Eager,
    imports: [PivotEvChargingComponent]
})
export class PivotEvChargingDocsComponent { }
