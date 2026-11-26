import { UserType } from '../../auth/enums';

export type MenuType = 'sidebar' | 'topbar' | 'footer' | 'settings' | 'profile' | 'custom';

export interface NavMenu {
    id?: number;
    label: string;
    route: string;
    icon: string;
    tooltip: string;
    badgeKey?: string;
    badge?: string;
    parentId?: number;
    badgeColor?: string;
    hidden?: boolean;
    disabled?: boolean;
    openInNewTab?: boolean;
    customClass?: string;
    menuType?: MenuType;
    divider?: boolean;
    children?: NavMenu[];
    userTypes?: UserType[];
}
