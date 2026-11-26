import { Injectable } from '@angular/core';
import { StorageMedia } from '../enums';
import { StoragePublisher } from '../storage.publisher';

@Injectable({
    providedIn: 'root',
})
export class LocalService extends StoragePublisher {
    override storageMedia = StorageMedia.LOCALSTORAGE;
    db: any;

    constructor() {
        super();
        this.createDb('lsm').then((db) => {
            this.db = db;
        });
    }

    private async waitForDb(key: string) {
        this.db = await this.createDb(key);
        return;
    }

    async createDb(key: string) {}

    async addItem<T>(key: string, item: T): Promise<T> {
        localStorage.setItem(key, JSON.stringify(item));
        return item;
    }

    async getItem<T>(key: string): Promise<T> {
        const data = localStorage.getItem(key);
        if (data) {
            return JSON.parse(data) as T;
        }
        return {} as T;
    }
    async getAllItem<T>(key?: string | undefined): Promise<T[]> {
        await this.waitForDb(key!);
        const items: T[] = await this.db.getAll(key);
        return items;
    }
    async removeItem<T>(key: string, id?: string): Promise<T> {
        localStorage.removeItem(key);
        return {} as T;
    }
    removeAll<T>(key?: string | undefined): Promise<any> {
        throw new Error('Method not implemented.');
    }
}
