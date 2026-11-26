import { CellValueEvent, ColumnSchema, MenuActionEvent, RowAction, RowActionEvent } from '../models';
import { TableService } from '../services/table.service';

export interface TableComponentService {
    getCellValues?(cellEvent: CellValueEvent): Record<string, (row: any) => string>;
    rowActions?(rowEvent: RowActionEvent): Record<string, (row: any) => string>;
    menuActions?(menuEvent: MenuActionEvent): Record<string, (row: any) => string>;
}
