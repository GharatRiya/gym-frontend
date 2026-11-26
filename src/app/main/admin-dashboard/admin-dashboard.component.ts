import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatChipsModule } from '@angular/material/chips';
import { MatTableModule } from '@angular/material/table';
import { MatListModule } from '@angular/material/list';
import { TranslateModule } from '@ngx-translate/core';
import { ApplicationPage } from '../../shared/base';
import { PageWrapperComponent } from '../../shared/components/page-wrapper';

interface DashboardCard {
    id: string;
    title: string;
    value: string | number;
    change: number;
    changeType: 'increase' | 'decrease' | 'neutral';
    icon: string;
    color: string;
    description?: string;
    progress?: number;
}

interface ChartData {
    label: string;
    value: number;
    color?: string;
}

interface RecentActivity {
    id: number;
    type: 'user' | 'order' | 'system' | 'payment';
    title: string;
    description: string;
    timestamp: Date;
    icon: string;
    status?: 'success' | 'warning' | 'error' | 'info';
}

interface QuickAction {
    id: string;
    title: string;
    description: string;
    icon: string;
    route: string;
    color: string;
}

@Component({
    selector: 'app-admin-dashboard',
    standalone: true,
    imports: [
        CommonModule,
        MatButtonModule,
        MatCardModule,
        MatIconModule,
        MatProgressBarModule,
        MatChipsModule,
        MatTableModule,
        MatListModule,
        TranslateModule,
    ],
    templateUrl: './admin-dashboard.component.html',
    styleUrl: './admin-dashboard.component.sass',
})
export class AdminDashboardComponent extends ApplicationPage {

    username = 'Jerome Bell';
    currentDate = new Date();

    isRefreshing = false;
    // Dashboard Cards Data
    dashboardCards: DashboardCard[] = [
        {
            id: 'total-users',
            title: 'DASHBOARD.CARDS.TOTAL_USERS',
            value: '12,486',
            change: 12.5,
            changeType: 'increase',
            icon: 'groups',
            color: 'primary',
            description: 'DASHBOARD.CARDS.TOTAL_USERS_DESC',
            progress: 75
        },
        {
            id: 'total-revenue',
            title: 'DASHBOARD.CARDS.TOTAL_REVENUE',
            value: '$84,320',
            change: 8.2,
            changeType: 'increase',
            icon: 'monetization_on',
            color: 'accent',
            description: 'DASHBOARD.CARDS.TOTAL_REVENUE_DESC'
        },
        {
            id: 'active-projects',
            title: 'DASHBOARD.CARDS.ACTIVE_PROJECTS',
            value: 24,
            change: -2.1,
            changeType: 'decrease',
            icon: 'work',
            color: 'warn',
            description: 'DASHBOARD.CARDS.ACTIVE_PROJECTS_DESC'
        },
        {
            id: 'completion-rate',
            title: 'DASHBOARD.CARDS.COMPLETION_RATE',
            value: '94.7%',
            change: 3.1,
            changeType: 'increase',
            icon: 'trending_up',
            color: 'primary',
            description: 'DASHBOARD.CARDS.COMPLETION_RATE_DESC'
        }
    ];

    // Chart Data for Analytics
    monthlyRevenueData: ChartData[] = [
        { label: 'Jan', value: 65000 },
        { label: 'Feb', value: 75000 },
        { label: 'Mar', value: 82000 },
        { label: 'Apr', value: 78000 },
        { label: 'May', value: 84320 },
        { label: 'Jun', value: 91000 }
    ];

    userGrowthData: ChartData[] = [
        { label: 'New Users', value: 1250, color: 'primary' },
        { label: 'Returning Users', value: 3240, color: 'accent' },
        { label: 'Premium Users', value: 890, color: 'warn' }
    ];

    // Recent Activities
    recentActivities: RecentActivity[] = [
        {
            id: 1,
            type: 'user',
            title: 'DASHBOARD.ACTIVITIES.NEW_USER_REGISTRATION',
            description: 'DASHBOARD.ACTIVITIES.NEW_USER_REGISTRATION_DESC',
            timestamp: new Date(Date.now() - 5 * 60000), // 5 minutes ago
            icon: 'person_add',
            status: 'success'
        },
        {
            id: 2,
            type: 'order',
            title: 'DASHBOARD.ACTIVITIES.NEW_ORDER',
            description: 'DASHBOARD.ACTIVITIES.NEW_ORDER_DESC',
            timestamp: new Date(Date.now() - 15 * 60000), // 15 minutes ago
            icon: 'shopping_cart',
            status: 'info'
        },
        {
            id: 3,
            type: 'payment',
            title: 'DASHBOARD.ACTIVITIES.PAYMENT_RECEIVED',
            description: 'DASHBOARD.ACTIVITIES.PAYMENT_RECEIVED_DESC',
            timestamp: new Date(Date.now() - 30 * 60000), // 30 minutes ago
            icon: 'payment',
            status: 'success'
        },
        {
            id: 4,
            type: 'system',
            title: 'DASHBOARD.ACTIVITIES.SYSTEM_UPDATE',
            description: 'DASHBOARD.ACTIVITIES.SYSTEM_UPDATE_DESC',
            timestamp: new Date(Date.now() - 60 * 60000), // 1 hour ago
            icon: 'system_update',
            status: 'warning'
        }
    ];

