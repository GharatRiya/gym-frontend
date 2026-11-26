import { Injectable } from '@angular/core';
import { HttpService } from '../services';

@Injectable({
    providedIn: 'root',
})
export class ApplicationService {
    constructor(protected http: HttpService) {}
}
