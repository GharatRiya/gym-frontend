export interface ToastOptions {
    text?: string;
    title?: string;
    icon?: 'success' | 'error' | 'warning' | 'info' | 'question';
    position?: 'top-end' | 'bottom-end' | 'top-start' | 'bottom-start';
    customClass?: string;
    timer?: number;
    showCloseButton?: boolean;
    didOpen?: (el: HTMLElement) => void;
}
