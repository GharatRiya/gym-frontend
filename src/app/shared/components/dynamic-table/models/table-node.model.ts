import { FilterRequest, SortOption } from '../../../models';

export interface TableRequest {
    page: number;
    size?: number;
    sort?: SortOption;
    filter?: FilterRequest;
    index: number;
    row: any;
}

export interface ColumnSchema {
    internalName: string;
    label: string;
    fieldType?: 'text' | 'number' | 'date' | 'boolean' | 'dropdown' | string;
    sortable?: boolean;
    width?: string | null;
    align?: 'left' | 'center' | 'right';
    visible?: boolean;
    valueGetterKey?: string | null;
    templateRefKey?: string | null;
    inlineEditing?: boolean;
    displayOrder?: number;
    description?: string | null;
    defaultValue?: string | null;
    readonly?: boolean | null;
    hidden?: boolean | null;
    permission?: string | null;
}

export interface FilterSchema {
    internalName: string;
    label: string;
    type: 'text' | 'select' | 'date' | 'number' | 'boolean';
    options?: any[];
    defaultValue?: any;
}

export interface TableSortSchema {
    columnName: string;
    direction: 'asc' | 'desc';
}

export interface PaginationSchema {
    pageSizeOptions: number[];
    pageSize: number;
    total: number;
}

export interface RowAction {
    type: 'button' | 'icon' | 'toggle';
    key?: string;
    label?: string;
    icon?: string;
    action: string;
    confirm?: boolean;
    condition?: string | null;
    cssClass?: string | null;
    tooltip?: string | null;
    disabled?: string | boolean;
    color?: 'primary' | 'accent' | 'warn' | string | null;
    dividerBefore?: boolean;
    permission?: string | null;
    visible?: (row: any) => boolean;
}

export interface MenuItem {
    label: string;
    action: string;
    icon?: string;
    condition?: string | null;
    position?: '' | 'menu' | 'setting' | 'export';
    cssClass?: string | null;
    disabled?: string | boolean;
    tooltip?: string | null;
    dividerBefore?: boolean;
    permission?: string;
}

export interface TableSchema {
    id?: string;
    module?: string;
    internalName?: string;
    columns: ColumnSchema[];
    filters?: FilterSchema[];
    sort?: TableSortSchema;
    pagination?: PaginationSchema;
    actions?: RowAction[];
    rowMenus?: RowAction[];
    menus?: MenuItem[];
    serverSide?: boolean;
    showCheckbox?: boolean;
    showSrNo?: boolean;
    expandableRows?: boolean;
    stickyHeader?: boolean;
    dense?: boolean;
    title?: string;
    exportFilename?: string;
    showToolbar?: boolean;
    loading?: boolean;
    noDataMessage?: string;
}
