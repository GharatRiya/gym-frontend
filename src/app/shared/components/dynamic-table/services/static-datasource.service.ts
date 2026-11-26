import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { TableActionService, TableDataSource } from '../interfaces';
import { ApiSuccessResponse, FilterRequest, SortOption } from '../../../models';
import { TableRequest } from '../models';

@Injectable({ providedIn: 'root' })
export class SataticTableDataSource implements TableDataSource {
    source: any[] = [];
    constructor() {
        this.source = [];
    }
    tableActionService?: TableActionService;
    setService(service: TableActionService): void {
        this.tableActionService = service;
    }
    refreshTable(): void {
        this.tableActionService?.triggerRefresh();
    }
    deleteData(request: TableRequest): Observable<ApiSuccessResponse<string>> {
        return of();
    }
    getAllData(request: TableRequest): Observable<ApiSuccessResponse<any[]>> {
        return of({
            data: this.source,
            message: 'Success',
            status: 'SUCCESS',
            total: this.source.length,
            currentPage: 0,
            pageSize: 0,
            totalPages: 1,
            hasNext: false,
            hasPrevious: false,
            isFirst: true,
            isLast: true,
        });
    }

    setData(data: any[]) {
        this.source = data;
    }
    getData(request: TableRequest): Observable<ApiSuccessResponse<any[]>> {
        return of({
            data: this.source,
            message: 'Success',
            status: 'SUCCESS',
            total: this.source.length,
            currentPage: request.page,
            pageSize: request.size,
            totalPages: 1,
            hasNext: false,
            hasPrevious: false,
            isFirst: true,
            isLast: true,
        });
    }
}
