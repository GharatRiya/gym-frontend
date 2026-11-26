import { FormArray, FormGroup } from '@angular/forms';
import { environment } from '../../../environments/environment';


export const prepareUrl = (baseUrl: string, relativePath: string) => {
    if (!baseUrl.endsWith('/')) {
        baseUrl += '/';
    }
    if (relativePath.startsWith('/')) {
        relativePath = relativePath.substring(1);
    }
    return baseUrl + relativePath;
}

export const prepareBackendUrl = (relativePath: string) => {
    return prepareUrl(environment.baseUrl, relativePath);
}

export const defaultIsSet = (obj: any, key: string, def: any = '') => {
    if (obj[key]) {
        return obj[key];
    }
    return def;
};

export const getFormValidationErrors = (form: FormGroup | FormArray) => {
    let result: any = {};

    Object.keys(form.controls).forEach((key) => {
        const control = form.get(key);

        if (control instanceof FormGroup || control instanceof FormArray) {
            // Recursively check nested controls
            result[key] = getFormValidationErrors(control);
        } else {
            if (control && control.errors) {
                result[key] = control.errors;
            }
        }
    });

    // Include group-level errors if present
    if (form.errors) {
        result['_form'] = form.errors;
    }

    return result;
};
