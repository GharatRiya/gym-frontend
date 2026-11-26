export interface ApiErrorResponse {
    success: boolean;
    errorCode: string;
    message: string;
    timestamp: string;
    path: string;
    errors?: { [key: string]: string };
}
