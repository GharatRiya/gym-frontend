import { Component, Input, OnInit, ViewChild, TemplateRef, AfterViewInit } from '@angular/core';
import { MatPaginator, PageEvent } from '@angular/material/paginator';
import { ColumnSchema, MenuItem, RowAction, TableSchema } from '../models';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { CommonModule } from '@angular/common';
import { MatSort, MatSortModule, Sort } from '@angular/material/sort';
import { TableService } from '../services/table.service';
import { TableComponentService } from '../interfaces/table-component.interface';
import { TableDataSource } from '../interfaces';
import { SataticTableDataSource } from '../services/static-datasource.service';
import { TemplateRefsMap } from '../types';
import { MatMenuModule } from '@angular/material/menu';
import { MatDividerModule } from '@angular/material/divider';
import { MatTooltipModule } from '@angular/material/tooltip';
import { ApplicationComponent } from '../../../base';
import { FormsModule } from '@angular/forms';

@Component({
    selector: 'app-dynamic-table',
    standalone: true,
    imports: [
        CommonModule,
        MatTableModule,
        MatPaginatorModule,
        MatCheckboxModule,
        MatIconModule,
        MatButtonModule,
        MatFormFieldModule,
        MatInputModule,
        MatSelectModule,
        MatButtonToggleModule,
        MatSortModule,
        FormsModule,
        MatMenuModule,
        MatDividerModule,
        MatTooltipModule,
    ],
    templateUrl: './dynamic-table.component.html',
    styleUrls: ['./dynamic-table.component.sass'],
})
export class DynamicTableComponent extends ApplicationComponent {
    @Input() schema: TableSchema = { columns: [] };
    @Input() tableDataSource: TableDataSource = new SataticTableDataSource();
    @Input() componentService?: TableComponentService;
    @Input() templateRefs: TemplateRefsMap = {};
    @Input() expandedRowTemplate: TemplateRef<any> | null = null;
    @ViewChild(MatPaginator) paginator!: MatPaginator;
    @ViewChild(MatSort) sort!: MatSort;

    constructor(protected tableService: TableService) {
        super();
    }
    displayedColumns: string[] = [];
    expandedRow: any = null;

    override ngOnInit() {
        this.displayedColumns = [];
        if (this.schema.showCheckbox) this.displayedColumns.push('select');
        if (this.schema.showSrNo) this.displayedColumns.push('srNo');
        this.displayedColumns.push(
            ...this.schema.columns.filter((col) => col.visible !== false).map((col) => col.internalName),
        );
        if (this.schema.actions?.length) this.displayedColumns.push('actions');
        if (this.schema.rowMenus?.length) this.displayedColumns.push('menus');
        if (this.schema.expandableRows) this.displayedColumns.push('expand');
        this.tableService.initSetup(this.schema, this.tableDataSource, this.componentService);
    }

    override ngAfterViewInit() {
        this.tableService.dataSource.sort = this.sort;
        if (this.schema.sort?.columnName && this.schema.sort?.direction) {
            setTimeout(() => {
                if (this.schema.sort?.columnName && this.schema.sort?.direction) {
                    this.sort.active = this.schema.sort.columnName;
                    this.sort.direction = this.schema.sort.direction;
                    this.sort.sortChange.emit({
                        active: this.sort.active,
                        direction: this.sort.direction,
                    });
                }
            });
        }
    }

    onPageChange(event: PageEvent) {
        this.tableService.onPageChange(event.pageIndex + 1, event.pageSize);
    }

    getCellValue(rowIndex: number, column: ColumnSchema, row: any): string {
        return this.tableService.getCellValue(rowIndex, column, row);
    }

    handleRowAction(index: number, action: RowAction, row?: any, extra?: any) {
        this.tableService.handleRowAction(index, action.action, row, extra);
    }

    handleMenuAction(action: MenuItem, row?: any) {
        this.tableService.handleMenuAction(action.action, row);
    }

    onSortChange(sort: Sort) {
        this.tableService.onSortChange({
            columnName: sort.active,
            direction: sort.direction,
        });
    }

    // handle selections
    toggleAllSelection() {
        const isAllSelected = this.isAllSelected();
        this.tableService.dataSource.data.forEach((row: any) => {
            row.selected = !isAllSelected;
        });
    }

    isAllSelected(): boolean {
        return (
            this.tableService.dataSource.data.length > 0 &&
            this.tableService.dataSource.data.every((row: any) => row.selected)
        );
    }

    getSelectedRows(): any[] {
        return this.tableService.dataSource.data.filter((row: any) => row.selected);
    }

    // Expandable Row
    toggleExpandedRow(row: any): void {
        this.expandedRow = this.expandedRow === row ? null : row;
    }

    isExpanded(row: any): boolean {
        return this.expandedRow === row;
    }

    isExpandedRow = (index: number, row: any): boolean => {
        return this.isExpanded(row);
    };

    // menu related
    hasExportMenu(): boolean {
        return this.schema?.menus?.some((m) => m.position === 'export') ?? false;
    }

    hasSettingMenu(): boolean {
        return this.schema?.menus?.some((m) => m.position === 'setting') ?? false;
    }
    getMenuItems(): MenuItem[] {
        return this.schema?.menus?.filter((m) => m.position === 'menu') || [];
    }

    hasMenuItems(): boolean {
        return this.getMenuItems().length > 0;
    }

    getExportMenus(): any[] {
        return this.schema?.menus?.filter((m) => m.position === 'export') || [];
    }

    getSettingMenus(): any[] {
        return this.schema?.menus?.filter((m) => m.position === 'setting') || [];
    }

    evaluateCondition(condition: string | boolean | undefined): boolean {
        return typeof condition === 'boolean' ? condition : false;
    }

    getColorClass(color: string | null | undefined): string {
        switch (color) {
            case 'warn':
                return 'text-warn';
            case 'primary':
                return 'info';
            case 'accent':
                return 'accent';
            case 'success':
                return 'text-success';
            default:
                return 'text-default';
        }
    }
}
