import { Observable } from 'rxjs';
import { ApiSuccessResponse, FilterRequest, SortOption } from '../../../models';
import { TableRequest } from '../models';
import { TableActionService } from './table-action.interface';

export interface TableDataSource {
    source: string | any[];
    getData(request: TableRequest): Observable<ApiSuccessResponse<any[]>>;
    getAllData(request: TableRequest): Observable<ApiSuccessResponse<any[]>>;
    deleteData(request: TableRequest): Observable<ApiSuccessResponse<string>>;
    setService(service: TableActionService): void;
    refreshTable(): void;
}
