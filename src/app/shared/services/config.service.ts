import { Injectable } from '@angular/core';
import { from, map, Observable, of, switchMap, tap } from 'rxjs';
import { StorageService } from '../../storage/service';
import { StorageMedia } from '../../storage/enums';
import { HttpService } from './http.service';
import { TranslateService } from '@ngx-translate/core';
import { DefaultConfig, DefaultPreference, DirectionType, Language } from '../models';
import { DirectionService } from './direction.service';
import { Theme, ThemeService } from './theme.service';

const USER_CONFIG = 'USER_CONFIG';

@Injectable({
    providedIn: 'root',
})
export class DefaultConfigService {
    // ===================== Core Config Methods =====================

    /**
     * Service to manage user configuration and preferences
     */
    constructor(
        protected storage: StorageService,
        protected http: HttpService,
        protected themeService: ThemeService,
        protected translate: TranslateService,
        protected directionService: DirectionService,
    ) {
        // Set default language and load config on service initialization
        this.translate.setDefaultLang('en');
        this.setConfigOrDefault();
    }

    /**
     * Set user config and apply preferences
     * Overridable: Extend this method for custom config logic
     */
    async setConfig(config: DefaultConfig): Promise<void> {
        const preference = config.preference ?? { theme: this.themeService.defaultTheme };
        await this.storage.addItem<DefaultPreference>(StorageMedia.LOCALSTORAGE, USER_CONFIG, preference);
        this.applyPreference(preference);
    }

    /**
     * Load config from storage or set defaults
     * Overridable: Extend this method for custom config logic
     */
    async setConfigOrDefault(): Promise<void> {
        const existingPreference = await this.storage.getItem<DefaultPreference>(
            StorageMedia.LOCALSTORAGE,
            USER_CONFIG,
        );
        const preference: DefaultPreference = existingPreference ?? {
            theme: this.themeService.defaultTheme,
            language: '',
            direction: 'ltr',
        };
        this.translate.use(preference.language ?? 'en');
        this.applyPreference(preference);
    }

    /**
     * Apply theme, language, and direction preferences
     * Overridable: Extend this method for custom preference logic
     */
    protected applyPreference(preference: DefaultPreference): void {
        if (preference.theme) {
            this.themeService.setTheme(preference.theme as Theme);
        }
        if (preference.language) {
            this.translate.use(preference.language);
        }
        if (preference.direction) {
            this.directionService.setDirection(preference.direction as DirectionType);
        }
    }

    /**
     * Save user preferences to storage
     * Overridable: Extend this method for custom save logic
     */
    savePreference(preference: DefaultPreference): Observable<DefaultPreference> {
        this.storage.addItem(StorageMedia.LOCALSTORAGE, USER_CONFIG, preference);
        return of(preference);
    }

    /**
     * Delete user config from storage
     * Overridable: Extend this method for custom delete logic
     */
    async deleteConfig(): Promise<void> {
        await this.storage.removeItem(StorageMedia.LOCALSTORAGE, USER_CONFIG);
    }

    // ===================== Preference Methods =====================

    /**
     * Set default language if not already set
     * @param defaultLanguage Language
     */
    async setDefaultLanguage(defaultLanguage: Language): Promise<void> {
        const existingPreference = await this.storage.getItem<DefaultPreference>(
            StorageMedia.LOCALSTORAGE,
            USER_CONFIG,
        );
        if (!existingPreference?.language) {
            const newPreference: DefaultPreference = {
                ...(existingPreference ?? {}),
                language: defaultLanguage.code,
                direction: defaultLanguage.direction,
            };
            this.translate.setDefaultLang(defaultLanguage.code);
            this.translate.use(defaultLanguage.code);
            this.savePreference(newPreference).subscribe({
                next: () => {
                    this.applyPreference(newPreference);
                },
                error: (err) => {
                    console.error('Failed to save preference to server:', err);
                    this.storage.addItem(StorageMedia.LOCALSTORAGE, USER_CONFIG, newPreference);
                    this.applyPreference(newPreference);
                },
            });
        }
    }

    /**
     * Set theme and update preference
     * @param theme Theme
     */
    setTheme(theme: Theme): Observable<Theme> {
        return from(this.getStoredPreference()).pipe(
            switchMap((prefs) => {
                const updatedPrefs = { ...prefs, theme };
                return this.savePreference(updatedPrefs).pipe(
                    tap(() => this.themeService.setTheme(theme)),
                    map(() => theme),
                );
            }),
        );
    }

    /**
     * Set language and update preference
     * @param language Language
     */
    setLanguage(language: Language): Observable<string> {
        return from(this.getStoredPreference()).pipe(
            switchMap((prefs) => {
                const updatedPrefs = { ...prefs, language: language.code, direction: language.direction };
                return this.savePreference(updatedPrefs).pipe(
                    tap(() => {
                        this.translate.use(language.code);
                        this.applyPreference(updatedPrefs);
                    }),
                    map(() => language.code),
                );
            }),
        );
    }

    /**
     * Set direction and update preference
     * @param direction string
     */
    setDirection(direction: string): Observable<string> {
        return from(this.getStoredPreference()).pipe(
            switchMap((prefs) => {
                const updatedPrefs = { ...prefs, direction };
                return this.savePreference(updatedPrefs).pipe(
                    tap(() => this.directionService.setDirection(direction as DirectionType)),
                    map(() => direction),
                );
            }),
        );
    }

    /**
     * Get current theme from preferences
     */
    getTheme(): Observable<Theme | null> {
        return from(this.getStoredPreference()).pipe(map((prefs) => (prefs?.theme as Theme) ?? null));
    }

    /**
     * Get current language from preferences
     */
    getLanguage(): Observable<string | null> {
        return from(this.getStoredPreference()).pipe(map((prefs) => prefs?.language ?? null));
    }

    /**
     * Get current direction from preferences
     */
    getDirection(): Observable<string | null> {
        return from(this.getStoredPreference()).pipe(map((prefs) => prefs?.direction ?? null));
    }

    // ===================== Utility Methods =====================

    /**
     * Get stored preferences from local storage
     */
    protected async getStoredPreference(): Promise<DefaultPreference> {
        const pref = await this.storage.getItem<DefaultPreference>(StorageMedia.LOCALSTORAGE, USER_CONFIG);
        return pref ?? {};
    }
}
