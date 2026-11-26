import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { AuthResponse } from '../models/auth-response.model';
import { from, map, Observable, of, switchMap } from 'rxjs';
import { TokenService } from './token.service';
import { arrayIntersection, hasAllElements } from '../../shared/utils';
import { UserType } from '../enums';
import { ApplicationConfigService } from '../../core/services';

@Injectable({
    providedIn: 'root',
})
export class AuthService {
    constructor(private tokenService: TokenService, private configService: ApplicationConfigService) { }

    logout(): Observable<any> {
        return this.tokenService.logout().pipe(switchMap(() => from(this.configService.deleteConfig())));
    }

    async saveSession(user: AuthResponse) {
        if (user.config) {
            await this.configService.setConfig(user.config);
        }
        await this.tokenService.saveSession(user);
    }

    isAuthorize(userType?: UserType[]): Observable<boolean> {
        return this.tokenService.getToken().pipe(
            switchMap((token) => {
                if (!token || token === 'login' || token === 'logout') {
                    return of(false);
                }
                if (userType && userType.length === 0) {
                    return of(true);
                }
                return this.tokenService.getSession().pipe(
                    map((auth) => {
                        if (!auth?.user) return false;
                        const currentUserType: UserType = auth.user.userType ?? UserType.USER;
                        if (userType && !userType.includes(currentUserType)) {
                            return false;
                        }
                        return true;
                    }),
                );
            }),
        );
    }
}
