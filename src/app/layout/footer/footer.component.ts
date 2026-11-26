import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApplicationComponent } from '../../shared/base';
import { TranslateModule } from '@ngx-translate/core';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { MatTooltipModule } from '@angular/material/tooltip';

@Component({
    selector: 'app-footer',
    standalone: true,
    imports: [CommonModule, TranslateModule, MatIconModule, MatButtonModule, RouterModule, FormsModule, MatTooltipModule],
    templateUrl: './footer.component.html',
    styleUrl: './footer.component.sass',
})
export class FooterComponent extends ApplicationComponent {

    currentYear = new Date().getFullYear();
    newsletterEmail = '';
    isSubscribing = false;

    // Smart Contact Information
    smartContactInfo = [
        {
            icon: 'email',
            label: 'FOOTER.EMAIL',
            value: 'contact@devinvension.com',
            type: 'link',
            href: 'mailto:contact@devinvension.com',
            color: '#4285f4'
        },
        {
            icon: 'phone',
            label: 'FOOTER.PHONE',
            value: '+1 (555) 123-4567',
            type: 'link',
            href: 'tel:+15551234567',
            color: '#34a853'
        },
        {
            icon: 'location_on',
            label: 'FOOTER.ADDRESS',
            value: '123 Business St, Suite 100, City, State 12345',
            type: 'text',
            href: '',
            color: '#ea4335'
        },
        {
            icon: 'schedule',
            label: 'FOOTER.HOURS',
            value: 'Mon-Fri: 9AM-6PM EST',
            type: 'text',
            href: '',
            color: '#fbbc04'
        }
    ];

    // Enhanced Smart Footer Sections
    smartFooterSections = [
        {
            title: 'FOOTER.COMPANY',
            icon: 'business',
            color: '#9c27b0',
            links: [
                { label: 'FOOTER.ABOUT_US', route: '/about', external: false },
                { label: 'FOOTER.CAREERS', route: '/careers', external: false },
                { label: 'FOOTER.TEAM', route: '/team', external: false },
                { label: 'FOOTER.PRESS', route: '/press', external: false },
                { label: 'FOOTER.BLOG', route: '/blog', external: false }
            ]
        },
        {
            title: 'FOOTER.SERVICES',
            icon: 'handyman',
            color: '#2196f3',
            links: [
                { label: 'FOOTER.WEB_DEVELOPMENT', route: '/services/web', external: false },
                { label: 'FOOTER.MOBILE_DEVELOPMENT', route: '/services/mobile', external: false },
                { label: 'FOOTER.CONSULTING', route: '/services/consulting', external: false },
                { label: 'FOOTER.DIGITAL_MARKETING', route: '/services/marketing', external: false },
                { label: 'FOOTER.SUPPORT', route: '/support', external: false }
            ]
        },
        {
            title: 'FOOTER.RESOURCES',
            icon: 'library_books',
            color: '#4caf50',
            links: [
                { label: 'FOOTER.DOCUMENTATION', route: '/docs', external: false },
                { label: 'FOOTER.API_REFERENCE', route: '/api', external: false },
                { label: 'FOOTER.TUTORIALS', route: '/tutorials', external: false },
                { label: 'FOOTER.FAQ', route: '/faq', external: false },
                { label: 'FOOTER.STATUS_PAGE', route: 'https://status.example.com', external: true }
            ]
        },
        {
            title: 'FOOTER.LEGAL',
            icon: 'gavel',
            color: '#ff9800',
            links: [
                { label: 'FOOTER.PRIVACY_POLICY', route: '/privacy', external: false },
                { label: 'FOOTER.TERMS_OF_SERVICE', route: '/terms', external: false },
                { label: 'FOOTER.COOKIE_POLICY', route: '/cookies', external: false },
                { label: 'FOOTER.GDPR_COMPLIANCE', route: '/gdpr', external: false },
                { label: 'FOOTER.ACCESSIBILITY', route: '/accessibility', external: false }
            ]
        }
    ];

