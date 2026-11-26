import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { DefaultConfigService } from '../../shared/services';
import { ApplicationPreference } from '../models';

@Injectable({
    providedIn: 'root',
})
export class ApplicationConfigService extends DefaultConfigService {
    // ===================== Core Config Methods (Overrides) =====================

    /**
     * Override: Load config from storage or set defaults
     */
    override async setConfigOrDefault(): Promise<void> {
        await super.setConfigOrDefault();
    }

    /**
     * Override: Apply theme, language, and direction preferences
     */
    override applyPreference(preference: ApplicationPreference): void {
        super.applyPreference(preference);
    }

    /**
     * Override: Save user preferences to server and local storage
     */
    override savePreference(preference: ApplicationPreference): Observable<ApplicationPreference> {
        return super.savePreference(preference);
    }

    /**
     * Override: Delete user config from storage
     */
    override async deleteConfig(): Promise<void> {
        await super.deleteConfig();
    }

    // ===================== Custom Methods =====================
}
