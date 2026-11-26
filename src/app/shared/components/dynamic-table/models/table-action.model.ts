import { ApplicationModel } from '../../../models';
import { TableActionService } from '../interfaces';
import { ColumnSchema } from './table-node.model';

export interface CellValueEvent {
    rowIndex: number;
    column: ColumnSchema;
    row: any;
    service: TableActionService;
}

export interface RowActionEvent {
    rowIndex: number;
    action: string;
    row: ApplicationModel;
    service: TableActionService;
    extra: any;
}

export interface MenuActionEvent {
    action: string;
    row: any;
    service: TableActionService;
}
