import { AfterViewInit, DestroyRef, Directive, inject, OnInit } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { map, Observable, tap } from 'rxjs';
import { Params, Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { AlertService, DialogService, HttpService } from '../services';
import { ApiErrorResponse, ApiSuccessResponse, ApplicationDialogConfig, PageState, PageStatus } from '../models';
import { toTitleCase } from '../utils';

type RequestBaseOptions = {
    showToast?: boolean;
    showErrorToast?: boolean;
    redirectPath?: string;
    queryParams?: Params;
    onError?: (error: ApiErrorResponse) => void;
    resetFormOnSuccess?: boolean;
};

type RequestOptionsWithData<T> = RequestBaseOptions & {
    returnFullResponse?: false;
    onSuccess?: (data: T | undefined) => void;
};

type RequestOptionsWithResponse<T> = RequestBaseOptions & {
    returnFullResponse: true;
    onSuccess?: (response: ApiSuccessResponse<T>) => void;
};

export type RequestOptions<T> =
    | RequestOptionsWithData<T>
    | RequestOptionsWithResponse<T>;


@Directive({
    standalone: true,
})
export abstract class ApplicationComponent implements OnInit, AfterViewInit {
    protected http = inject(HttpService);
    protected alert = inject(AlertService);
    protected dialog = inject(DialogService);
    protected translate = inject(TranslateService);
    protected callingApi = false;
    protected destroyRef = inject(DestroyRef);
    protected router = inject(Router);

    protected readonly takeUntilDestroy = takeUntilDestroyed(this.destroyRef);

    pageState: PageState = {
        status: 'loading',
        retry: () => this.retry(),
        shimmerDelay: 300,
    };

    ngOnInit(): void {
        this.init();
    }

    ngAfterViewInit(): void {
        this.afterViewInit();
    }

    private init(): void {
        this.setPageState('loaded');
        this.onViewInit();
    }

    protected setPageState(status: PageStatus, partial?: Partial<PageState>): void {
        this.pageState = {
            status,
            retry: () => this.retry(),
            ...partial,
        };
    }

    retry(): void {
        this.init();
    }

    request<T>(
        apiCall$: Observable<ApiSuccessResponse<T>>,
        options?: RequestOptions<T>,
    ): Observable<ApiSuccessResponse<T>> {
        const {
            showToast = true,
            showErrorToast = true,
            redirectPath,
            queryParams,
            onSuccess,
            onError,
            resetFormOnSuccess = true,
        } = options ?? {};

        this.callingApi = true;

        const handled$ = apiCall$.pipe(
            tap({
                next: (response: ApiSuccessResponse<T>) => {
                    this.callingApi = false;
                    if (showToast) {
                        this.alert.successToast(
                            response.message ?? this.translateKey('API.SUCCESS.DEFAULT'),
                        );
                    }
                    if (redirectPath) {
                        this.navigateTo(redirectPath, queryParams);
                    }

                    if (options?.returnFullResponse) {
                        (options as RequestOptionsWithResponse<T>).onSuccess?.(response);
                    } else {
                        (options as RequestOptionsWithData<T>).onSuccess?.(response.data);
                    }
                },
                error: (error: ApiErrorResponse) => {
                    this.callingApi = false;
                    if (showErrorToast) {
                        this.alert.errorToast(error.message);
                    }
                    onError?.(error);
                },
            }),
            map((x) => x),
            takeUntilDestroyed(this.destroyRef),
        );

        handled$.subscribe();
        return handled$;
    }

    // ----- Navigation Helpers -----
    navigateTo(path: string, queryParams?: Params): void {
        this.router.navigate([path], { queryParams }).catch((err) => {
            console.error('Navigation error:', err);
            this.alert.errorToast(this.translateKey('COMMON.PAGE_OPEN_FAILED', { page: toTitleCase(path) }));
        });
    }

    navigateWithParams(path: string, params: { [key: string]: string }): void {
        this.router.navigate([path, params]).catch((err) => {
            this.alert.errorToast(this.translateKey('COMMON.PAGE_OPEN_FAILED', { page: toTitleCase(path) }));
        });
    }

    openDialog<T>(config: ApplicationDialogConfig, onClose?: (result: any) => void) {
        this.dialog
            .open(config)
            .afterClosed()
            .pipe(this.takeUntilDestroy)
            .subscribe((result) => {
                if (onClose) {
                    onClose(result);
                }
            });
    }

    // ----- Route Info -----
    refreshPage() {
        window.location.reload();
    }

    translateKey(key: string, params?: { [key: string]: string }): string {
        if (key === '' || key == null) {
            return '';
        }
        console.log('Translating key:', key, 'with params:', params);

        return this.translate.instant(key, params);
    }
    // optional abstract methods
    protected onViewInit(): void { }
    protected afterViewInit(): void { }
}
