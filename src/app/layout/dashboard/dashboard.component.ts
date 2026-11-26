import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { NavigationEnd, RouterOutlet } from '@angular/router';
import { NavComponent } from '../nav/nav.component';
import { filter, map } from 'rxjs';
import { SidenavComponent } from '../sidenav/sidenav.component';
import { ApplicationComponent } from '../../shared/base';
import { PageWrapperComponent } from '../../shared/components/page-wrapper';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
import { TranslateModule } from '@ngx-translate/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';

@Component({
    selector: 'app-dashboard',
    standalone: true,
    imports: [
        CommonModule,
        RouterOutlet,
        NavComponent,
        SidenavComponent,
        MatSidenavModule,
        MatToolbarModule,
        MatTooltipModule,
        MatIconModule,
        TranslateModule
    ],
    templateUrl: './dashboard.component.html',
    styleUrl: './dashboard.component.sass',
})
export class DashboardComponent extends ApplicationComponent {
    isCollapsed = false;
    pageTitle = 'DASHBOARD.TITLE';

    override onViewInit(): void {
        this.initializeTitle();
        this.setupRouteListener();
        this.initializeDashboardAnimations();
    }

    /**
     * Initialize the page title
     */
    private initializeTitle(): void {
        this.pageTitle = this.getRouteTitle();
    }

    /**
     * Set up router event listener for title updates
     */
    private setupRouteListener(): void {
        this.router.events
            .pipe(
                filter((event) => event instanceof NavigationEnd),
                map(() => this.getRouteTitle()),
                takeUntilDestroyed(this.destroyRef)
            )
            .subscribe((title: string) => {
                this.pageTitle = title;
                this.updatePageTitle(title);
            });
    }

    /**
     * Get route title from route data or return default
     */
    private getRouteTitle(): string {
        // Get title from route data if available, otherwise use default
        const url = this.router.url;

        // Map URLs to translation keys
        const titleMap: { [key: string]: string } = {
            '/dashboard': 'DASHBOARD.TITLE',
            '/dashboard/admin': 'ADMIN_DASHBOARD.TITLE',
            '/dashboard/starter-page': 'STARTER_PAGE.TITLE',
            '/dashboard/users': 'USERS.TITLE',
            '/dashboard/settings': 'SETTINGS.TITLE'
        };

        return titleMap[url] || 'DASHBOARD.TITLE';
    }

    /**
     * Update document title for SEO and accessibility
     */
    private updatePageTitle(translationKey: string): void {
        const title = this.translateKey(translationKey);
        const appName = this.translateKey('APP.NAME');
        document.title = `${title} - ${appName}`;
    }

    /**
     * Initialize dashboard layout animations
     */
    private initializeDashboardAnimations(): void {
        // Dashboard animations are handled by CSS classes
        // Additional JavaScript animations can be added here if needed
        setTimeout(() => {
            this.triggerContentAnimations();
        }, 150);
    }

    /**
     * Trigger content area animations
     */
    private triggerContentAnimations(): void {
        const contentElements = document.querySelectorAll('.animate-view');
        contentElements.forEach((element, index) => {
            setTimeout(() => {
                element.classList.add('in-view');
            }, index * 100);
        });
    }

    /**
     * Handle sidenav toggle from navigation component
     */
    onSidenavToggle(): void {
        this.isCollapsed = !this.isCollapsed;
        this.updateContentLayout();
        this.saveLayoutPreference();
    }

    /**
     * Handle sidenav collapse change from sidenav component
     */
    isCollapseds(event: any): boolean {
        this.isCollapsed = event;
        this.updateContentLayout();
        this.saveLayoutPreference();
        return this.isCollapsed;
    }

    /**
     * Update content layout classes
     */
    private updateContentLayout(): void {
        const contentWrapper = document.querySelector('.content-wrapper');
        if (contentWrapper) {
            contentWrapper.classList.toggle('content-expanded', this.isCollapsed);
            contentWrapper.classList.toggle('content-collapsed', !this.isCollapsed);
        }
    }

    /**
     * Save layout preference to localStorage
     */
    private saveLayoutPreference(): void {
        try {
            localStorage.setItem('dashboard-sidenav-collapsed', this.isCollapsed.toString());
        } catch (error) {
            console.warn('Failed to save layout preference:', error);
        }
    }

    /**
     * Load layout preference from localStorage
     */
    private loadLayoutPreference(): void {
        try {
            const saved = localStorage.getItem('dashboard-sidenav-collapsed');
            if (saved !== null) {
                this.isCollapsed = saved === 'true';
            }
        } catch (error) {
            console.warn('Failed to load layout preference:', error);
        }
    }

    /**
     * Handle page refresh action
     */
    onRefreshPage(): void {
        window.location.reload();
    }

    /**
     * Handle responsive layout changes
     */
    private handleResponsiveLayout(): void {
        const mediaQuery = window.matchMedia('(max-width: 768px)');

        const handleScreenChange = (e: MediaQueryListEvent) => {
            if (e.matches) {
                // Mobile view - collapse sidenav
                this.isCollapsed = true;
            } else {
                // Desktop view - restore preference
                this.loadLayoutPreference();
            }
            this.updateContentLayout();
        };

        mediaQuery.addEventListener('change', handleScreenChange);

        // Initial check
        if (mediaQuery.matches) {
            this.isCollapsed = true;
        } else {
            this.loadLayoutPreference();
        }
    }

    /**
     * Component initialization
     */
    override ngOnInit(): void {
        super.ngOnInit();
        this.handleResponsiveLayout();
    }
}
