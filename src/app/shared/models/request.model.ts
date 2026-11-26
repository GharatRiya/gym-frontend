export enum FilterOperation {
    EQUALS = 'EQUALS',
    NOT_EQUALS = 'NOT_EQUALS',
    CONTAINS = 'CONTAINS',
    STARTS_WITH = 'STARTS_WITH',
    ENDS_WITH = 'ENDS_WITH',
    GREATER_THAN = 'GREATER_THAN',
    GREATER_THAN_OR_EQUAL = 'GREATER_THAN_OR_EQUAL',
    LESS_THAN = 'LESS_THAN',
    LESS_THAN_OR_EQUAL = 'LESS_THAN_OR_EQUAL',
    IN = 'IN',
    NOT_IN = 'NOT_IN',
    BETWEEN = 'BETWEEN',
    IS_NULL = 'IS_NULL',
    IS_NOT_NULL = 'IS_NOT_NULL',
}

export interface SortOption {
    columnName: string;
    direction: 'asc' | 'desc' | '';
}

export interface FilterRequest {
    field?: string;
    operation?: FilterOperation;
    value?: any;

    logicalOperator?: 'AND' | 'OR';
    children?: FilterRequest[];
}

export interface ApiRequest {
    page?: number;
    size?: number;
    sort?: SortOption[];
    filters?: FilterRequest;
}

export function toQueryParams(request: ApiRequest): string {
    let query = `page=${request.page ?? 1}`;

    if (request.size != null) {
        query += `&size=${request.size}`;
    }

    if (request.sort?.length) {
        for (const element of request.sort) {
            query += `&sort=${element.columnName},${element.direction}`;
        }
    }

    if (request.filters) {
        query += `&filter=${encodeURIComponent(JSON.stringify(request.filters))}`;
    }

    return query;
}
