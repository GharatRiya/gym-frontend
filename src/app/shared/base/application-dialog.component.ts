import { Directive, EventEmitter, HostListener, Output } from '@angular/core';
import { Observable } from 'rxjs';
import { FormGroup } from '@angular/forms';
import { Params } from '@angular/router';
import { ApplicationComponent, RequestOptions } from './application-component.component';
import { ApiErrorResponse, ApiSuccessResponse, DialogAction, StateAwareComponent } from '../models';

@Directive({
    standalone: true,
})
export abstract class ApplicationDialog extends ApplicationComponent implements StateAwareComponent {
    protected isDirty = false;

    @Output() dialogAction = new EventEmitter<DialogAction<unknown>>();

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

    closeDialog(event: string, data: any) {
        this.dialogAction.emit({ type: event, data });
    }
}
