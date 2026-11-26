import { StorageMedia } from './enums/storage-media.enum';

export abstract class StoragePublisher {
    storageMedia: StorageMedia = StorageMedia.LOCALSTORAGE;
    abstract createDb(key: string, config?: any): any;
    abstract addItem<T>(key: string, item: T): Promise<T>;
    abstract getItem<T>(key: string): Promise<T>;
    abstract getAllItem<T>(key?: string): Promise<Array<T>>;
    abstract removeItem<T>(key: string, id?: string): Promise<T>;
    abstract removeAll<T>(key?: string): Promise<any>;
}
