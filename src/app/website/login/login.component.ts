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

@Component({
    selector: 'app-login',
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
    templateUrl: './login.component.html',
    styleUrl: './login.component.sass',
})
export class LoginComponent extends ApplicationDialog {
    loginForm: FormGroup = new FormGroup({
        email: new FormControl('', [Validators.required, Validators.email]),
        password: new FormControl('', [Validators.required, Validators.minLength(6)]),
        rememberMe: new FormControl(false, []),
    });

    hidePassword = true;
    constructor(private authService: AuthService) {
        super();
    }

    onSubmit() {
        if (this.loginForm.valid) {
            this.request<AuthResponse>(this.http.post<Object, AuthResponse>(Endpoints.LOGIN, this.loginForm.value), {
                formGroup: this.loginForm,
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

    openForgotPassword() {
        this.closeDialog('open_forgot', null);
    }
}
