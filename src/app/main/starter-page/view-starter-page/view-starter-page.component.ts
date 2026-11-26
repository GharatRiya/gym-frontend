import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { StarterPage } from '../models';
import { PageWrapperComponent } from '../../../shared/components/page-wrapper';
import { ApplicationPage } from '../../../shared/base';

@Component({
    selector: 'app-view-starter-page',
    standalone: true,
    imports: [CommonModule, PageWrapperComponent],
    templateUrl: './view-starter-page.component.html',
    styleUrl: './view-starter-page.component.sass',
})
export class ViewStarterPageComponent extends ApplicationPage {
    starterPageForm: FormGroup = new FormGroup({});
    fetchData(id: string) {
        if (this.starterPageForm.valid) {
            this.request<StarterPage>(this.http.get<StarterPage>(`starter-pages/${id}`), {
                showToast: true,
                onSuccess: (data: StarterPage | undefined) => {
                    if (data) {
                        setTimeout(() => {
                            this.starterPageForm.disable();
                            this.starterPageForm.patchValue(data);
                        }, 100);
                    }
                },
            });
        }
    }

    onSubmit() {
        if (this.starterPageForm.valid) {
            this.request<StarterPage>(this.http.post<Object, StarterPage>(`starter-pages`, this.starterPageForm.value), {
                formGroup: this.starterPageForm,
                redirectPath: '/dashboard/starter-page',
                showToast: true,
            });
        }
    }

    onEdit() {
        this.starterPageForm.enable();
    }
}
