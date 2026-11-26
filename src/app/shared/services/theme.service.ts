import { Injectable } from '@angular/core';

export enum Theme {
    Light = 'light-theme',
    Dark = 'dark-theme',
    HighContrast = 'high-contrast-theme',
}

@Injectable({
    providedIn: 'root',
})
export class ThemeService {
    private currentTheme: Theme = Theme.Light;
    public defaultTheme: Theme = Theme.Light;

    constructor() {
        this.currentTheme = this.defaultTheme;
        this.setTheme(this.currentTheme);
    }

    setTheme(theme: Theme): void {
        this.removeExistingTheme();
        document.documentElement.setAttribute('theme', theme);
        this.currentTheme = theme;
    }

    private removeExistingTheme(): void {
        document.documentElement.removeAttribute('theme');
    }

    initializeTheme(): void {
        this.setTheme(this.currentTheme);
    }

    setSystemTheme(): void {
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        const systemTheme = prefersDark ? Theme.Dark : Theme.Light;
        this.setTheme(systemTheme);
    }
}
