import { UserType } from "../../auth/enums";
import { NavMenu } from "../models";

export const SIDENAVMENU: NavMenu[] = [
    {
        label: '',
        icon: 'fa-solid fa-tachometer-alt',
        route: '/admin/dashboard',
        tooltip: 'Overview of the platform',
    },
    {
        label: 'Starter Page',
        icon: 'fa-solid fa-list',
        route: '/dashboard/starter-page',
        tooltip: 'Manage Starter Page',
    }
]