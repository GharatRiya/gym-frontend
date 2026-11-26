import { AbstractControl, FormGroup, ValidationErrors } from '@angular/forms';

export class PasswordValidator {
    /**
     * Validates that two password fields match.
     * @param controlName The key of the password control
     * @param matchingControlName The key of the confirm password control
     */
    static MatchValidator(controlName: string, matchingControlName: string) {
        return (formGroup: AbstractControl): ValidationErrors | null => {
            const group = formGroup as FormGroup;
            const passwordControl = group.get(controlName);
            const confirmPasswordControl = group.get(matchingControlName);

            if (!passwordControl || !confirmPasswordControl) {
                return null; // controls not found
            }

            const password = passwordControl.value;
            const confirmPassword = confirmPasswordControl.value;

            if (password !== confirmPassword) {
                // Merge with existing errors if any
                confirmPasswordControl.setErrors({
                    ...confirmPasswordControl.errors,
                    passwordMismatch: true,
                });
            } else {
                if (confirmPasswordControl.errors) {
                    const { passwordMismatch, ...otherErrors } = confirmPasswordControl.errors;
                    confirmPasswordControl.setErrors(Object.keys(otherErrors).length ? otherErrors : null);
                }
            }

            return null;
        };
    }
}