import { ApplicationModel } from "../../../shared/models";

export interface StarterPage extends ApplicationModel {
    name: string;
    domain: string;
    industry: string;
    userRole: string;
    size: string;
    isActive: boolean;
    adminName?: string;
    email?: string;
    adminPassword?: string;
    toggleSelection?: 'active' | 'inactive';
    [key: string]: any;
}
