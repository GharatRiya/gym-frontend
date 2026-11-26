import { Injectable, Injector } from '@angular/core';
import { HttpRequest, HttpHandler, HttpInterceptor, HttpHeaders } from '@angular/common/http';
import { switchMap } from 'rxjs';
import { TokenService } from '../services/token.service';
import { TranslateService } from '@ngx-translate/core';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {
    constructor(private tokenService: TokenService, private injector: Injector) {}

    intercept(request: HttpRequest<any>, next: HttpHandler) {
        let headers: HttpHeaders = request.headers;
        if (request.headers.get('noauth')) {
            headers = headers.delete('noauth');
            return next.handle(request);
        } else {
            return this.tokenService.getToken().pipe(
                switchMap((token: string) => {
                    if (!request.headers.get('noauth')) {
                        headers = headers.append('Authorization', 'Bearer ' + token);
                        const translate = this.injector.get(TranslateService);
                        const currentLang = translate.currentLang || 'en';
                        headers = headers.set('Accept-Language', currentLang);
                        headers = headers.delete('noauth');
                    }
                    request = request.clone({
                        headers,
                    });
                    return next.handle(request);
                }),
            );
        }
    }
}
