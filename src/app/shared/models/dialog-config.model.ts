import { Type } from '@angular/core';
export type DialogSize = 'small' | 'medium' | 'large' | 'full';
export type DialogPosition = 'right' | 'left' | 'bottom' | 'top' | 'center' | 'custom';

export interface DialogAction<T> {
    type: string;
    data?: T;
}

export interface ApplicationDialogConfig {
    title?: string;
    component: Type<any>;
    componentData?: Record<string, any>;
    size?: DialogSize;
    position?: DialogPosition;
    showFooter?: boolean;
    background?: string;
    disableClose?: boolean;
    anchorEvent?: MouseEvent;
    backdropClass?:
    | 'blurred-backdrop'
    | 'dark-backdrop'
    | 'light-backdrop'
    | 'transparent-backdrop'
    | 'colored-backdrop';
    mode?: 'side' | 'dialog';
}
