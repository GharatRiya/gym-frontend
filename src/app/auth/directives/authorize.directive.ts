import { AfterViewInit, Directive, ElementRef, Input } from '@angular/core';
import { AuthService } from '../services';
import { UserType } from '../enums';

@Directive({
    selector: '[appAuthorize]',
})
export class AuthorizeDirective implements AfterViewInit {
    @Input('appAuthorize') userTypes: UserType[] = [];

    constructor(private el: ElementRef, private auth: AuthService) { }

    ngAfterViewInit(): void {
        const userTypes = this.userTypes;
        this.auth.isAuthorize(userTypes).subscribe((access: boolean) => {
            if (!access) {
                this.el.nativeElement.style.display = 'none';
            }
        });
    }
}
