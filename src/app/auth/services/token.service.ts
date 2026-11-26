import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { from, map, Observable, of, switchMap, tap } from 'rxjs';
import { Endpoints } from '../../core/enums';
import { StorageService } from '../../storage/service';
import { HttpService } from '../../shared/services';
import { SessionService } from './session.service';
import { AuthResponse, RefreshRequest } from '../models';
import { ApiSuccessResponse } from '../../shared/models';
import { arrayIntersection, hasAllElements } from '../../shared/utils';

@Injectable({
    providedIn: 'root',
})
export class TokenService {
    constructor(
        private http: HttpService,
        private sessionService: SessionService,
        private router: Router,
        private storage: StorageService,
    ) {}

    refreshToken(login: RefreshRequest): Observable<ApiSuccessResponse<AuthResponse>> {
        return this.http
            .post<RefreshRequest, AuthResponse>(Endpoints.REFRESH_TOKEN, login, undefined, {
                headers: { noauth: 'true' },
            })
            .pipe(tap((data) => this.saveSession(data.data!)));
    }

    logoutApi(refresh: RefreshRequest): Observable<ApiSuccessResponse<AuthResponse>> {
        return this.http.post<RefreshRequest, AuthResponse>(Endpoints.LOGOUT, refresh, undefined, {
            headers: { noauth: 'true' },
        });
    }

    logout(): Observable<any> {
        return this.getRefreshToken().pipe(
            switchMap((refreshToken: string) => {
                return this.logoutApi({ refreshToken }).pipe(
                    switchMap((response) => {
                        return from(this.deleteSession()).pipe(map(() => response?.data?.accessToken));
                    }),
                );
            }),
        );
    }

    async saveSession(user: AuthResponse) {
        await this.sessionService.saveSession(user);
    }

    private deleteSession(): Observable<boolean> {
        return from(this.sessionService.deleteSession()).pipe(
            map((token) => {
                this.router.navigate(['login']);
                return true;
            }),
        );
    }

    getSession(): Observable<AuthResponse | null> {
        return from(this.sessionService.getSession());
    }

    getToken(): Observable<string> {
        return from(this.sessionService.getToken()).pipe(
            switchMap((token) => {
                if (token == 'logout') {
                    this.logout().subscribe();
                    throw new Error('Valid token not returned');
                }
                if (token == 'refresh') {
                    return this.getRefreshToken().pipe(
                        switchMap((refreshToken: string) => {
                            return this.refreshToken({ refreshToken: refreshToken }).pipe(
                                switchMap((d) => {
                                    return from([d.data!.accessToken]);
                                }),
                            );
                        }),
                    );
                } else {
                    return from([token]);
                }
            }),
        );
    }

    /**
     * It returns an observable that emits a string
     * @returns Observable<string>
     */
    getRefreshToken(): Observable<string> {
        return from(this.sessionService.getRefresh());
    }
}