    // Quick Actions
    quickActions: QuickAction[] = [
        {
            id: 'add-user',
            title: 'DASHBOARD.QUICK_ACTIONS.ADD_USER',
            description: 'DASHBOARD.QUICK_ACTIONS.ADD_USER_DESC',
            icon: 'person_add',
            route: '/users/add',
            color: 'primary'
        },
        {
            id: 'create-project',
            title: 'DASHBOARD.QUICK_ACTIONS.CREATE_PROJECT',
            description: 'DASHBOARD.QUICK_ACTIONS.CREATE_PROJECT_DESC',
            icon: 'add_box',
            route: '/projects/create',
            color: 'accent'
        },
        {
            id: 'generate-report',
            title: 'DASHBOARD.QUICK_ACTIONS.GENERATE_REPORT',
            description: 'DASHBOARD.QUICK_ACTIONS.GENERATE_REPORT_DESC',
            icon: 'assessment',
            route: '/reports/generate',
            color: 'warn'
        },
        {
            id: 'system-settings',
            title: 'DASHBOARD.QUICK_ACTIONS.SYSTEM_SETTINGS',
            description: 'DASHBOARD.QUICK_ACTIONS.SYSTEM_SETTINGS_DESC',
            icon: 'settings',
            route: '/settings',
            color: 'primary'
        }
    ];

    override onViewInit(): void {
        this.setPageState('loading');
        this.loadDashboardData();
    }

    private loadDashboardData(): void {
        // Simulate API call to load dashboard data
        setTimeout(() => {
            this.setPageState('loaded');
            this.initializeDashboardAnimations();
        }, 1000);
    }

    private initializeDashboardAnimations(): void {
        setTimeout(() => {
            // Animate dashboard cards
            const cards = document.querySelectorAll('.dashboard-card');
            cards.forEach((card, index) => {
                card.classList.add('animate-view', 'scalefadein-view');
                (card as HTMLElement).style.animationDelay = `${index * 100}ms`;
            });

            // Animate quick actions
            const actions = document.querySelectorAll('.quick-action');
            actions.forEach((action, index) => {
                action.classList.add('animate-view', 'slidefadein-up-view');
                (action as HTMLElement).style.animationDelay = `${index * 75}ms`;
            });

            // Animate activity items
            const activities = document.querySelectorAll('.activity-item');
            activities.forEach((activity, index) => {
                activity.classList.add('animate-view', 'slidefadein-left-view');
                (activity as HTMLElement).style.animationDelay = `${index * 50}ms`;
            });
        }, 200);
    }

    navigateToSection(section: string): void {
        this.navigateTo(`/dashboard/${section}`);
    }

    onQuickAction(action: QuickAction): void {
        this.navigateTo(action.route);
    }

    onViewAllActivities(): void {
        this.navigateTo('/dashboard/activities');
    }

    onRefreshData(): void {
        this.setPageState('loading');
        this.loadDashboardData();
    }

    getChangeIcon(changeType: string): string {
        switch (changeType) {
            case 'increase': return 'trending_up';
            case 'decrease': return 'trending_down';
            default: return 'trending_flat';
        }
    }

    getStatusColor(status: string): string {
        switch (status) {
            case 'success': return 'primary';
            case 'warning': return 'accent';
            case 'error': return 'warn';
            default: return '';
        }
    }

    formatTimestamp(timestamp: Date): string {
        const now = new Date();
        const diff = now.getTime() - timestamp.getTime();
        const minutes = Math.floor(diff / 60000);

        if (minutes < 1) return 'Just now';
        if (minutes < 60) return `${minutes}m ago`;

        const hours = Math.floor(minutes / 60);
        if (hours < 24) return `${hours}h ago`;

        const days = Math.floor(hours / 24);
        return `${days}d ago`;
    }

    trackByCardId(index: number, card: DashboardCard): string {
        return card.id;
    }

    trackByActionId(index: number, action: QuickAction): string {
        return action.id;
    }

    trackByActivityId(index: number, activity: RecentActivity): number {
        return activity.id;
    }
    onExportData(): void {
        // Placeholder for export functionality
        console.log('Exporting dashboard data...');
    }
}
