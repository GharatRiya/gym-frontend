import { Component, Inject, OnInit, ViewChild, ViewContainerRef } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { CommonModule } from '@angular/common';
import { AlertService } from '../../services';
import { StateAwareComponent } from '../../models/state-aware.model';
import { ApplicationDialogConfig, DialogAction } from '../../models';

@Component({
    selector: 'app-base-dialog',
    standalone: true,
    template: `<div
        class="dialog-wrapper"
        [ngClass]="[data.mode === 'side' ? 'side-mode' : 'dialog-mode', data.mode === 'side' ? data.position : '']"
    >
        <div class="dialog-header flex-between p-lg top-head">
            <h5 class="dialog-title">{{ data.title }}</h5>
            <button
                class="bg-danger square-btn transparent-btn"
                style="padding: 0.3rem 0.5rem; background-color: #f1f3f4;"
                (click)="close()"
            >
                ✕
            </button>
        </div>

        <div class="dialog-content">
            <ng-container #dynamicContent></ng-container>
        </div>
    </div> `,
    styleUrls: ['./dialog-wrapper.component.sass'],
    imports: [CommonModule],
})
export class DialogWrapperComponent implements OnInit {
    @ViewChild('dynamicContent', { read: ViewContainerRef, static: true })
    dynamicContent!: ViewContainerRef;
    private childInstance!: StateAwareComponent;

    constructor(
        private dialogRef: MatDialogRef<DialogWrapperComponent>,
        private alert: AlertService,
        @Inject(MAT_DIALOG_DATA) public data: ApplicationDialogConfig,
    ) { }

    ngOnInit() {
        if (this.data.component) {
            const componentRef = this.dynamicContent.createComponent(this.data.component);

            if (this.data.componentData) {
                try {
                    for (const [key, value] of Object.entries(this.data.componentData)) {
                        componentRef.setInput(key, value);
                    }
                } catch (error) { }
            }
            this.childInstance = componentRef.instance as StateAwareComponent;

            const instance = componentRef.instance as any;
            if (instance.dialogAction && instance.dialogAction.subscribe) {
                instance.dialogAction.subscribe((event: DialogAction<unknown>) => {
                    this.dialogRef.close(event);
                });
            }
        }
    }

    close() {
        if (this.childInstance?.hasUnsavedChanges?.()) {
            this.alert.confirmPopup({
                title: 'Unsaved Changes',
                message: 'You have unsaved changes. Do you really want to close?',
                confirmText: 'Yes, Close',
                cancelText: 'Stay',
                onConfirm: async () => {
                    this.dialogRef.close({ action: 'cancel' });
                },
            });
        } else {
            this.dialogRef.close({ action: 'cancel' });
        }
    }
}
