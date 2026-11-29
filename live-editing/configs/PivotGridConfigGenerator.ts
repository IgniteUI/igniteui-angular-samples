/* eslint-disable @typescript-eslint/naming-convention */
/* eslint-disable max-len */
import {
    Router,
    RouterModule
} from '@angular/router';
import { IgxPivotGridModule } from 'igniteui-angular/grids/pivot-grid';
import { IgxTooltipModule } from 'igniteui-angular/directives';
import { IgxToastModule } from 'igniteui-angular/toast';
import { IgxSwitchModule } from 'igniteui-angular/switch';
import { IgxExcelExporterService } from 'igniteui-angular/core';
import { IgxIconModule } from 'igniteui-angular/icon';
import { IgxCheckboxModule } from 'igniteui-angular/checkbox';
import { AppModuleConfig, Config, IConfigGenerator } from 'igniteui-live-editing'
import { BaseAppConfig } from './BaseConfig';;
export class PivotGridConfigGenerator implements IConfigGenerator {
    public additionalImports = {
        IgxPreventDocumentScrollDirective: '../../src/app/directives/prevent-scroll.directive',
        PivotDataService: '../../src/app/services/pivotRemoteData.service'
    };
    public generateConfigs(): Config[] {
        const configs = new Array<Config>();

        configs.push(new Config({
            additionalFiles: ['/src/app/directives/prevent-scroll.directive.ts', '/src/app/data/pivot-data.ts'],
            appConfig: BaseAppConfig,
            component: 'PivotGridBasicSampleComponent'
        }));

        configs.push(new Config({
            additionalFiles: ['/src/app/directives/prevent-scroll.directive.ts', '/src/app/data/dataToAnalyze.ts'],
            appConfig: BaseAppConfig,
            component: 'PivotExportComponent'
        }));

        configs.push(new Config({
            additionalFiles: ['/src/app/directives/prevent-scroll.directive.ts', '/src/app/data/dataToAnalyze.ts'],
            appConfig: BaseAppConfig,
            component: 'PivotFeaturesComponent'
        }));

        configs.push(new Config({
            additionalFiles:
            [
                '/src/app/directives/prevent-scroll.directive.ts',
                '/src/app/data/dataToAnalyze.ts',
                '/src/app/pivot-grid/pivot-state-persistence/about.component.ts',
                '/src/app/pivot-grid/pivot-state-persistence/about.component.html',
                '/src/app/pivot-grid/pivot-state-persistence/routes.ts'
            ],
             appConfig: {
                ...BaseAppConfig,
                routesConfig: {
                    router: true,
                    routesImportPath: './pivot-grid/pivot-state-persistence/routes'
                }
            },
            component: 'PivotGridStatePersistenceSampleComponent'
        }));

        configs.push(new Config({
            additionalFiles: ['/src/app/directives/prevent-scroll.directive.ts', '/src/app/data/pivot-data-noop.ts', '/src/app/services/pivotRemoteData.service.ts'],
            appConfig: BaseAppConfig,
            component: 'PivotGridNoopSampleComponent'
        }));

        configs.push(new Config({
            additionalFiles: ['/src/app/directives/prevent-scroll.directive.ts', '/src/app/data/pivot-data-noop.ts', '/src/app/services/pivotRemoteData.service.ts'],
            appConfig: BaseAppConfig,
            component: 'PivotGridNoopPersistenceSampleComponent'
        }));

        configs.push(new Config({
            additionalFiles: ['/src/app/directives/prevent-scroll.directive.ts', '/src/app/data/salesDataNew.ts'],
            appConfig: BaseAppConfig,
            component: 'PivotDataSelectorSampleComponent'
        }));

        configs.push(new Config({
            additionalFiles: ['/src/app/directives/prevent-scroll.directive.ts', '/src/app/data/dataToAnalyze.ts'],
            appConfig: BaseAppConfig,
            component: 'PivotGridLayoutComponent'
        }));

        configs.push(new Config({
            additionalFiles: ['/src/app/data/pivot-data.ts', '/src/app/pivot-grid/pivot-styling/layout.scss'],
            appConfig: BaseAppConfig,
            component: 'PivotStylingComponent'
        }));

        const evChargingFiles = [
            '/src/app/data/ev-charging-data.ts',
            '/src/app/pivot-grid/pivot-ev-charging/calendar.ts',
            '/src/app/pivot-grid/pivot-ev-charging/pivot-config.ts',
            '/src/app/pivot-grid/pivot-ev-charging/kpis.ts'
        ];

        configs.push(new Config({
            additionalFiles: evChargingFiles,
            appConfig: BaseAppConfig,
            component: 'PivotEvChargingComponent'
        }));

        configs.push(new Config({
            additionalFiles: [
                ...evChargingFiles,
                '/src/app/pivot-grid/pivot-ev-charging/pivot-ev-charging.component.ts',
                '/src/app/pivot-grid/pivot-ev-charging/pivot-ev-charging.component.html',
                '/src/app/pivot-grid/pivot-ev-charging/pivot-ev-charging.component.scss'
            ],
            appConfig: BaseAppConfig,
            component: 'PivotEvChargingDocsComponent'
        }));

        return configs;
    }
}
