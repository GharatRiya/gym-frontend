import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { AuthService } from '../../auth/services/auth.service';
import { ApplicationDialog } from '../../shared/base';
import { PageWrapperComponent } from '../../shared/components/page-wrapper';
import { Endpoints } from '../../core/enums';
import { PasswordValidator } from '../../core/validators';

@Component({
    selector: 'app-reset-password',
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule, PageWrapperComponent],
    templateUrl: './reset-password.component.html',
    styleUrl: './reset-password.component.sass',
})
export class ResetPasswordComponent extends ApplicationDialog {
    @Input() token: string = '';
    resetPasswordForm: FormGroup = new FormGroup({
        token: new FormControl(this.token, []),
        password: new FormControl('', []),
        confirmPassword: new FormControl('', []),
    }, { validators: PasswordValidator.MatchValidator('password', 'confirmPassword') });
    constructor(private authService: AuthService) {
        super();
    }
    protected override onViewInit(): void {
        this.resetPasswordForm.get('token')?.setValue(this.token);
    }

    onSubmit() {
        if (this.resetPasswordForm.valid) {
            this.request<string>(this.http.post<Object, string>(Endpoints.RESET_PASSWORD, { token: this.token, password: this.resetPasswordForm.get('password')?.value }), {
                formGroup: this.resetPasswordForm,
                showToast: true,
                onSuccess: (response: string | undefined) => {
                    if (response) {
                        this.closeDialog('open_login', response);
                    }
                },
            });
        }
    }
}
