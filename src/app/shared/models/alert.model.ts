// alert.model.ts

import { SweetAlertIcon } from 'sweetalert2';

export type AlertPosition =
    | 'top'
    | 'top-start'
    | 'top-end'
    | 'center'
    | 'center-start'
    | 'center-end'
    | 'bottom'
    | 'bottom-start'
    | 'bottom-end';

export interface AlertOptions {
    title?: string;
    message: string;
    icon?: SweetAlertIcon;
    footer?: string;
    isToast?: boolean;
    timer?: number;
    position?: AlertPosition;
    showCancelButton?: boolean;
    confirmText?: string;
    cancelText?: string;
    allowOutsideClick?: boolean;
    customClass?: { popup?: string };
    didOpen?: (el: HTMLElement) => void;
    onConfirm?: () => void | Promise<void>;
    onCancel?: () => void | Promise<void>;
}
