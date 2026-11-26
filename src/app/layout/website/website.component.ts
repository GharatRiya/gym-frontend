import { Component, HostListener, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule } from '@angular/common';
import { NavbarComponent } from '../navbar/navbar.component';
import { FooterComponent } from '../footer/footer.component';
import { ApplicationComponent } from '../../shared/base';

@Component({
    selector: 'app-website',
    standalone: true,
    imports: [CommonModule, RouterOutlet, MatIconModule, NavbarComponent, FooterComponent],
    templateUrl: './website.component.html',
    styleUrl: './website.component.sass',
})
export class WebsiteComponent extends ApplicationComponent implements OnInit {

    // Back to top button visibility
    showBackToTop = false;

    // Scroll progress
    private scrollProgress = 0;

    override onViewInit(): void {
        this.initializeSmartLayoutFeatures();
        this.setupScrollEffects();
    }

    /**
     * Initialize smart layout features and animations
     */
    private initializeSmartLayoutFeatures(): void {
        // Initialize scroll progress indicator
        this.updateScrollProgress();

        // Add entrance animations to layout elements
        const layoutElement = document.querySelector('.smart-website-layout');
        if (layoutElement) {
            layoutElement.classList.add('animate-load', 'fadein-load');
        }

        // Initialize back to top button functionality
        this.setupBackToTopButton();
    }

    /**
     * Set up scroll-based effects and animations
     */
    private setupScrollEffects(): void {
        // Throttled scroll handler for better performance
        let ticking = false;

        const handleScroll = () => {
            if (!ticking) {
                requestAnimationFrame(() => {
                    this.updateScrollProgress();
                    this.updateBackToTopVisibility();
                    ticking = false;
                });
                ticking = true;
            }
        };

        // Add scroll listener
        window.addEventListener('scroll', handleScroll, { passive: true });
    }

    /**
     * Update scroll progress indicator
     */
    private updateScrollProgress(): void {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
        this.scrollProgress = (scrollTop / scrollHeight) * 100;

        // Update progress indicator
        const progressIndicator = document.querySelector('.scroll-progress-indicator');
        if (progressIndicator) {
            (progressIndicator as HTMLElement).style.transform = `scaleX(${this.scrollProgress / 100})`;
        }
    }

    /**
     * Update back to top button visibility
     */
    private updateBackToTopVisibility(): void {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        this.showBackToTop = scrollTop > 300;
    }

    /**
     * Set up back to top button functionality
     */
    private setupBackToTopButton(): void {
        // Add click handler for back to top button
        setTimeout(() => {
            const backToTopBtn = document.querySelector('.back-to-top-btn');
            if (backToTopBtn) {
                backToTopBtn.addEventListener('click', this.scrollToTop.bind(this));
            }
        }, 100);
    }

    /**
     * Smooth scroll to top of page
     */
    scrollToTop(): void {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }

    /**
     * Handle keyboard navigation for back to top button
     */
    @HostListener('keydown', ['$event'])
    onKeyDown(event: KeyboardEvent): void {
        if (event.key === 'Home' && event.ctrlKey) {
            event.preventDefault();
            this.scrollToTop();
        }
    }

    /**
     * Handle window resize for responsive adjustments
     */
    @HostListener('window:resize', ['$event'])
    onResize(): void {
        // Recalculate scroll progress on resize
        this.updateScrollProgress();
    }

    /**
     * Clean up event listeners on destroy
     */
    ngOnDestroy(): void {
        // Event listeners will be automatically cleaned up
        // when the component is destroyed due to DestroyRef
    }
}
