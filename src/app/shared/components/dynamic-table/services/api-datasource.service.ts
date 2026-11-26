import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { TableActionService, TableDataSource } from '../interfaces';
import { AlertService, HttpService } from '../../../services';
import { ApiRequest, ApiSuccessResponse, FilterRequest, SortOption } from '../../../models';
import { TableRequest } from '../models';

@Injectable({ providedIn: 'root' })
export class ApiTableDataSource implements TableDataSource {
    source: string = '';
    delete?: string;
    export?: string;
    tableActionService?: TableActionService;
    constructor(private http: HttpService, private alert: AlertService) {}
    setService(service: TableActionService): void {
        this.tableActionService = service;
    }
    refreshTable(): void {
        this.tableActionService?.triggerRefresh();
    }

    setEndpoint(endpoint: string, deleteEndpoint?: string, exportEndpoint?: string) {
        this.source = endpoint;
        this.delete = deleteEndpoint;
        this.export = exportEndpoint;
    }

    getData(request: TableRequest): Observable<ApiSuccessResponse<any[]>> {
        const sorts = request.sort ? [request.sort] : [];
        const apiRequest: ApiRequest = { page: request.page, size: request.size, sort: sorts, filters: request.filter };
        return this.http.list<ApiSuccessResponse<any[]>>(this.source, apiRequest);
    }

    deleteData(request: TableRequest): Observable<ApiSuccessResponse<string>> {
        return new Observable((observer) => {
            this.alert
                .confirmPopup({
                    title: 'Are you sure?',
                    message: 'You are about to delete this record.',
                    confirmText: 'Yes, Delete',
                    cancelText: 'Cancel',
                })
                .then((result) => {
                    if (result && result.isConfirmed) {
                        this.http.delete<string>((this.delete ?? this.source) + '/' + request.row['id']).subscribe({
                            next: (res) => observer.next(res),
                            error: (err) => observer.error(err),
                            complete: () => observer.complete(),
                        });
                    } else {
                        observer.complete();
                    }
                });
        });
    }

    getAllData(request: TableRequest): Observable<ApiSuccessResponse<any[]>> {
        const sorts = request.sort ? [request.sort] : [];
        const apiRequest: ApiRequest = { page: 1, size: 0, sort: sorts, filters: request.filter };
        return this.http.list<ApiSuccessResponse<any[]>>(this.export ?? this.source, apiRequest);
    }
}