    // Enhanced Smart Social Media Links
    smartSocialLinks = [
        {
            name: 'GitHub',
            url: 'https://github.com/company',
            icon: 'fab fa-github',
            color: '#333333'
        },
        {
            name: 'LinkedIn',
            url: 'https://linkedin.com/company',
            icon: 'fab fa-linkedin',
            color: '#0a66c2'
        },
        {
            name: 'Twitter',
            url: 'https://twitter.com/company',
            icon: 'fab fa-twitter',
            color: '#1da1f2'
        },
        {
            name: 'YouTube',
            url: 'https://youtube.com/company',
            icon: 'fab fa-youtube',
            color: '#ff0000'
        },
        {
            name: 'Discord',
            url: 'https://discord.gg/company',
            icon: 'fab fa-discord',
            color: '#5865f2'
        },
        {
            name: 'Medium',
            url: 'https://medium.com/company',
            icon: 'fab fa-medium',
            color: '#12100e'
        }
    ];

    // Newsletter Benefits
    newsletterBenefits = [
        { icon: 'notifications_active', text: 'FOOTER.NEWSLETTER.EXCLUSIVE_UPDATES' },
        { icon: 'trending_up', text: 'FOOTER.NEWSLETTER.INDUSTRY_INSIGHTS' },
        { icon: 'lock', text: 'FOOTER.NEWSLETTER.NO_SPAM_GUARANTEE' }
    ];

    // Legal Links
    legalLinks = [
        { label: 'FOOTER.PRIVACY', route: '/privacy' },
        { label: 'FOOTER.TERMS', route: '/terms' },
        { label: 'FOOTER.COOKIES', route: '/cookies' },
        { label: 'FOOTER.SITEMAP', route: '/sitemap' }
    ];

    // Trust Indicators
    trustIndicators = [
        { icon: 'verified', text: 'FOOTER.TRUST.SSL_SECURED', color: '#4caf50' },
        { icon: 'privacy_tip', text: 'FOOTER.TRUST.GDPR_COMPLIANT', color: '#2196f3' },
        { icon: 'security', text: 'FOOTER.TRUST.SOC2_CERTIFIED', color: '#ff9800' }
    ];

    override onViewInit(): void {
        this.initializeSmartFooterAnimations();
    }

    /**
     * Initialize smart footer animations and effects
     */
    initializeSmartFooterAnimations(): void {
        // Add staggered animation delays to footer sections
        setTimeout(() => {
            const footerSections = document.querySelectorAll('.footer-nav-section');
            footerSections.forEach((section, index) => {
                (section as HTMLElement).style.animationDelay = `${index * 150}ms`;
            });
        }, 100);
    }

    /**
     * Open social media link in new tab
     */
    openSocialLink(url: string): void {
        window.open(url, '_blank', 'noopener,noreferrer');
    }

    /**
     * Track function for ngFor optimization
     */
    trackByRoute(index: number, item: any): string {
        return item.route || item.url || item.name || index.toString();
    }

    /**
     * Subscribe to newsletter with validation
     */
    subscribeNewsletter(): void {
        if (!this.newsletterEmail.trim()) {
            this.alert.showAlert({
                message: this.translateKey('FOOTER.NEWSLETTER.EMAIL_REQUIRED'),
                icon: 'error',
                isToast: true
            });
            return;
        }

        // Enhanced email validation
        const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        if (!emailRegex.test(this.newsletterEmail)) {
            this.alert.showAlert({
                message: this.translateKey('FOOTER.NEWSLETTER.INVALID_EMAIL'),
                icon: 'error',
                isToast: true
            });
            return;
        }

        this.isSubscribing = true;

        // Simulate newsletter subscription API call
        setTimeout(() => {
            this.isSubscribing = false;
            this.alert.showAlert({
                message: this.translateKey('FOOTER.NEWSLETTER.SUCCESS'),
                icon: 'success',
                isToast: true
            });
            this.newsletterEmail = '';

            // Add success animation
            const newsletterForm = document.querySelector('.smart-newsletter-form');
            if (newsletterForm) {
                newsletterForm.classList.add('animate-success');
                setTimeout(() => {
                    newsletterForm.classList.remove('animate-success');
                }, 2000);
            }
        }, 1500);
    }

    /**
     * Handle newsletter form submit
     */
    onNewsletterSubmit(event: Event): void {
        event.preventDefault();
        this.subscribeNewsletter();
    }

    /**
     * Get current year for copyright
     */
    getCurrentYear(): number {
        return this.currentYear;
    }
}
