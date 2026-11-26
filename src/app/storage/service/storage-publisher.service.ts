import { Injectable } from '@angular/core';
import { LocalService } from '../local/local.service';
import { StoragePublisher } from '../storage.publisher';

@Injectable({
    providedIn: 'root',
})
export class StoragePublisherService {
    constructor() {
        // Build publishers arrays
        this.buildPublishers();
    }

    // Public properties
    publishers: StoragePublisher[] = [];

    // Build publishers array
    buildPublishers(): void {
        // Create instance of LogConsole Class
        this.publishers.push(new LocalService());
    }
}
