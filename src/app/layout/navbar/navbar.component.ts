import { CommonModule } from '@angular/common';
import { Component, HostListener } from '@angular/core';
import { NavigationEnd, RouterModule } from '@angular/router';
import { ResponsiveService } from '../../shared/services/responsive.service';
import { ApplicationComponent } from '../../shared/base';
import { TranslateModule } from '@ngx-translate/core';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';

@Component({
    selector: 'app-navbar',
    standalone: true,
    imports: [RouterModule, CommonModule, TranslateModule, MatIconModule, MatButtonModule],
    templateUrl: './navbar.component.html',
    styleUrl: './navbar.component.sass',
})
export class NavbarComponent extends ApplicationComponent {
    isMenuOpen = false;
    isScrolled = false;

    // Navigation items with translation keys
    navigationItems = [
        { label: 'NAVBAR.HOME', route: '/home', icon: 'home' },
        { label: 'NAVBAR.SERVICES', route: '/services', icon: 'business' },
        { label: 'NAVBAR.ABOUT', route: '/about', icon: 'info' },
        { label: 'NAVBAR.CONTACT', route: '/contact', icon: 'contact_mail' }
    ];

    override onViewInit(): void {
        // Initialize navbar animations
        this.initializeNavbarAnimations();

        // Listen to router events to close mobile menu
        this.router.events.subscribe((event) => {
            if (event instanceof NavigationEnd) {
                this.isMenuOpen = false;
            }
        });
    }

    constructor(public responsive: ResponsiveService) {
        super();
    }

    toggleMenu(): void {
        this.isMenuOpen = !this.isMenuOpen;

        // Add animation classes
        const mobileMenu = document.querySelector('.mobile-menu');
        if (mobileMenu) {
            if (this.isMenuOpen) {
                mobileMenu.classList.add('animate-view', 'slidefadein-down-view', 'visible');
            } else {
                mobileMenu.classList.remove('visible');
            }
        }
    }

    closeMenu(): void {
        this.isMenuOpen = false;
        const mobileMenu = document.querySelector('.mobile-menu');
        if (mobileMenu) {
            mobileMenu.classList.remove('visible');
        }
    }

    navigateToSection(route: string): void {
        this.navigateTo(route);
        this.closeMenu();
    }

    trackByRoute(index: number, item: any): string {
        return item.route;
    }

    private initializeNavbarAnimations(): void {
        // Add staggered animation to navigation items
        setTimeout(() => {
            const navItems = document.querySelectorAll('.nav-item');
            navItems.forEach((item, index) => {
                item.classList.add('animate-load', 'slidefadein-down-load');
                (item as HTMLElement).style.animationDelay = `${(index + 1) * 100}ms`;
            });
        }, 300);
    }

    @HostListener('window:scroll', [])
    onWindowScroll(): void {
        const navbar = document.querySelector('.navbar') as HTMLElement;
        const navbarBrand = document.querySelector('.navbar-brand') as HTMLElement;
        const navbarItems = document.querySelectorAll('.nav-item') as NodeListOf<HTMLElement>;

        if (!navbar) return;

        const scrollY = window.scrollY;
        const maxScroll = 100;
        const scrolled = Math.min(scrollY, maxScroll);
        const scrollPercentage = scrolled / maxScroll;

        // Update scroll state
        this.isScrolled = scrollY > 50;

        // Smooth height transition (from 80px to 60px)
        const startHeight = 80;
        const endHeight = 60;
        const currentHeight = startHeight - (startHeight - endHeight) * scrollPercentage;

        // Background opacity and blur effect
        const bgOpacity = Math.min(0.95, scrollPercentage * 1.2);
        const blurAmount = Math.min(10, scrollPercentage * 10);

        // Apply smooth transitions
        navbar.style.cssText = `
            height: ${currentHeight}px;
            background: rgba(255, 255, 255, ${bgOpacity});
            backdrop-filter: blur(${blurAmount}px);
            border-bottom: 1px solid rgba(0, 0, 0, ${0.1 * scrollPercentage});
            box-shadow: 0 2px ${20 * scrollPercentage}px rgba(0, 0, 0, ${0.1 * scrollPercentage});
            transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        `;

        // Scale down brand logo slightly
        if (navbarBrand) {
            const scale = 1 - (0.1 * scrollPercentage);
            navbarBrand.style.transform = `scale(${scale})`;
            navbarBrand.style.transition = 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
        }

        // Add scroll-based animations to nav items
        navbarItems.forEach((item, index) => {
            if (scrollPercentage > 0.5) {
                item.classList.add('scrolled');
            } else {
                item.classList.remove('scrolled');
            }
        });
    }
}
