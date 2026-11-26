export interface DefaultPreference {
    language?: string;
    theme?: string;
    direction?: string;
    timezone?: string;
}

export interface DefaultConfig {
    preference?: DefaultPreference;
}

export type DirectionType = 'ltr' | 'rtl';

export interface Language {
    language: string;
    code: string;
    icon: string;
    direction?: DirectionType;
    default?: boolean;
    enabled?: boolean;
}
