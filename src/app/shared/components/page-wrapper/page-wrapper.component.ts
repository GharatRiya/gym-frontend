import { Component, Input, OnInit, ContentChild, TemplateRef, ChangeDetectionStrategy, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { TranslateModule } from '@ngx-translate/core';
import { ApplicationComponent } from '../../base';
import { PageState } from '../../models';
import { ResponsiveService } from '../../services';

@Component({
    selector: 'app-page-wrapper',
    standalone: true,
    imports: [
        CommonModule,
        MatProgressSpinnerModule,
        MatButtonModule,
        MatIconModule,
        TranslateModule
    ],
    templateUrl: './page-wrapper.component.html',
    styleUrls: ['./page-wrapper.component.sass'],
    changeDetection: ChangeDetectionStrategy.OnPush,
    host: {
        '[class]': 'responsiveClass',
        '[attr.data-theme]': 'currentTheme()'
    }
})
export class PageWrapperComponent extends ApplicationComponent {
    responsiveClass: string = '';

    // Page State Management
    @Input() state: PageState = { status: 'loaded' };

    // Layout Configuration
    @Input() containerClass = 'container-fluid';
    @Input() showHeader = true;
    @Input() showFooter = false;
    @Input() showBreadcrumb = false;

    // Header Configuration
    @Input() title?: string;
    @Input() subtitle?: string;
    @Input() breadcrumbs: Array<{ label: string; link?: string; current?: boolean }> = [];

    // Loading State Configuration
    @Input() showShimmer = false;
    @Input() shimmerLines = Array(5).fill(0); // Number of shimmer lines
    @Input() loadingMessage = 'COMMON.LOADING';

    // Error State Configuration
    @Input() showRetry = true;
    @Input() errorTitle = 'COMMON.ERROR';
    @Input() errorMessage = 'API.ERROR.DEFAULT';

    // Empty State Configuration
    @Input() showEmptyAction = true;
    @Input() emptyTitle = 'DASHBOARD.EMPTY_STATE.TITLE';
    @Input() emptyMessage = 'DASHBOARD.EMPTY_STATE.DESCRIPTION';
    @Input() emptyActionText = 'DASHBOARD.EMPTY_STATE.ACTION';
    @Input() emptyIcon = 'inbox';
    @Input() emptyActionIcon = 'add';

    // Template References
    @ContentChild('headerActions') headerActions?: TemplateRef<any>;
    @ContentChild('footerContent') footerContent?: TemplateRef<any>;

    // Theme Management
    currentTheme = signal<string>('light');

    constructor(protected responsive: ResponsiveService) {
        super();
        this.responsive.screenClass.subscribe(sc => this.responsiveClass = sc);
    }

    override ngOnInit(): void {
        this.onViewInit();
    }

    override onViewInit(): void {
        this.initializeTheme();
        this.setupThemeListener();
    }

    private initializeTheme(): void {
        // Get theme from localStorage or system preference
        const savedTheme = localStorage.getItem('app-theme');
        const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        const systemPrefersHighContrast = window.matchMedia('(prefers-contrast: high)').matches;

        let theme = 'light';
        if (savedTheme) {
            theme = savedTheme;
        } else if (systemPrefersHighContrast) {
            theme = 'high-contrast';
        } else if (systemPrefersDark) {
            theme = 'dark';
        }

        this.currentTheme.set(theme);
        document.documentElement.setAttribute('data-theme', theme);
    }

    private setupThemeListener(): void {
        // Listen for theme changes from other components
        window.addEventListener('theme-changed', (event: any) => {
            const newTheme = event.detail.theme;
            this.currentTheme.set(newTheme);
            document.documentElement.setAttribute('data-theme', newTheme);
        });

        // Listen for system theme changes
        window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
            if (!localStorage.getItem('app-theme')) {
                const newTheme = e.matches ? 'dark' : 'light';
                this.currentTheme.set(newTheme);
                document.documentElement.setAttribute('data-theme', newTheme);
            }
        });
    }

    // Getter methods for backward compatibility
    get isLoading() {
        return this.state?.status === 'loading';
    }

    get isError() {
        return this.state?.status === 'error';
    }

    get isInternetError() {
        return this.state?.status === 'internetError';
    }

    get isLoaded() {
        return this.state?.status === 'loaded';
    }

    get isEmpty() {
        return this.state?.status === 'empty';
    }

    onRetry(): void {
        if (this.state.retry) {
            this.state.retry();
        }
        // Note: retry method is available in parent components that extend ApplicationComponent
    }

    onEmptyAction(): void {
        // Emit empty action event - can be overridden by parent components
        // This is a placeholder that parent components can override
    }

    // Utility method to update state from parent components
    updateState(status: PageState['status'], options?: { errorMessage?: string; internetErrorMessage?: string; retry?: () => void }): void {
        this.state = {
            ...this.state,
            status,
            errorMessage: options?.errorMessage,
            internetErrorMessage: options?.internetErrorMessage,
            retry: options?.retry
        };
    }

    // Method to show loading with optional shimmer
    showLoading(useShimmer = false): void {
        this.showShimmer = useShimmer;
        this.updateState('loading');
    }

    // Method to show error state
    showError(errorMessage?: string, title?: string): void {
        if (errorMessage) this.errorMessage = errorMessage;
        if (title) this.errorTitle = title;
        this.updateState('error');
    }

    // Method to show empty state
    showEmpty(title?: string, message?: string): void {
        if (title) this.emptyTitle = title;
        if (message) this.emptyMessage = message;
        this.updateState('empty');
    }

    // Method to show loaded state
    showLoaded(data?: any): void {
        this.updateState('loaded', data);
    }
}
