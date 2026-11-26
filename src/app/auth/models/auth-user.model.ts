import { UserType } from '../enums';

export interface AuthUser {
    name: string;
    email: string;
    userType: UserType;
}
