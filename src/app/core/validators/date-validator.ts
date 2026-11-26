import { AbstractControl, FormGroup } from '@angular/forms';
import { isInTheFuture } from '../../shared/utils';

export class DateValidator {
    static PastDateValidator(control: AbstractControl) {
        if (isInTheFuture(new Date(control.value))) {
            return { invalid: true };
        } else {
            return null;
        }
    }

    static FutureDateValidator(control: AbstractControl) {
        if (isInTheFuture(new Date(control.value))) {
            return { invalid: true };
        } else {
            return null;
        }
    }

    static DateBeforeValidator(controlName: string, matchingControlName: string) {
        return (formGroup: FormGroup) => {
            const control = formGroup.controls[controlName];
            const matchingControl = formGroup.controls[matchingControlName];
            if (matchingControl.errors && !matchingControl.errors['invalid']) {
                return;
            }
            if (control.value > matchingControl.value) {
                matchingControl.setErrors({ invalid: true });
            } else {
                matchingControl.setErrors(null);
            }
        };
    }

    static DateAfterValidator(controlName: string, matchingControlName: string) {
        return (formGroup: FormGroup) => {
            const control = formGroup.controls[controlName];
            const matchingControl = formGroup.controls[matchingControlName];
            if (matchingControl.errors && !matchingControl.errors['invalid']) {
                return;
            }
            if (control.value < matchingControl.value) {
                matchingControl.setErrors({ invalid: true });
            } else {
                matchingControl.setErrors(null);
            }
        };
    }
}
