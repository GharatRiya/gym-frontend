import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormGroup } from '@angular/forms';
import { PageWrapperComponent } from '../../../shared/components/page-wrapper';
import { ApplicationPage } from '../../../shared/base';
import { StarterPage } from '../models';
import { Endpoints } from '../../../core/enums';

@Component({
    selector: 'app-add-starter-page',
    standalone: true,
    imports: [CommonModule, PageWrapperComponent],
    templateUrl: './add-starter-page.component.html',
    styleUrl: './add-starter-page.component.sass',
})
export class AddStarterPageComponent extends ApplicationPage {
    starterPageForm: FormGroup = new FormGroup({});


    onSubmit() {
        if (this.starterPageForm.valid) {
            this.request<StarterPage>(this.http.post<Object, StarterPage>(Endpoints.STARTER_PAGE, this.starterPageForm.value), {
                formGroup: this.starterPageForm,
                redirectPath: '/dashboard/starter-page',
                showToast: true,
            });
        }
    }
}
