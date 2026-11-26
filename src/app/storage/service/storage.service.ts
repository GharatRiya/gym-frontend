import { Injectable } from '@angular/core';
import { StorageMedia } from '../enums/storage-media.enum';
import { StoragePublisher } from '../storage.publisher';
import { StoragePublisherService } from './storage-publisher.service';

@Injectable({
    providedIn: 'root',
})
export class StorageService {
    publishers: StoragePublisher[] = [];

    constructor(private publishersService: StoragePublisherService) {
        this.publishers = this.publishersService.publishers;
    }

    getProvider<T>(media: StorageMedia): StoragePublisher {
        return this.getMedia(media);
    }

    async addItem<T>(media: StorageMedia, key: string, item: T): Promise<T> {
        return this.getMedia(media).addItem(key, item);
    }
    async getItem<T>(media: StorageMedia, key: string): Promise<T> {
        return this.getMedia(media).getItem(key);
    }
    async getAllItem<T>(media: StorageMedia, key?: string | undefined): Promise<T[]> {
        return this.getMedia(media).getAllItem(key);
    }
    async removeItem<T>(media: StorageMedia, key: string, id?: string): Promise<T> {
        return this.getMedia(media).removeItem(key);
    }
    async removeAll<T>(media: StorageMedia, key?: string | undefined): Promise<any> {
        return this.getMedia(media).removeAll(key);
    }

    private getMedia(media: StorageMedia): StoragePublisher {
        for (let storage of this.publishers) {
            if (storage.storageMedia == media) {
                return storage;
            }
        }
        throw new Error('Method not implemented.');
    }
}
