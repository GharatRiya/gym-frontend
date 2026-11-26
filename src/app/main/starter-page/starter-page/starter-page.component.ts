import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { TranslateModule } from '@ngx-translate/core';
import { ApplicationPage } from '../../../shared/base';
import {
    ApiTableDataSource,
    CellValueEvent,
    DynamicTableComponent,
    MenuActionEvent,
    RowActionEvent,
    TableComponentService,
    TableSchema,
} from '../../../shared/components/dynamic-table';
import { PageWrapperComponent } from '../../../shared/components/page-wrapper';
import { prepareBackendUrl } from '../../../shared/utils';
import { StarterPage } from '../models';

@Component({
    selector: 'app-starter-page',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        MatButtonModule,
        MatIconModule,
        MatSlideToggleModule,
        PageWrapperComponent,
        DynamicTableComponent,
    ],
    templateUrl: './starter-page.component.html',
    styleUrl: './starter-page.component.sass',
})
export class StarterPageComponent extends ApplicationPage implements TableComponentService {
    tableSchema: TableSchema = {
        columns: [
            {
                internalName: 'image',
                label: 'STARTER_PAGE.TABLE.IMAGE',
                templateRefKey: 'imagePreview',
                width: '100px'
            },
            {
                internalName: 'title',
                label: 'STARTER_PAGE.TABLE.TITLE'
            },
            {
                internalName: 'authorName',
                label: 'STARTER_PAGE.TABLE.AUTHOR'
            },
            {
                internalName: 'publishedDate',
                label: 'STARTER_PAGE.TABLE.PUBLISHED_DATE',
                valueGetterKey: 'publishedDate',
            },
            {
                internalName: 'category',
                label: 'STARTER_PAGE.TABLE.CATEGORY'
            },
            {
                internalName: 'isPublished',
                label: 'STARTER_PAGE.TABLE.PUBLISHED',
                width: '100px',
                align: 'center',
                templateRefKey: 'toggleTemplate',
            },
        ],
        actions: [
            {
                label: 'COMMON.VIEW',
                icon: 'visibility',
                action: 'view',
                type: 'icon',
            },
            {
                label: 'COMMON.EDIT',
                icon: 'edit',
                action: 'edit',
                type: 'icon',
            },
            {
                label: 'COMMON.DELETE',
                icon: 'delete',
                action: 'delete',
                type: 'icon',
            },
        ],
    };

    constructor(protected apiDataSource: ApiTableDataSource) {
        super();
        this.apiDataSource.setEndpoint('blogs');
    }

    getCellValues(cellEvent: CellValueEvent): Record<string, (row: any) => string> {
        return {
            publishedDate: (row: StarterPage) => {
                return 'N/A';
            },
        };
    }

    rowActions(rowEvent: RowActionEvent): Record<string, (row: any) => string> {
        return {
            view: (row: StarterPage) => {
                this.navigateTo(`/dashboard/view-starter-page/${row.id}`, { mode: 'view' });
                return 'true';
            },
            edit: (row: StarterPage) => {
                this.navigateTo(`/dashboard/edit-starter-page/${row.id}`, { mode: 'edit' });
                return 'true';
            },
        };
    }

    onAddBlog() {
        this.navigateTo('/dashboard/add-blog');
    }

    handleToggleChange(row: any, col: any) {
        // Call backend to update publish status
        console.log('Toggle changed for row:', row, 'column:', col);
        // Here you would typically make an HTTP request to update the status
    }

    imagePath(path: any): string {
        return prepareBackendUrl(path);
    }
}
