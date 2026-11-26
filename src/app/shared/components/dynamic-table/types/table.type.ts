import { TemplateRef } from '@angular/core';

export type TemplateRefsMap = Record<string, TemplateRef<any>>;
export type ValueGetters = Record<string, (row: any) => string>;
