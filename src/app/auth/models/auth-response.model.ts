import { ApplicationConfig } from '../../core/models';
import { AuthUser } from './auth-user.model';

export interface AuthResponse {
    accessToken: string;
    refreshToken: string;
    accessExpiresAt: number;
    refreshExpiresAt: number;
    user?: AuthUser;
    config?: ApplicationConfig;
}
