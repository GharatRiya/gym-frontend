import { DefaultConfig, DefaultPreference } from '../../shared/models';

export interface ApplicationPreference extends DefaultPreference {}

export interface ApplicationConfig extends DefaultConfig {
    preference?: ApplicationPreference;
}
