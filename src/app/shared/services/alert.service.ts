// alert.service.ts
import { Injectable } from '@angular/core';
import Swal, { SweetAlertResult } from 'sweetalert2';
import { ToastOptions } from '../components/toaster';
import { ToasterService } from './toaster.service';
import { AlertOptions } from '../models';

@Injectable({ providedIn: 'root' })
export class AlertService {
    constructor(private toaster: ToasterService) {}

    async showAlert(options: AlertOptions): Promise<SweetAlertResult | void> {
        const {
            message,
            title = '',
            icon = 'info',
            footer,
            isToast = false,
            timer,
            position = 'center',
            confirmText = 'OK',
            cancelText = 'Cancel',
            showCancelButton = false,
            allowOutsideClick = true,
            customClass,
            didOpen,
            onConfirm,
            onCancel,
        } = options;

        if (isToast) {
            const toastOptions: ToastOptions = {
                text: message,
                title,
                icon,
                timer,
                position: position as ToastOptions['position'],
                customClass: customClass?.popup,
                didOpen,
                showCloseButton: true,
            };
            this.toaster.show(toastOptions);
            return;
        }

        const result = await Swal.fire({
            title,
            text: message,
            icon,
            footer,
            timer,
            toast: false,
            position,
            showConfirmButton: !isToast,
            confirmButtonText: confirmText,
            showCancelButton,
            cancelButtonText: cancelText,
            allowOutsideClick,
            customClass: customClass ?? { popup: 'theme_bg' },
            didOpen,
        });

        if (result.isConfirmed && onConfirm) await onConfirm();
        if (result.dismiss === Swal.DismissReason.cancel && onCancel) await onCancel();

        return result;
    }

    // === Shortcut Methods ===

    successToast(message: string, title = 'Success') {
        this.toaster.show({
            title,
            text: message,
            icon: 'success',
            timer: 4000,
            position: 'bottom-end',
        });
    }

    errorToast(message: string, title = 'Error') {
        this.toaster.show({
            title,
            text: message,
            icon: 'error',
            timer: 4000,
            position: 'bottom-end',
        });
    }

    successPopup(message: string, title = 'Success') {
        return this.showAlert({ message, title, icon: 'success' });
    }

    errorPopup(message: string, detail = '', title = 'Error') {
        return this.showAlert({
            message,
            title,
            icon: 'error',
            footer: detail,
            customClass: { popup: 'theme_bg error-popup' },
        });
    }

    confirmPopup(options: Omit<AlertOptions, 'icon'>) {
        return this.showAlert({
            ...options,
            icon: 'warning',
            showCancelButton: true,
            customClass: {
                popup: 'theme_bg confirm-popup',
            },
        });
    }

    infoPopup(message: string, title = 'Info') {
        return this.showAlert({ message, title, icon: 'info' });
    }
}
