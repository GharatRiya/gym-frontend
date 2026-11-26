import { CommonModule } from '@angular/common';
import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { CustomThemComponent } from '../custom-them/custom-them.component';

@Component({
    selector: 'app-notification',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './notification.component.html',
    styleUrl: './notification.component.sass',
})
export class NotificationComponent {
    constructor(public dialogRef: MatDialogRef<CustomThemComponent>, @Inject(MAT_DIALOG_DATA) public data: any) {}
    notifications = [
        {
            avatar: '../../../../assets/images/profile/1.png',
            message: '<strong>Jolyon Wagg</strong> and <strong>1 other</strong> friend have birthdays today.',
            time: 'a minute ago',
        },
        {
            avatar: '../../../../assets/images/profile/2.png',
            message: '<strong>Bianca Castapheore</strong> commented on your photo: “Snowy looks amazing...”',
            time: '20 minutes ago',
            image: '../../../../assets/images/profile/5.png',
        },
        {
            avatar: '../../../../assets/images/profile/3.png',
            message: '<strong>Nestor</strong> sent you a friend request',
            time: '2 hours ago',
            actions: ['Accept', 'Delete'],
        },
        {
            avatar: '../../../../assets/images/profile/4.png',
            message: '<strong>Cuthbert Calculus</strong> started following you',
            time: '3 hours ago',
        },
    ];

    close() {
        this.dialogRef.close();
    }
}
