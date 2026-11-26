import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { ToastOptions } from '../components/toaster/models';

@Injectable({
    providedIn: 'root',
})
export class ToasterService {
    private _toast$ = new BehaviorSubject<ToastOptions | null>(null);
    toast$ = this._toast$.asObservable();

    show(options: ToastOptions) {
        this._toast$.next(options);
    }
}
