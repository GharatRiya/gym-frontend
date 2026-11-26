import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { TranslateModule } from '@ngx-translate/core';
import { ApplicationPage } from '../../shared/base';
import { PageWrapperComponent } from '../../shared/components/page-wrapper';

interface Service {
    id: number;
    title: string;
    description: string;
    icon: string;
    features: string[];
}

interface Testimonial {
    id: number;
    name: string;
    position: string;
    company: string;
    content: string;
    rating: number;
    avatar?: string;
}

interface HeroSection {
    title: string;
    subtitle: string;
    description: string;
    primaryAction: string;
    secondaryAction: string;
    backgroundImage?: string;
}

@Component({
    selector: 'app-home',
    standalone: true,
    imports: [
        CommonModule,
        MatIconModule,
        MatButtonModule,
        MatCardModule,
        TranslateModule
    ],
    templateUrl: './home.component.html',
    styleUrl: './home.component.sass',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomeComponent extends ApplicationPage implements OnInit {

    heroSection: HeroSection = {
        title: 'Welcome to Our Amazing Platform',
        subtitle: 'Build Something Incredible Today',
        description: 'Transform your ideas into reality with our cutting-edge solutions and expert guidance.',
        primaryAction: 'Get Started Now',
        secondaryAction: 'Learn More',
        backgroundImage: 'assets/images/home/hero-bg.jpg'
    };
    heroStats = [

        { value: '500+', label: 'Projects Completed', icon: 'folder_special' },
        { value: '200+', label: 'Happy Clients', icon: 'groups' },
        { value: '5+', label: 'Years Experience', icon: 'schedule' },
        { value: '99%', label: 'Client Satisfaction', icon: 'thumb_up' }
    ]

    services: Service[] = [
        {
            id: 1,
            title: 'Web Development',
            description: 'Create stunning, responsive websites with modern technologies and best practices.',
            icon: 'code',
            features: [
                'Modern JavaScript Frameworks',
                'Responsive Design',
                'Performance Optimization'
            ]
        },
        {
            id: 2,
            title: 'Mobile Applications',
            description: 'Build powerful mobile apps for iOS and Android with native performance.',
            icon: 'phone_android',
            features: [
                'Cross-Platform Development',
                'Native Performance',
                'App Store Optimization'
            ]
        },
        {
            id: 3,
            title: 'Cloud Solutions',
            description: 'Scalable cloud infrastructure and services for modern applications.',
            icon: 'cloud',
            features: [
                'AWS & Azure Integration',
                'Microservices Architecture',
                'Auto-scaling Solutions'
            ]
        },
        {
            id: 4,
            title: 'Business Consulting',
            description: 'Strategic guidance to transform your business with technology.',
            icon: 'business_center',
            features: [
                'Digital Transformation',
                'Process Optimization',
                'Technology Strategy'
            ]
        },
        {
            id: 5,
            title: 'UI/UX Design',
            description: 'Beautiful, user-centered designs that convert visitors into customers.',
            icon: 'palette',
            features: [
                'User Research',
                'Prototyping',
                'Design Systems'
            ]
        },
        {
            id: 6,
            title: 'Data Analytics',
            description: 'Turn your data into actionable insights with advanced analytics.',
            icon: 'analytics',
            features: [
                'Business Intelligence',
                'Predictive Analytics',
                'Data Visualization'
            ]
        }
    ];

    testimonials: Testimonial[] = [
        {
            id: 1,
            name: 'Sarah Johnson',
            position: 'CEO',
            company: 'TechStart Inc.',
            content: 'Outstanding service and exceptional results. They transformed our entire digital presence.',
            rating: 5,
            avatar: 'assets/images/home/testimonial-1.jpg'
        },
        {
            id: 2,
            name: 'Michael Chen',
            position: 'Product Manager',
            company: 'Innovation Labs',
            content: 'Professional, reliable, and incredibly skilled. Highly recommend their services.',
            rating: 5,
            avatar: 'assets/images/home/testimonial-2.jpg'
        },
        {
            id: 3,
            name: 'Emily Rodriguez',
            position: 'Marketing Director',
            company: 'Growth Solutions',
            content: 'Amazing team that delivered beyond our expectations. Great communication throughout.',
            rating: 4,
            avatar: 'assets/images/home/testimonial-3.jpg'
        }
    ];

    stats = [
        {
            value: '500+',
            label: 'Projects Completed',
            icon: 'folder_special'
        },
        {
            value: '200+',
            label: 'Happy Clients',
            icon: 'groups'
        },
        {
            value: '5+',
            label: 'Years Experience',
            icon: 'schedule'
        },
        {
            value: '99%',
            label: 'Client Satisfaction',
            icon: 'thumb_up'
        }
    ];

    override onViewInit(): void {
        this.initializeHomeAnimations();
    }

    private initializeHomeAnimations(): void {
        // Force trigger animations immediately for testing
        setTimeout(() => {
            // Force show all elements with animate-load class
            const loadElements = document.querySelectorAll('.animate-load');
            loadElements.forEach((element, index) => {
                (element as HTMLElement).style.opacity = '1';
                (element as HTMLElement).style.visibility = 'visible';
                element.classList.add('visible');
            });

            // Force show all elements with animate-view class
            const viewElements = document.querySelectorAll('.animate-view');
            viewElements.forEach((element, index) => {
                setTimeout(() => {
                    (element as HTMLElement).style.opacity = '1';
                    (element as HTMLElement).style.visibility = 'visible';
                    element.classList.add('visible');
                }, index * 100);
            });

            // Manually trigger hero animations
            const heroElements = document.querySelectorAll('.hero-element');
            heroElements.forEach((element, index) => {
                setTimeout(() => {
                    (element as HTMLElement).style.opacity = '1';
                    (element as HTMLElement).style.transform = 'translateY(0)';
                    (element as HTMLElement).style.transition = 'all 0.6s ease-out';
                }, index * 200);
            });
        }, 100);
    }

    onGetStarted(): void {
        this.navigateTo('/registration');
    }

    onLearnMore(): void {
        this.navigateTo('/about');
    }

    onContactUs(): void {
        this.navigateTo('/contact');
    }

    onServiceLearnMore(service: Service): void {
        this.navigateTo(`/services/${service.id}`);
    }

    trackByServiceId(index: number, service: Service): number {
        return service.id;
    }

    trackByTestimonialId(index: number, testimonial: Testimonial): number {
        return testimonial.id;
    }

    trackByStatId(index: number, stat: any): string {
        return stat.label;
    }

    getStarArray(rating: number): number[] {
        return Array(5).fill(0).map((_, index) => index < rating ? 1 : 0);
    }
}
