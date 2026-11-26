import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../auth/services/auth.service';
import { ApplicationDialog } from '../../shared/base';
import { PageWrapperComponent } from '../../shared/components/page-wrapper';
import { Endpoints } from '../../core/enums';

@Component({
    selector: 'app-forgot-password',
    standalone: true,
    imports: [
        CommonModule,
        PageWrapperComponent,
        ReactiveFormsModule
    ],
    templateUrl: './forgot-password.component.html',
    styleUrl: './forgot-password.component.sass',
})
export class ForgotPasswordComponent extends ApplicationDialog {
    forgotPasswordForm: FormGroup = new FormGroup({
        email: new FormControl('', [Validators.required, Validators.email]),
    });
    constructor(private authService: AuthService) {
        super();
    }

    onSubmit() {
        if (this.forgotPasswordForm.valid) {
            this.request<string>(this.http.post<Object, string>(Endpoints.FORGOT_PASSWORD, this.forgotPasswordForm.value), {
                formGroup: this.forgotPasswordForm,
                showToast: true,
                onSuccess: (response: string | undefined) => {
                    if (response) {
                        this.closeDialog('open_reset', response);
                    }
                },
            });
        }
    }
}
