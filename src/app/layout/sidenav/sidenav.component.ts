import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { MatMenuModule } from '@angular/material/menu';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { NavMenu } from '../models';
import { MatTooltipModule } from '@angular/material/tooltip';
import { UserType } from '../../auth/enums';
import { AuthorizeDirective } from '../../auth/directives';
import { TranslateModule } from '@ngx-translate/core';
import { ApplicationComponent } from '../../shared/base';
import { SIDENAVMENU } from './sidenav.menu';

@Component({
    selector: 'app-sidenav',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        MatMenuModule,
        MatListModule,
        MatIconModule,
        MatButtonModule,
        MatTooltipModule,
        AuthorizeDirective,
        TranslateModule
    ],
    templateUrl: './sidenav.component.html',
    styleUrl: './sidenav.component.sass',
})
export class SidenavComponent extends ApplicationComponent {
    @Input() isCollapsed = false;
    @Output() collapseChanged = new EventEmitter<boolean>();
    activeRoute = '';

    popupVisible = false;
    popupTop = 0;
    popupChildren: NavMenu[] = [];
    private popupHideTimeout: any;
    menu: NavMenu[] = SIDENAVMENU;

    showPopup(event: MouseEvent, item: NavMenu): void {
        const target = event.currentTarget as HTMLElement;
        const rect = target.getBoundingClientRect();
        this.popupTop = rect.top;
        this.popupChildren = item.children ?? [];
        this.popupVisible = true;
    }

    hasChildren(item: NavMenu): boolean {
        return Array.isArray(item.children) && item.children.length > 0;
    }

    hidePopup(): void {
        this.popupHideTimeout = setTimeout(() => {
            this.popupVisible = false;
            this.popupChildren = [];
        }, 200); // allow small hover delay
    }

    cancelHide(): void {
        clearTimeout(this.popupHideTimeout);
    }
    override onViewInit(): void {
        this.activeRoute = this.router.url;
        this.initializeSidenavAnimations();
    }

    private initializeSidenavAnimations(): void {
        // Initialize sidenav animations
        setTimeout(() => {
            const sidenavItems = document.querySelectorAll('.sidenav-item');
            sidenavItems.forEach((item, index) => {
                item.classList.add('animate-view', 'slidefadein-left-view');
                (item as HTMLElement).style.animationDelay = `${index * 50}ms`;
            });
        }, 100);
    }

    getParentActiveState(item: NavMenu): boolean {
        if (!item.children) return false;
        return item.children.some((child) => this.activeRoute.includes(child.route ?? ''));
    }

    setActive(route: string) {
        this.activeRoute = route;
    }

    toggleCollapse() {
        this.isCollapsed = !this.isCollapsed;
        this.collapseChanged.emit(this.isCollapsed);
    }

    // sidebar.component.ts
    expandedMenus: Set<string> = new Set();

    toggleSubmenu(item: any): void {
        const label = item.label;

        if (this.expandedMenus.has(label)) {
            // If already expanded, collapse it
            this.expandedMenus.delete(label);
        } else {
            // Collapse all others
            this.expandedMenus.clear();
            this.expandedMenus.add(label);
        }
    }

    isExpanded(item: any): boolean {
        return this.expandedMenus.has(item.label);
    }

    trackByRoute(index: number, item: any): string {
        return item.route; // or any unique field (e.g., item.id)
    }
}
