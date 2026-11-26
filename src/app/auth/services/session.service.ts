import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { StorageService } from '../../storage/service';
import { AuthResponse } from '../../auth/models/auth-response.model';
import { StorageMedia } from '../../storage/enums';
import { environment } from '../../../environments/environment';
import { decryptData, encryptData, formatDecryption, formatEncryption } from '../../shared/utils';

@Injectable({
    providedIn: 'root',
})
export class SessionService {
    public activeSession: BehaviorSubject<AuthResponse | undefined> = new BehaviorSubject<AuthResponse | undefined>(
        undefined,
    );

    constructor(private storage: StorageService) {}
    private readonly JWT_TOKEN = 'JWT_TOKEN';

    async saveSession(authResponse: AuthResponse) {
        const stringData = JSON.stringify(authResponse);
        const encrypted = encryptData(environment.encryptionKey, stringData);
        const formatted = formatEncryption(encrypted);
        await this.storage.addItem<string>(StorageMedia.LOCALSTORAGE, this.JWT_TOKEN, formatted);
    }

    async deleteSession(): Promise<boolean> {
        try {
            await this.storage.removeItem<AuthResponse>(StorageMedia.LOCALSTORAGE, this.JWT_TOKEN);
            return true;
        } catch (error) {
            return false;
        }
    }

    async getSession(): Promise<AuthResponse | null> {
        const encryptedData = await this.storage.getItem<string>(StorageMedia.LOCALSTORAGE, this.JWT_TOKEN);
        if (!encryptedData) return null;
        try {
            const decryptedRaw = decryptData(environment.encryptionKey, formatDecryption(encryptedData));
            const authResponse = JSON.parse(decryptedRaw) as AuthResponse;
            return authResponse;
        } catch (error) {
            return null;
        }
    }

    async getToken(): Promise<string> {
        let user = await this.getSession();
        if (user) {
            let d: Number = new Date().getTime();
            let d2: Number = user.accessExpiresAt;
            let d3: Number = user.refreshExpiresAt;
            if (d > d3) {
                return 'logout';
            }
            if (d > d2) {
                return 'refresh';
            }
            return user.accessToken;
        }
        return 'login';
    }

    async getRefresh(): Promise<string> {
        let user = await this.getSession();
        return user!.refreshToken;
    }
}
