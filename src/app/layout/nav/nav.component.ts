import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatBadgeModule } from '@angular/material/badge';
import { MatTooltipModule } from '@angular/material/tooltip';
import { TranslateModule } from '@ngx-translate/core';
import { NotificationComponent } from '../notification/notification.component';
import { Language } from '../../shared/models';
import { ApplicationComponent } from '../../shared/base';
import { PageWrapperComponent } from '../../shared/components/page-wrapper';
import { MatDividerModule } from '@angular/material/divider';

@Component({
    selector: 'app-nav',
    standalone: true,
    imports: [
        CommonModule,
        MatMenuModule,
        MatButtonModule,
        MatIconModule,
        MatToolbarModule,
        MatBadgeModule,
        MatTooltipModule,
        TranslateModule,
        MatDividerModule
    ],
    templateUrl: './nav.component.html',
    styleUrl: './nav.component.sass',
})
export class NavComponent extends ApplicationComponent {
    notifications: { message: string; type?: string }[] = [];
    @Input() isCollapsed = false;
    @Output() collapseChanged = new EventEmitter<boolean>();
    languages: Language[] = [
        {
            language: 'English',
            code: 'en',
            icon: '🇺🇸',
            direction: 'ltr',
            default: true,
            enabled: true,
        },
        {
            language: 'Arabic',
            code: 'ar',
            icon: '🇸🇦',
            direction: 'rtl',
            default: false,
            enabled: true,
        },
    ];
    selectedLangCode?: string = 'en';
    isDarkTheme = false;
    userProfile = {
        name: 'John Doe',
        email: 'john.doe@example.com',
        avatar: 'https://i.pravatar.cc/150?img=3' // Placeholder avatar URL
    }

    override onViewInit(): void {
        this.initializeNavAnimations();
    }

    private initializeNavAnimations(): void {
        // Initialize navigation animations
        setTimeout(() => {
            const navItems = document.querySelectorAll('.nav-action');
            navItems.forEach((item, index) => {
                item.classList.add('animate-view', 'slidefadein-down-view');
                (item as HTMLElement).style.animationDelay = `${index * 100}ms`;
            });
        }, 100);
    }

    toggleCollapse() {
        this.isCollapsed = !this.isCollapsed;
        this.collapseChanged.emit(this.isCollapsed);
    }

    switchLanguage(lang: Language) {
        this.selectedLangCode = lang.code;
        // this.configService.setLanguage(lang).subscribe();
    }

    notifyDialog() {
        // Open notification dialog - implementation depends on dialog service
        console.log('Opening notification dialog');
    }

    navigateToDashboard() {
        this.navigateTo('/dashboard');
    }

    logout(): void {
        localStorage.clear();
        this.navigateTo('/');
    }

    getNotificationCount(): number {
        return this.notifications.filter(n => n.type !== 'read').length;
    }

    toggleTheme(): void {
        this.isDarkTheme = !this.isDarkTheme;
        const body = document.body;
        if (this.isDarkTheme) {
            body.classList.add('dark-theme');
        } else {
            body.classList.remove('dark-theme');
        }
    }
}
