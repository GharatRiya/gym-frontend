import { Routes } from '@angular/router';
import { WebsiteComponent } from './layout/website/website.component';
import { HomeComponent } from './website/home/home.component';
import { DashboardComponent } from './layout/dashboard/dashboard.component';
import { AuthGuard } from './auth/guards/auth.guard';
import { Permission, UserType } from './auth/enums';
import { AdminDashboardComponent } from './main/admin-dashboard/admin-dashboard.component';
import { ViewStarterPageComponent } from './main/starter-page/view-starter-page/view-starter-page.component';
import { StarterPageComponent } from './main/starter-page/starter-page/starter-page.component';
import { ForgotPasswordComponent } from './website/forgot-password/forgot-password.component';
import { ResetPasswordComponent } from './website/reset-password/reset-password.component';
import { VerifyEmailComponent } from './website/verify-email/verify-email.component';
import { LoginComponent } from './website/login/login.component';
import { RegistrationComponent } from './website/registration/registration.component';

export const routes: Routes = [
    {
        path: '',
        component: WebsiteComponent,
        children: [
            {
                path: '',
                component: HomeComponent,
            },
            {
                path: 'forgot-password',
                component: ForgotPasswordComponent
            },
            {
                path: 'reset-password',
                component: ResetPasswordComponent
            },
            {
                path: 'login',
                component: LoginComponent
            },
            {
                path: 'register',
                component: RegistrationComponent
            }

        ],
    },

    {
        path: 'dashboard',
        component: DashboardComponent,
        children: [
            {
                path: '',
                component: AdminDashboardComponent,
            },
            {
                path: 'starter-page/:id',
                component: ViewStarterPageComponent,
                canActivate: [AuthGuard],
                data: { userTypes: [UserType.ADMIN] },
            },
            {
                path: 'starter-page',
                component: StarterPageComponent,

            },
        ],
    },
    { path: '**', redirectTo: '' },
];
