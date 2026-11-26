import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { TranslateModule } from '@ngx-translate/core';
import { AuthService } from '../../auth/services/auth.service';
import { AuthResponse } from '../../auth/models';
import { ApplicationDialog } from '../../shared/base';
import { PageWrapperComponent } from '../../shared/components/page-wrapper';
import { Endpoints } from '../../core/enums';
import { PasswordValidator } from '../../core/validators';

@Component({
    selector: 'app-registration',
    standalone: true,
    imports: [
        CommonModule,
        ReactiveFormsModule,
        MatButtonModule,
        MatCardModule,
        MatCheckboxModule,
        MatFormFieldModule,
        MatIconModule,
        MatInputModule,
        TranslateModule,
        PageWrapperComponent
    ],
    templateUrl: './registration.component.html',
    styleUrl: './registration.component.sass',
})
export class RegistrationComponent extends ApplicationDialog {
    registrationForm: FormGroup = new FormGroup({
        firstName: new FormControl('', [Validators.required, Validators.minLength(2)]),
        lastName: new FormControl('', [Validators.required, Validators.minLength(2)]),
        email: new FormControl('', [Validators.required, Validators.email]),
        password: new FormControl('', [Validators.required, Validators.minLength(8)]),
        confirmPassword: new FormControl('', [Validators.required]),
        agreeToTerms: new FormControl(false, [Validators.requiredTrue]),
    }, [PasswordValidator.MatchValidator('password', 'confirmPassword')]);

    hidePassword = true;
    hideConfirmPassword = true;
    constructor(private authService: AuthService) {
        super();
    }

    onSubmit() {
        if (this.registrationForm.valid) {
            this.request<AuthResponse>(this.http.post<Object, AuthResponse>(Endpoints.REGISTRATION, this.registrationForm.value), {
                formGroup: this.registrationForm,
                showToast: true,
                onSuccess: async (user: AuthResponse | undefined) => {
                    if (user) {
                        await this.authService.saveSession(user);
                        this.closeDialog('close', user);
                    }
                },
            });
        }
    }
}
