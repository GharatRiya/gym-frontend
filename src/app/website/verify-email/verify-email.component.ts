import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { AuthService } from '../../auth/services/auth.service';
import { AuthResponse } from '../../auth/models';
import { ApplicationDialog } from '../../shared/base';
import { PageWrapperComponent } from '../../shared/components/page-wrapper';
import { Endpoints } from '../../core/enums';

@Component({
    selector: 'app-verify-email',
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule, PageWrapperComponent],
    templateUrl: './verify-email.component.html',
    styleUrl: './verify-email.component.sass',
})
export class VerifyEmailComponent extends ApplicationDialog {
    verifyEmailForm: FormGroup = new FormGroup({
        email: new FormControl('', []),
        verificationCode: new FormControl('', [])
    });
    constructor(private authService: AuthService) {
        super();
    }

    onSubmit() {
        if (this.verifyEmailForm.valid) {
            this.request<AuthResponse>(this.http.post<Object, AuthResponse>(Endpoints.VERIFY_EMAIL, this.verifyEmailForm.value), {
                formGroup: this.verifyEmailForm,
                showToast: true,
                onSuccess: (user: AuthResponse | undefined) => {
                    if (user) {
                        this.closeDialog('close', user);
                    }
                },
            });
        }
    }
}
