import { Injectable } from '@angular/core';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { DialogWrapperComponent } from '../components/dialog-wrapper/dialog-wrapper.component';
import { ApplicationDialogConfig, DialogPosition, DialogSize } from '../models';
import { Overlay } from '@angular/cdk/overlay';

@Injectable({
    providedIn: 'root',
})
export class DialogService {
    constructor(private dialog: MatDialog, private overlay: Overlay) { }

    private sizePresets: Record<DialogSize, { width: string; height: string }> = {
        small: { width: '350px', height: 'auto' },
        medium: { width: '500px', height: 'auto' },
        large: { width: '50%', height: 'auto' },
        full: { width: '100vw', height: '100vh' },
    };

    private positionPresets: Record<DialogPosition, any> = {
        right: { right: '0', top: '0' },
        left: { left: '0', top: '0' },
        bottom: { bottom: '0', left: '0' },
        top: { top: '0', left: '0' },
        center: {},
        custom: {},
    };

    open(config: ApplicationDialogConfig): MatDialogRef<DialogWrapperComponent, any> {
        const defaultSize = { width: '400px', height: 'auto' };
        const size = config.size ? this.sizePresets[config.size] : defaultSize;

        let width = size.width;
        let height = size.height;
        let position = {};

        if (config.mode === 'side') {
            if (config.position === 'left' || config.position === 'right') {
                width = size.width;
                height = '100vh'; // full height
                position = this.positionPresets[config.position];
            } else if (config.position === 'top' || config.position === 'bottom') {
                width = '100vw'; // full width
                height = size.height;
                position = this.positionPresets[config.position];
            }
        } else {
            // Default dialog behavior
            position = config.position && config.position !== 'custom' ? this.positionPresets[config.position] : {};
        }

        const panelClass = [
            config.mode === 'side' ? 'side-dialog-panel' : 'default-dialog-panel',
            config.mode === 'side' ? `animate-${config.position}` : 'animate-center',
        ];

        return this.dialog.open(DialogWrapperComponent, {
            width,
            height,
            position,
            disableClose: config.disableClose ?? false,
            panelClass,
            backdropClass: config.backdropClass ?? 'blurred-backdrop',
            data: config,
            scrollStrategy: this.overlay.scrollStrategies.noop()
        });
    }
}
