import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export type Direction = 'ltr' | 'rtl';

@Injectable({
    providedIn: 'root',
})
export class DirectionService {
    private directionSubject = new BehaviorSubject<Direction>('ltr');

    constructor() {
        const savedDirection = document.body.getAttribute('dir') as Direction;
        if (savedDirection === 'rtl' || savedDirection === 'ltr') {
            this.setDirection(savedDirection);
        } else {
            this.setDirection('ltr');
        }
    }

    getDirection(): Observable<Direction> {
        return this.directionSubject.asObservable();
    }

    getCurrentDirection(): Direction {
        return this.directionSubject.value;
    }

    setDirection(direction: Direction): void {
        this.directionSubject.next(direction);
        document.body.setAttribute('dir', direction);
    }
}
