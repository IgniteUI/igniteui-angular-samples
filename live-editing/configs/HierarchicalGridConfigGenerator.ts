/* eslint-disable @typescript-eslint/naming-convention */
/* eslint-disable max-len */
import { ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { IgxActionStripModule } from 'igniteui-angular/action-strip';
import { IgxAvatarModule } from 'igniteui-angular/avatar';
import { IgxButtonGroupModule } from 'igniteui-angular/button-group';
import { IgxButtonModule, IgxDragDropModule, IgxToggleModule, IgxTooltipModule } from 'igniteui-angular/directives';
import { IgxCheckboxModule } from 'igniteui-angular/checkbox';
import { IgxDatePickerModule } from 'igniteui-angular/date-picker';
import { IgxDialogModule } from 'igniteui-angular/dialog';
import { IgxGridModule } from 'igniteui-angular/grids/grid';
import { IgxHierarchicalGridModule } from 'igniteui-angular/grids/hierarchical-grid';
import { IgxIconModule } from 'igniteui-angular/icon';
import { IgxInputGroupModule } from 'igniteui-angular/input-group';
import { IgxListModule } from 'igniteui-angular/list';
import { IgxExcelExporterService, IgxOverlayService } from 'igniteui-angular/core';
import { IgxSelectModule } from 'igniteui-angular/select';
import { IgxSnackbarModule } from 'igniteui-angular/snackbar';
import { IgxSwitchModule } from 'igniteui-angular/switch';
import { IgxToastModule } from 'igniteui-angular/toast';
import { AppModuleConfig, Config, IConfigGenerator } from 'igniteui-live-editing'
import { BaseAppConfig } from './BaseConfig';;
import { Router, RouterModule } from '@angular/router';
export class HierarchicalGridConfigGenerator implements IConfigGenerator {
    public additionalImports = {
        IgxPreventDocumentScrollDirective: '../../src/app/directives/prevent-scroll.directive',
        RemoteValuesService: '../../src/app/services/remoteValues.service',
        HGridContextmenuComponent: '../../src/app/hierarchical-grid/hierarchical-grid-sorting/hgrid-contextmenu/hgrid-contextmenu.component',
        RemoteLoDService: '../../src/app/services/remote-lod.service'
    };
    public generateConfigs(): Config[] {
        const configs = new Array<Config>();

        configs.push(new Config({
            component: 'HierarchicalGridOverviewComponent',
            additionalFiles: ['/src/app/data/jazz-catalogue.ts'],
            additionalDependencies: ['igniteui-webcomponents'],
            appConfig: BaseAppConfig
        }));

        configs.push(new Config({
            additionalFiles: ['/src/app/directives/prevent-scroll.directive.ts', '/src/app/data/singersData.ts',
                '/src/app/hierarchical-grid/models.ts'],
            appConfig: BaseAppConfig,
            component: 'HGridEditingSampleComponent'
        }));

        configs.push(new Config({
            additionalFiles: ['/src/app/directives/prevent-scroll.directive.ts', '/src/app/data/singersData.ts',
                '/src/app/hierarchical-grid/models.ts'],
            appConfig: BaseAppConfig,
            component: 'HGridEditingEventsComponent'
        }));

        configs.push(new Config({
            additionalFiles: ['/src/app/directives/prevent-scroll.directive.ts', '/src/app/data/singersData.ts',
                '/src/app/hierarchical-grid/models.ts'],
            appConfig: BaseAppConfig,
            component: 'HGridRowEditingSampleComponent'
        }));

        configs.push(new Config({
            additionalFiles: ['/src/app/directives/prevent-scroll.directive.ts', '/src/app/data/singersData.ts',
                '/src/app/hierarchical-grid/models.ts', '/src/app/hierarchical-grid/hierarchical-grid-row-edit-style/layout.scss'],
            appConfig: BaseAppConfig,
            component: 'HGridRowEditStyleComponent'

        }));

        configs.push(new Config({
            additionalFiles: ['/src/app/directives/prevent-scroll.directive.ts', '/src/app/data/singersData.ts',
                '/src/app/hierarchical-grid/models.ts', '/src/app/hierarchical-grid/hierarchical-grid-editing-style/layout.scss'],
            appConfig: BaseAppConfig,
            component: 'HGridEditingStyleComponent'
        }));

        configs.push(new Config({
            additionalFiles: ['/src/app/directives/prevent-scroll.directive.ts', '/src/app/data/singersData.ts',
                '/src/app/hierarchical-grid/models.ts'],
            appConfig: BaseAppConfig,
            component: 'HGridBatchEditingSampleComponent'
        }));

        configs.push(new Config({
            additionalFiles: ['/src/app/directives/prevent-scroll.directive.ts', '/src/app/data/singersData.ts',
                '/src/app/hierarchical-grid/models.ts', '/src/app/hierarchical-grid/hierarchical-grid-filtering-style/layout.scss'],
            appConfig: BaseAppConfig,
            component: 'HierarchicalGridFilteringStyleComponent'
        }));

        configs.push(new Config({
            additionalFiles: ['/src/app/directives/prevent-scroll.directive.ts', '/src/app/data/singersData.ts',
                '/src/app/hierarchical-grid/models.ts'],
            appConfig: BaseAppConfig,
            component: 'HGridFilteringSampleComponent'
        }));

        configs.push(new Config({
            additionalFiles: ['/src/app/directives/prevent-scroll.directive.ts', '/src/app/data/singersData.ts',
                '/src/app/hierarchical-grid/models.ts'],
            appConfig: BaseAppConfig,
            component: 'HGridFilteringTemplateSampleComponent'
        }));

        configs.push(new Config({
            additionalFiles: ['/src/app/directives/prevent-scroll.directive.ts', '/src/app/data/singersData.ts',
                '/src/app/hierarchical-grid/models.ts'],
            appConfig: BaseAppConfig,
            component: 'HGridExcelStyleFilteringSample1Component'
        }));

        configs.push(new Config({
            additionalFiles: ['/src/app/directives/prevent-scroll.directive.ts', '/src/app/data/singersData.ts',
                '/src/app/hierarchical-grid/models.ts'],
            appConfig: BaseAppConfig,
            component: 'HGridExcelStyleFilteringSample2Component'
        }));

        configs.push(new Config({
            additionalFiles: ['/src/app/directives/prevent-scroll.directive.ts', '/src/app/data/singersData.ts',
                '/src/app/hierarchical-grid/models.ts'],
            appConfig: BaseAppConfig,
            component: 'HGridExcelStyleFilteringSample3Component'
        }));

        configs.push(new Config({
            additionalFiles: ['/src/app/directives/prevent-scroll.directive.ts', '/src/app/data/singersData.ts',
                '/src/app/hierarchical-grid/models.ts', '/src/app/hierarchical-grid/hierarchical-grid-excel-style-filtering-style/layout.scss'],
            appConfig: BaseAppConfig,
            component: 'HGridExcelStyleFilteringStyleComponent'
        }));

        configs.push(new Config({
            additionalFiles: ['/src/app/directives/prevent-scroll.directive.ts', '/src/app/data/singersData.ts',
                '/src/app/hierarchical-grid/models.ts'],
            appConfig: BaseAppConfig,
            component: 'HGridExternalExcelStyleFilteringComponent'
        }));

        configs.push(new Config({
            component: 'HGridExcelExportSampleComponent',
            additionalFiles: ['/src/app/directives/prevent-scroll.directive.ts', '/src/app/data/artistData.ts'],
            appConfig: BaseAppConfig
        }));

        configs.push(new Config({
            additionalFiles: ['/src/app/directives/prevent-scroll.directive.ts', '/src/app/data/singersData.ts',
                '/src/app/hierarchical-grid/models.ts'],
            appConfig: BaseAppConfig,
            component: 'HGridExternalAdvancedFilteringComponent'
        }));

        configs.push(new Config({
            additionalFiles: ['/src/app/directives/prevent-scroll.directive.ts', '/src/app/data/singersData.ts',
                '/src/app/hierarchical-grid/models.ts'],
            appConfig: BaseAppConfig,
            component: 'HGridCustomFilteringSampleComponent'
        }));

        configs.push(new Config({
            additionalFiles: ['/src/app/directives/prevent-scroll.directive.ts', '/src/app/data/singersData.ts',
                '/src/app/hierarchical-grid/models.ts',
                '/src/app/hierarchical-grid/hierarchical-grid-sorting/hgrid-contextmenu/hgrid-contextmenu.component.ts',
                '/src/app/hierarchical-grid/hierarchical-grid-sorting/hgrid-contextmenu/hgrid-contextmenu.component.scss',
                '/src/app/hierarchical-grid/hierarchical-grid-sorting/hgrid-contextmenu/hgrid-contextmenu.component.html'],
            appConfig: BaseAppConfig,
            component: 'HGridSortingSampleComponent'
        }));

        configs.push(new Config({
            additionalFiles: ['/src/app/directives/prevent-scroll.directive.ts', '/src/app/data/singersData.ts',
                '/src/app/hierarchical-grid/models.ts', '/src/app/hierarchical-grid/hierarchical-grid-sorting-styling/layout.scss'],
            appConfig: BaseAppConfig,
            component: 'HGridSortingStylingComponent'
        }));

        configs.push(new Config({
            additionalFiles: ['/src/app/directives/prevent-scroll.directive.ts', '/src/app/data/singersData.ts',
                '/src/app/hierarchical-grid/models.ts'],
            appConfig: BaseAppConfig,
            component: 'HGridSelectionSampleComponent'
        }));

        configs.push(new Config({
            additionalFiles: ['/src/app/directives/prevent-scroll.directive.ts', '/src/app/data/singersData.ts',
                '/src/app/hierarchical-grid/models.ts', '/src/app/hierarchical-grid/hierarchical-grid-summary-styling/layout.scss'],
            appConfig: BaseAppConfig,
            component: 'HGridSummaryStylingComponent'
        }));

        configs.push(new Config({
            additionalFiles: ['/src/app/directives/prevent-scroll.directive.ts', '/src/app/data/singersData.ts',
                '/src/app/hierarchical-grid/models.ts'],
            appConfig: BaseAppConfig,
            component: 'HGridSummarySampleComponent'
        }));

        configs.push(new Config({
            additionalFiles: ['/src/app/directives/prevent-scroll.directive.ts', '/src/app/data/singersData.ts',
                '/src/app/hierarchical-grid/models.ts'],
            appConfig: BaseAppConfig,
            component: 'HGridPagingSampleComponent'
        }));

        configs.push(new Config({
            additionalFiles: ['/src/app/directives/prevent-scroll.directive.ts', '/src/app/hierarchical-grid/hierarchical-grid-paging/remotePagingService.ts'],
            appConfig: BaseAppConfig,
            component: 'HGridRemotePagingSampleComponent'
        }));

        configs.push(new Config({
            additionalFiles: ['/src/app/directives/prevent-scroll.directive.ts', '/src/app/data/hierarchical-data.ts'],
            appConfig: BaseAppConfig,
            component: 'HGridDisplayDensitySampleComponent'
        }));

        configs.push(new Config({
            additionalFiles: ['/src/app/directives/prevent-scroll.directive.ts', '/src/app/data/hierarchical-data.ts', '/src/app/hierarchical-grid/hierarchical-grid-column-moving-styled/layout.scss'],
            appConfig: BaseAppConfig,
            component: 'HGridColumnMovingSampleStyledComponent'
        }));

        configs.push(new Config({
            additionalFiles: ['/src/app/directives/prevent-scroll.directive.ts', '/src/app/data/hierarchical-data.ts'],
            appConfig: BaseAppConfig,
            component: 'HGridColumnMovingSampleComponent'
        }));

        configs.push(new Config({
            additionalFiles: ['/src/app/directives/prevent-scroll.directive.ts', '/src/app/data/hierarchical-data.ts', '/src/app/services/svgIcons.ts'],
            appConfig: BaseAppConfig,
            component: 'HGridPinningSampleComponent'
        }));

        configs.push(new Config({
            additionalFiles: ['/src/app/directives/prevent-scroll.directive.ts', '/src/app/data/hierarchical-data.ts'],
            appConfig: BaseAppConfig,
            component: 'HGridToolbarPinningComponent'
        }));

        configs.push(new Config({
            additionalFiles: ['/src/app/directives/prevent-scroll.directive.ts', '/src/app/data/singersData.ts',
                '/src/app/hierarchical-grid/models.ts', '/src/app/hierarchical-grid/hierarchical-grid-column-moving-styled/layout.scss'],
            appConfig: BaseAppConfig,
            component: 'HGridResizeLineStylingComponent'
        }));

        configs.push(new Config({
            additionalFiles: ['/src/app/directives/prevent-scroll.directive.ts', '/src/app/data/singersData.ts',
                '/src/app/hierarchical-grid/models.ts'],
            appConfig: BaseAppConfig,
            component: 'HGridColumnHidingSampleComponent'
        }));

        configs.push(new Config({
            additionalFiles: ['/src/app/directives/prevent-scroll.directive.ts', '/src/app/data/singersData.ts',
                '/src/app/hierarchical-grid/models.ts', '/src/app/hierarchical-grid/hierarchical-grid-column-hiding-toolbar-style/layout.scss'],
            appConfig: BaseAppConfig,
            component: 'HierarchicalGridColumnHidingToolbarStyleComponent'
        }));

        configs.push(new Config({
            additionalFiles: ['/src/app/directives/prevent-scroll.directive.ts', '/src/app/data/singersData.ts',
                '/src/app/hierarchical-grid/models.ts'],
            appConfig: BaseAppConfig,
            component: 'HGridCostumHidingSampleComponent'
        }));

        // HGrid Multi Cell Selection Styling
        configs.push(new Config({
            additionalFiles: ['/src/app/directives/prevent-scroll.directive.ts', '/src/app/data/hierarchical-data.ts', '/src/app/hierarchical-grid/hierarchical-grid-multi-cell-style/layout.scss'],
            appConfig: BaseAppConfig,
            component: 'HGridMultiCellStyleComponent'
        }));

        configs.push(new Config({
            additionalFiles: ['/src/app/directives/prevent-scroll.directive.ts', '/src/app/data/hierarchical-data.ts'],
            appConfig: BaseAppConfig,
            component: 'HGridMultiHeadersSampleComponent'
        }));

        configs.push(new Config({
            additionalFiles: ['/src/app/directives/prevent-scroll.directive.ts', '/src/app/data/hierarchical-data.ts', '/src/app/hierarchical-grid/hierarchical-grid-multi-column-headers-styling/layout.scss'],
            appConfig: BaseAppConfig,
            component: 'HGridMultiHeadersStylingComponent'
        }));

        configs.push(new Config({
            additionalFiles: ['/src/app/directives/prevent-scroll.directive.ts', '/src/app/data/hierarchical-data.ts'],
            appConfig: BaseAppConfig,
            component: 'HGridMultiColumnHeadersExportComponent'
        }));

        configs.push(new Config({
            additionalFiles: ['/src/app/directives/prevent-scroll.directive.ts', '/src/app/data/singersData.ts',
                '/src/app/hierarchical-grid/models.ts'],
            appConfig: BaseAppConfig,
            component: 'HGridToolbarTitleSampleComponent'
        }));

        configs.push(new Config({
            additionalFiles: ['/src/app/directives/prevent-scroll.directive.ts', '/src/app/data/singersData.ts',
                '/src/app/hierarchical-grid/models.ts'],
            appConfig: BaseAppConfig,
            component: 'HGridToolbarOptionsSampleComponent'
        }));

        configs.push(new Config({
            additionalFiles: ['/src/app/directives/prevent-scroll.directive.ts', '/src/app/data/singersData.ts',
                '/src/app/hierarchical-grid/models.ts'],
            appConfig: BaseAppConfig,
            component: 'HGridToolbarCustomSampleComponent'
        }));

        configs.push(new Config({
            additionalFiles: ['/src/app/directives/prevent-scroll.directive.ts', '/src/app/data/singersData.ts',
                '/src/app/hierarchical-grid/models.ts', '/src/app/hierarchical-grid/hierarchical-grid-toolbar-style/layout.scss'],
            appConfig: BaseAppConfig,
            component: 'HierarchicalGridToolbarStyleComponent'
        }));

        // Hierarchical Grid Load on Demand Sample
        configs.push(new Config({
            additionalFiles: ['/src/app/directives/prevent-scroll.directive.ts', '/src/app/services/remote-lod.service.ts'],
            appConfig: BaseAppConfig,
            component: 'HierarchicalGridLoDSampleComponent'
        }));

        // Hierarchical Grid Excel Style Filtering Load On Demand Sample
        configs.push(new Config({
            additionalFiles: ['/src/app/directives/prevent-scroll.directive.ts', '/src/app/services/remoteValues.service.ts',
                '/src/app/data/singersData.ts', '/src/app/hierarchical-grid/models.ts'],
            appConfig: BaseAppConfig,
            component: 'HierarchicalGridExcelStyleFilteringLoadOnDemandComponent'
        }));

        configs.push(new Config({
            additionalFiles: ['/src/app/directives/prevent-scroll.directive.ts', '/src/app/data/utils.ts', '/src/app/data/files.data.ts'],
            appConfig: BaseAppConfig,
            component: 'HGridDragSampleComponent'
        }));

        configs.push(new Config({
            additionalFiles: ['/src/app/directives/prevent-scroll.directive.ts', '/src/app/data/utils.ts', '/src/app/data/files.data.ts'],
            appConfig: BaseAppConfig,
            component: 'HGridRowDragBaseComponent'
        }));

        configs.push(new Config({
            additionalFiles: ['/src/app/directives/prevent-scroll.directive.ts',
                '/src/app/data/utils.ts',
                '/src/app/data/files.data.ts'],
            appConfig: BaseAppConfig,
            component: 'HGridMultiRowDragComponent'
        }));

        configs.push(new Config({
            additionalFiles: ['/src/app/directives/prevent-scroll.directive.ts', '/src/app/data/singersData.ts',
                '/src/app/hierarchical-grid/models.ts'],
            appConfig: BaseAppConfig,
            component: 'HGridCustomKBNavigationComponent'
        }));

        configs.push(new Config({
            additionalFiles: ['/src/app/directives/prevent-scroll.directive.ts', '/src/app/data/utils.ts', '/src/app/data/files.data.ts'],
            appConfig: BaseAppConfig,
            component: 'HGridRowReorderComponent'
        }));

        configs.push(new Config({
            additionalFiles: ['/src/app/directives/prevent-scroll.directive.ts', '/src/app/data/singersData.ts',
                '/src/app/hierarchical-grid/models.ts', '/src/app/hierarchical-grid/hierarchical-grid-paging-style/layout.scss'],
            appConfig: BaseAppConfig,
            component: 'HGridPagingStyleSampleComponent'
        }));

        configs.push(new Config({
            additionalFiles: ['/src/app/directives/prevent-scroll.directive.ts', '/src/app/data/hierarchical-data.ts'],
            appConfig: BaseAppConfig,
            component: 'HGridMultiHeaderTemplateSampleComponent'
        }));

        configs.push(new Config({
            additionalFiles: ['/src/app/directives/prevent-scroll.directive.ts', '/src/app/data/singersData.ts',
                '/src/app/hierarchical-grid/models.ts', '/src/app/hierarchical-grid/hierarchical-grid-styling/layout.scss'],
            appConfig: BaseAppConfig,
            component: 'HGridStylingComponent'
        }));

        configs.push(new Config({
            additionalFiles: ['/src/app/directives/prevent-scroll.directive.ts', '/src/app/data/singersData.ts',
                '/src/app/hierarchical-grid/models.ts'],
            appConfig: BaseAppConfig,
            component: 'HGridAdvancedFilteringSampleComponent'
        }));

        configs.push(new Config({
            additionalFiles: ['/src/app/directives/prevent-scroll.directive.ts', '/src/app/data/singersData.ts',
                '/src/app/hierarchical-grid/models.ts'],
            appConfig: BaseAppConfig,
            component: 'HGridAdvancedFilteringStyleComponent'
        }));

        configs.push(new Config({
            additionalFiles: [
                '/src/app/directives/prevent-scroll.directive.ts',
                '/src/app/data/singersData.ts',
                '/src/app/hierarchical-grid/models.ts'
            ],
            appConfig: BaseAppConfig,
            component: 'HGridConditionalRowSelectorsComponent'
        }));

        configs.push(new Config({
            additionalFiles: ['/src/app/directives/prevent-scroll.directive.ts', '/src/app/data/singersData.ts',
                '/src/app/hierarchical-grid/models.ts'],
            appConfig: BaseAppConfig,
            component: 'HGridSelectionTemplateNumbersSampleComponent'
        }));

        configs.push(new Config({
            additionalFiles: ['/src/app/directives/prevent-scroll.directive.ts', '/src/app/data/hierarchical-data.ts'],
            appConfig: BaseAppConfig,
            component: 'HGridCollapsibleColumnGroupComponent'
        }));

        configs.push(new Config({
            additionalFiles: ['/src/app/directives/prevent-scroll.directive.ts', '/src/app/data/singersData.ts',
                '/src/app/hierarchical-grid/models.ts'],
            appConfig: BaseAppConfig,
            component: 'HGridAllDataSummaryComponent'
        }));

        configs.push(new Config({
            additionalFiles: ['/src/app/directives/prevent-scroll.directive.ts', '/src/app/data/singersData.ts',
                '/src/app/hierarchical-grid/models.ts'],
            appConfig: BaseAppConfig,
            component: 'HGridSummaryTemplateComponent'
        }));

        configs.push(new Config({
            additionalFiles: [
                '/src/app/data/employeesData.ts',
                '/src/app/data/athletesData.ts'
            ],
            appConfig: BaseAppConfig,
            component: 'HierarchicalGridRightPinningSampleComponent'
        }));

        configs.push(new Config({
            component: 'HierarchicalGridColumnSelectionComponent',
            additionalFiles: [
                '/src/app/directives/prevent-scroll.directive.ts',
                '/src/app/data/singersData.ts',
                '/src/app/hierarchical-grid/models.ts'
            ],
            appConfig: BaseAppConfig
        }));

        configs.push(new Config({
            component: 'HierarchicalGridColumnGroupSelectionComponent',
            additionalFiles: [
                '/src/app/data/hierarchical-data.ts'
            ],
            appConfig: BaseAppConfig
        }));

        configs.push(new Config({
            component: 'HGridColumnSelectionStylesComponent',
            additionalFiles: [
                '/src/app/directives/prevent-scroll.directive.ts',
                '/src/app/data/singersData.ts',
                '/src/app/hierarchical-grid/models.ts',
                '/src/app/hierarchical-grid/column-selection-styles/layout.scss'
            ],
            appConfig: BaseAppConfig
        }));

        configs.push(new Config({
            component: 'HGridRowPinningExtraColumnSampleComponent',
            additionalFiles: ['/src/app/directives/prevent-scroll.directive.ts', '/src/app/data/singersData.ts',
                '/src/app/hierarchical-grid/models.ts', '/src/app/services/svgIcons.ts'],
            appConfig: BaseAppConfig
        }));

        configs.push(new Config({
            component: 'HGridRowPinningSampleComponent',
            additionalFiles: ['/src/app/directives/prevent-scroll.directive.ts', '/src/app/data/singersData.ts',
                '/src/app/hierarchical-grid/models.ts', '/src/app/services/svgIcons.ts'],
            appConfig: BaseAppConfig
        }));

        configs.push(new Config({
            component: 'HGridRowPinningStylingSampleComponent',
            additionalFiles: ['/src/app/directives/prevent-scroll.directive.ts', '/src/app/data/singersData.ts',
                '/src/app/hierarchical-grid/models.ts', '/src/app/services/svgIcons.ts', '/src/app/hierarchical-grid/hierarchical-grid-row-pinning-styling/layout.scss'],
            appConfig: BaseAppConfig
        }));

        configs.push(new Config({
            component: 'HGridKeyboardnavGuide',
            additionalFiles: [
                '/src/app/data/hierarchical-data.ts'
            ],
            appConfig: BaseAppConfig
        }));

        configs.push(new Config({
            additionalFiles: ['/src/app/directives/prevent-scroll.directive.ts', '/src/app/hierarchical-grid/hierarchical-grid-remote-paging-default-template/remotePagingService.ts'],
            appConfig: BaseAppConfig,
            component: 'HGridRemotePagingDefaultTemplateComponent'
        }));

        const hGridSaveStateSampleConfig = new Config({
            additionalFiles: [
                '/src/app/directives/prevent-scroll.directive.ts',
                '/src/app/data/singersData.ts',
                '/src/app/hierarchical-grid/models.ts',
                '/src/app/hierarchical-grid/hierarchical-grid-save-state/about.component.ts',
                '/src/app/hierarchical-grid/hierarchical-grid-save-state/about.component.html',
                '/src/app/hierarchical-grid/hierarchical-grid-save-state/routes.ts'
            ],
            appConfig: {
                ...BaseAppConfig,
                routesConfig: {
                    router: true,
                    routesImportPath: './hierarchical-grid/hierarchical-grid-save-state/routes'
                }
            },
            component: 'HGridSaveStateComponent'
        });
        configs.push(hGridSaveStateSampleConfig);

        configs.push(new Config({
            additionalFiles: ['/src/app/directives/prevent-scroll.directive.ts', '/src/app/data/singersData.ts',
                '/src/app/hierarchical-grid/models.ts'],
            appConfig: BaseAppConfig,
            component: 'HierarchicalGridExternalOutletComponent'
        }));

        configs.push(new Config({
            additionalFiles: ['/src/app/directives/prevent-scroll.directive.ts', '/src/app/data/singersData.ts',
                '/src/app/hierarchical-grid/models.ts'],
            appConfig: BaseAppConfig,
            component: 'HierarchicalGridCellSelectionComponent'
        }));

        configs.push(new Config({
            additionalFiles: ['/src/app/directives/prevent-scroll.directive.ts', '/src/app/data/singersData.ts',
                '/src/app/hierarchical-grid/models.ts'],
            appConfig: BaseAppConfig,
            component: 'HGridEditingLifecycleComponent'
        }));

        configs.push(new Config({
            additionalFiles: ['/src/app/directives/prevent-scroll.directive.ts', '/src/app/data/singersData.ts',
                '/src/app/hierarchical-grid/models.ts'],
            appConfig: BaseAppConfig,
            component: 'HGridAddRowSampleComponent'
        }));

        configs.push(new Config({
            additionalFiles: ['/src/app/directives/prevent-scroll.directive.ts', '/src/app/data/singersData.ts', '/src/app/hierarchical-grid/models.ts'],
            appConfig: BaseAppConfig,
            component: 'HGridFormattedFilteringStrategyComponent'
        }));

        configs.push(new Config({
            component: 'HGridSummaryFormatterComponent',
            additionalFiles: ['/src/app/directives/prevent-scroll.directive.ts', '/src/app/data/singersData.ts',
                '/src/app/hierarchical-grid/models.ts'],
            appConfig: BaseAppConfig
        }));

        configs.push(new Config({
            additionalFiles: ['/src/app/directives/prevent-scroll.directive.ts', '/src/app/data/singersData.ts',
                '/src/app/hierarchical-grid/models.ts'],
            appConfig: BaseAppConfig,
            component: 'HierarchicalGridPagerSampleComponent'
        }));

        configs.push(new Config({
            additionalFiles: ['/src/app/directives/prevent-scroll.directive.ts', '/src/app/data/singersData.ts',
                '/src/app/hierarchical-grid/models.ts'],
            component: 'HGridRowClassesSampleComponent',
            appConfig: BaseAppConfig
        }));

        configs.push(new Config({
            additionalFiles: ['/src/app/directives/prevent-scroll.directive.ts', '/src/app/data/singersData.ts',
                '/src/app/hierarchical-grid/models.ts'],
            component: 'HGridRowStylesSampleComponent',
            appConfig: BaseAppConfig
        }));

        configs.push(new Config({
            component: 'HGridActionStripSampleComponent',
            additionalFiles: ['/src/app/directives/prevent-scroll.directive.ts', '/src/app/data/singersData.ts',
                '/src/app/hierarchical-grid/models.ts'],
            appConfig: BaseAppConfig
        }));

        configs.push(new Config({
            component: 'HierarchicalGridValidatorServiceComponent',
            additionalFiles: [
                '/src/app/directives/prevent-scroll.directive.ts',
                '/src/app/data/hierarchical-data.ts'
            ],
            appConfig: BaseAppConfig
        }));


        configs.push(new Config({
            additionalFiles: ['/src/app/directives/prevent-scroll.directive.ts', '/src/app/data/hierarchical-data.ts'],
            appConfig: BaseAppConfig,
            component: 'HGridColumnAutoSizingSampleComponent'
        }));


        configs.push(new Config({
            component: 'HierarchicalGridValidatorServiceCrossCellComponent',
            additionalFiles: [
                '/src/app/directives/prevent-scroll.directive.ts',
                '/src/app/data/hierarchical-data.ts'

            ],
            appConfig: BaseAppConfig
        }));

        configs.push(new Config({
            additionalFiles: ['/src/app/directives/prevent-scroll.directive.ts', '/src/app/data/singersData.ts',
                '/src/app/hierarchical-grid/models.ts', '/src/app/hierarchical-grid/hierarchical-grid-validation-style/layout.scss'],
            appConfig: BaseAppConfig,
            component: 'HGridValidationStyleComponent'
        }));

        configs.push(new Config({
            component: 'HierarchicalGridValidatorServiceExtendedComponent',
            additionalFiles: [
                '/src/app/directives/prevent-scroll.directive.ts',
                '/src/app/data/hierarchical-data.ts'

            ],
            appConfig: BaseAppConfig
        }));

        configs.push(new Config({
            additionalFiles: ['/src/app/directives/prevent-scroll.directive.ts', '/src/app/data/singersData.ts',
                '/src/app/hierarchical-grid/models.ts'],
            appConfig: BaseAppConfig,
            component: 'HGridSummaryExportComponent'
        }));

        configs.push(new Config({
            component: 'HGridCellMergeComponent',
            appConfig: BaseAppConfig,
            additionalFiles: [
                '/src/app/directives/prevent-scroll.directive.ts',
                '/src/app/data/hierarchical-data.ts'
            ]
        }));

        configs.push(new Config({
            component: 'HGridCellMergeCustomComponent',
            appConfig: BaseAppConfig,
            additionalFiles: [
                '/src/app/directives/prevent-scroll.directive.ts',
                '/src/app/data/hierarchical-data.ts'
            ]
        }));

        configs.push(new Config({
            component: 'HierarchicalGridBothSidePinningSampleComponent',
            appConfig: BaseAppConfig,
            additionalFiles: [
                '/src/app/directives/prevent-scroll.directive.ts',
                '/src/app/data/employeesData.ts',
                '/src/app/data/athletesData.ts'
            ]
        }));

        return configs;
    }
}
