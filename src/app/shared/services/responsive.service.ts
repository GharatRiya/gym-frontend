import { Injectable } from '@angular/core';
import { BehaviorSubject, map } from 'rxjs';

export enum ScreenSize {
    PHONE = 'PHONE',
    TABLET = 'TABLET',
    LAPTOP = 'LAPTOP',
    LARGE = 'LARGE',
}

@Injectable({
    providedIn: 'root',
})
export class ResponsiveService {
    private screenSizeSubject = new BehaviorSubject<ScreenSize>(this.getScreenSize(window.innerWidth));

    screenClass = this.screenSizeSubject.asObservable().pipe(map((size) => size.toLowerCase()));

    constructor() {
        window.addEventListener('resize', this.onResize.bind(this));
        this.updateBodyClass(this.screenSizeSubject.value);
    }

    private getScreenSize(width: number): ScreenSize {
        if (width <= 600) {
            return ScreenSize.PHONE;
        } else if (width > 600 && width <= 768) {
            return ScreenSize.TABLET;
        } else if (width > 768 && width <= 960) {
            return ScreenSize.TABLET;
        } else if (width > 960 && width <= 1279) {
            return ScreenSize.LAPTOP;
        } else {
            return ScreenSize.LARGE;
        }
    }

    private onResize(event: Event): void {
        const width = (event.target as Window).innerWidth;
        const newSize = this.getScreenSize(width);

        // Update the screen size only if it has changed
        if (newSize !== this.screenSizeSubject.value) {
            this.screenSizeSubject.next(newSize);
            this.updateBodyClass(newSize);
        }
    }

    private updateBodyClass(screenSize: ScreenSize): void {
        document.documentElement.setAttribute('responsive', screenSize.toLowerCase());
    }

    get currentScreenSize(): ScreenSize {
        return this.screenSizeSubject.value;
    }

    // get getClass(): string {
    //   return this.screenSizeSubject.value.toLowerCase();
    // }
}
