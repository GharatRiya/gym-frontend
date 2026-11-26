import { HttpErrorResponse } from '@angular/common/http';
import { ErrorHandler, Injectable, Injector } from '@angular/core';
import { ErrorService, AlertService } from '../services';
import { LogService } from '../../log/services';

@Injectable({
    providedIn: 'root',
})
export class DefaultErrorHandler implements ErrorHandler {
    constructor(private injector: Injector) {}

    handleError(error: Error | HttpErrorResponse) {
        const errorService = this.injector.get(ErrorService);
        const logger = this.injector.get(LogService);
        const alert = this.injector.get(AlertService);

        let message;
        let stackTrace;
        if (error instanceof HttpErrorResponse) {
            message = errorService.getServerMessage(error);
            stackTrace = errorService.getServerStack(error);
        } else {
            message = errorService.getClientMessage(error);
            stackTrace = errorService.getClientStack(error);
        }
        console.log(error);

        alert.errorToast(errorService.getClientMessageNotify(error));
        logger.error(message, stackTrace);
    }
}
