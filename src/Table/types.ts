/*
 * Copyright (c) 2026 Nordic Semiconductor ASA
 *
 * SPDX-License-Identifier: LicenseRef-Nordic-4-Clause
 */

import { type ReactNode } from 'react';

export type TableDataRow<T> = {
    id: string;
    type: 'data';
    data: T;
};

export type TableCellContext<T> = {
    data: T;
    rowId: string;
    depth: number;
    value: unknown;
};

export type TableColumn<T> = {
    id: string;
    header: ReactNode;
    accessor?: (data: T) => unknown;
    cell?: (context: TableCellContext<T>) => ReactNode;
};

export type TableProps<T> = {
    columns: TableColumn<T>[];
    rows: TableDataRow<T>[];
    showHeader?: boolean;
    emptyContent?: ReactNode;
    ariaLabel?: string;
    className?: string;
};
