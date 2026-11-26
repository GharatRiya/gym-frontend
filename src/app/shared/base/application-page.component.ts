import { Directive, HostListener, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { FormGroup } from '@angular/forms';
import { ActivatedRoute, Params } from '@angular/router';
import { ApplicationComponent, RequestOptions } from './application-component.component';
import { ApiErrorResponse, ApiSuccessResponse, StateAwareComponent } from '../models';

@Directive({
    standalone: true,
})
export abstract class ApplicationPage extends ApplicationComponent implements StateAwareComponent {
    protected activatedRoute = inject(ActivatedRoute);
    protected isDirty = false;

    protected setValidation(formGroup: FormGroup, errors?: { [key: string]: string }): void {
        if (!errors) return;
        Object.entries(errors).forEach(([field, message]) => {
            const control = formGroup.controls[field];
            if (control) {
                const errorMessage = Array.isArray(message) ? message.join(', ') : message;
                try {
                    control.setErrors({ backend: String(errorMessage) });
                    control.markAsTouched();
                } catch (e) {
                    console.error(`Error setting error on `, e, control);
                }
            }
        });
    }

    override request<T>(
        apiCall$: Observable<ApiSuccessResponse<T>>,
        options: (RequestOptions<T>) & {
            formGroup?: FormGroup;
        } = {},
    ): Observable<ApiSuccessResponse<T>> {
        const { formGroup, resetFormOnSuccess = true, onSuccess, onError, ...base } = options;

        return super.request<T>(apiCall$, {
            ...base,
            onSuccess: (data: any) => {
                if (formGroup && resetFormOnSuccess) {
                    formGroup.reset();
                }
                onSuccess?.(data);
            },
            onError: (error: ApiErrorResponse) => {
                if (formGroup && error.errors) {
                    this.setValidation(formGroup, error.errors);
                }
                onError?.(error);
            },
        } as any);
    }

    // ----- Route Info -----
    get queryParams(): Params {
        return this.activatedRoute.snapshot.queryParams;
    }

    get pathParams(): Params {
        return this.activatedRoute.snapshot.params;
    }

    getQueryParam(key: string): string | null {
        return this.queryParams[key] ?? null;
    }

    getPathParam(key: string): string | null {
        return this.pathParams[key] ?? null;
    }

    hasUnsavedChanges(): boolean {
        return this.isDirty;
    }

    // ----- Abstract Methods to be Overridden by Page -----
    @HostListener('window:beforeunload', ['$event'])
    handleBeforeUnload(event: BeforeUnloadEvent) {
        if (this.hasUnsavedChanges()) {
            event.preventDefault();
            event.returnValue = '';
        }
    }
}
