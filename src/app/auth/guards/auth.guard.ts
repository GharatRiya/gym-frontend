import { Injectable } from '@angular/core';
import { CanActivate, ActivatedRouteSnapshot, RouterStateSnapshot, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { map, Observable } from 'rxjs';

@Injectable({
    providedIn: 'root',
})
export class AuthGuard implements CanActivate {
    constructor(private authService: AuthService, private router: Router) {}
    canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<boolean> {
        const userTypes = route.data['userTypes'];
        return this.authService.isAuthorize(userTypes).pipe(
            map((activeSession) => {
                if (!activeSession) {
                    this.router.navigate(['/'], {
                        queryParams: { returnUrl: state.url },
                    });
                    return false;
                }
                return true;
            }),
        );
    }
}
