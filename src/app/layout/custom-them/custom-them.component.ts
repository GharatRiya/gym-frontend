import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { CommonModule } from '@angular/common';
import { ApplicationConfigService } from '../../core/services';
import { Theme } from '../../shared/services';
import { ApplicationComponent } from '../../shared/base';

@Component({
    selector: 'app-custom-them',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './custom-them.component.html',
    styleUrl: './custom-them.component.sass',
})
export class CustomThemComponent extends ApplicationComponent {
    selected: string = '';

    constructor(
        private configService: ApplicationConfigService,
        public dialogRef: MatDialogRef<CustomThemComponent>,
        @Inject(MAT_DIALOG_DATA) public data: any,
    ) {
        super();
        this.loadTheme();
    }

    async loadTheme() {
        try {
            const theme = await this.configService.getTheme().toPromise(); // or `firstValueFrom(...)`
            if (theme) {
                this.selected = theme;
            }
        } catch (error) {
            console.error('Failed to load theme:', error);
        }
    }

    setTheme(mode: string) {
        this.configService.setTheme(mode as Theme).subscribe({
            next: () => {
                this.selected = mode;
            },
            error: (err) => {
                console.error('Failed to set theme:', err);
            },
        });
    }

    close() {
        this.dialogRef.close();
    }
}
