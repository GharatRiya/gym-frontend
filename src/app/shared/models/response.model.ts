/* It's a generic class that can be used to create a response object for any API endpoint */
export interface ApiSuccessResponse<T> {
    data: T | undefined;
    message?: string;
    status?: 'SUCCESS';
    total?: number;
    currentPage?: number;
    pageSize?: number;
    totalPages?: number;
    hasNext?: boolean;
    hasPrevious?: boolean;
    isFirst?: boolean;
    isLast?: boolean;
}
