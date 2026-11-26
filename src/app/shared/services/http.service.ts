import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ApiRequest, ApiSuccessResponse, toQueryParams } from '../models';

@Injectable({
    providedIn: 'root',
})
export class HttpService {
    constructor(private http: HttpClient) {}

    list<T>(
        endPoint: string,
        request?: ApiRequest,
        headers?: object,
        baseUrl?: string,
    ): Observable<ApiSuccessResponse<Array<T>>> {
        return this.http.get<ApiSuccessResponse<Array<T>>>(
            `${baseUrl ? baseUrl : environment.baseUrl}${endPoint}${request ? '?' + toQueryParams(request) : ''}`,
            headers,
        );
    }

    post<T, S>(
        endPoint: string,
        data: T,
        request?: ApiRequest,
        headers?: object,
        baseUrl?: string,
    ): Observable<ApiSuccessResponse<S>> {
        const url =
            (baseUrl ? baseUrl : environment.baseUrl) + `${endPoint}${request ? '?' + toQueryParams(request) : ''}`;
        return this.http.post<ApiSuccessResponse<S>>(url, data, headers);
    }

    patch<T, S>(endPoint: string, data: T, headers?: object, baseUrl?: string): Observable<ApiSuccessResponse<S>> {
        return this.http.put<ApiSuccessResponse<S>>(
            `${baseUrl ? baseUrl : environment.baseUrl}${endPoint}`,
            data,
            headers,
        );
    }

    delete<T>(endPoint: string, headers?: object, baseUrl?: string): Observable<ApiSuccessResponse<T>> {
        return this.http.delete<ApiSuccessResponse<T>>(
            `${baseUrl ? baseUrl : environment.baseUrl}${endPoint}`,
            headers,
        );
    }

    get<T>(endPoint: string, query?: string, headers?: object, baseUrl?: string): Observable<ApiSuccessResponse<T>> {
        const url = (baseUrl ? baseUrl : environment.baseUrl) + endPoint + (query ? '?' + query : '');
        return this.http.get<ApiSuccessResponse<T>>(url, headers);
    }
}
