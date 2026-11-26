import { Injectable } from '@angular/core';
import { TableComponentService } from '../interfaces/table-component.interface';
import { MatTableDataSource } from '@angular/material/table';
import {
    CellValueEvent,
    ColumnSchema,
    MenuActionEvent,
    TableRequest,
    TableSchema,
} from '../models';
import { TableDataSource } from '../interfaces';
import { SataticTableDataSource } from './static-datasource.service';
import { FilterRequest, PageStatus, SortOption } from '../../../models';
import { TableActionService } from '../interfaces/table-action.interface';

@Injectable({ providedIn: 'root' })
export class TableService implements TableActionService {
    private componentService?: TableComponentService;
    private tableDataSource: TableDataSource = new SataticTableDataSource();
    uiState: PageStatus = 'loading';
    dataSource = new MatTableDataSource<any>([]);
    errorMessage: string = '';
    currentSort: SortOption = { columnName: '', direction: 'asc' };
    currentFilter?: FilterRequest;
    currentPage = 1;
    pageSize = 0;
    total = 0;

    initSetup(
        schema: TableSchema,
        tDataSource: TableDataSource,
        componentService?: TableComponentService,
        filter?: FilterRequest
    ) {
        if (schema.sort) {
            this.currentSort = schema.sort;
        }
        if (filter) {
            this.currentFilter = filter;
        }
        this.pageSize = schema.pagination?.pageSize || this.pageSize;
        this.tableDataSource = tDataSource;
        this.componentService = componentService;
        this.tableDataSource.setService(this);
        this.fetchServerData();
    }

    private fetchServerData() {
        this.uiState = 'loading';
        const requests: TableRequest = {
            page: this.currentPage,
            size: this.pageSize,
            sort: this.currentSort,
            filter: this.currentFilter,
            index: 0,
            row: {},
        };
        this.tableDataSource.getData(requests).subscribe({
            next: (res) => {
                const data = res.data || [];
                this.dataSource = new MatTableDataSource(data);
                this.total = res.total ?? 0;
                this.uiState = data.length === 0 ? 'empty' : 'loaded';
            },
            error: (err) => {
                this.uiState = 'error';
                console.error('Error fetching data:', err);
                this.errorMessage = err?.message || 'Failed to load data.';
            },
        });
    }

    triggerRefresh() {
        this.fetchServerData();
    }

    onSortChange(sort: SortOption) {
        this.currentSort = sort;
        this.fetchServerData();
    }

    onFilterChange(filter?: FilterRequest) {
        this.currentFilter = filter;
        this.fetchServerData();
    }

    onPageChange(page: number, pageSize: number) {
        this.currentPage = page;
        this.pageSize = pageSize;
        this.fetchServerData();
    }

    getCellValue(rowIndex: number, column: ColumnSchema, row: any): string {
        const defaultGetters: Record<string, (row: any) => string> = {
            uppercase: (r) => r[column.internalName]?.toUpperCase() ?? '',
            formattedDate: (r) => new Date(r[column.internalName]).toLocaleDateString(),
        };
        const cellValueEvent: CellValueEvent = {
            rowIndex: rowIndex,
            column: column,
            row: row,
            service: this,
        };
        const customGetters = this.componentService?.getCellValues?.(cellValueEvent) ?? {};
        const valueGetter =
            customGetters[column.valueGetterKey ?? ''] ??
            defaultGetters[column.valueGetterKey ?? ''];
        let value = row[column.internalName ?? ''] ?? '';
        if (valueGetter) {
            value = valueGetter(row);
        }
        return value;
    }

    handleRowAction(rowIndex: number, action: string, row: any, extra: any): void {
        const requests: TableRequest = {
            index: rowIndex,
            row: row,
            page: this.currentPage,
        };
        const defaultGetters: Record<string, (row: any) => void> = {
            delete: (r) =>
                this.tableDataSource
                    .deleteData(requests)
                    .subscribe()
                    .add(() => this.triggerRefresh()),
        };
        const rowActionEvent = {
            rowIndex: rowIndex,
            action: action,
            row: row,
            service: this,
            extra: extra,
        };
        const customGetters = this.componentService?.rowActions?.(rowActionEvent) ?? {};
        const valueGetter = customGetters[action] ?? defaultGetters[action];
        if (valueGetter) {
            valueGetter(row);
        }
    }

    handleMenuAction(action: string, rows: any): void {
        const defaultGetters: Record<string, (rows: any) => void> = {
            refresh: (rows) => this.triggerRefresh(),
        };
        const menuActionEvent: MenuActionEvent = {
            action: action,
            row: rows,
            service: this,
        };
        const customGetters = this.componentService?.menuActions?.(menuActionEvent) ?? {};
        const valueGetter = customGetters[action] ?? defaultGetters[action];
        if (valueGetter) {
            valueGetter(rows);
        }
    }
}
