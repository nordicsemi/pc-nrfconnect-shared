/*
 * Copyright (c) 2026 Nordic Semiconductor ASA
 *
 * SPDX-License-Identifier: LicenseRef-Nordic-4-Clause
 */

import React, { useMemo } from 'react';
import {
    type ColumnDef,
    flexRender,
    tableFeatures,
    useTable,
} from '@tanstack/react-table';

import type { TableDataRow, TableProps } from './types';

const features = tableFeatures({});

const Table = <T,>({
    columns,
    rows,
    showHeader = true,
    emptyContent = 'No data',
    ariaLabel,
    className,
}: TableProps<T>) => {
    const columnDefs = useMemo(
        (): ColumnDef<typeof features, TableDataRow<T>>[] =>
            columns.map(
                (column): ColumnDef<typeof features, TableDataRow<T>> => ({
                    id: column.id,
                    header: () => column.header,
                    ...(column.accessor
                        ? {
                              accessorFn: (row: TableDataRow<T>) =>
                                  column.accessor?.(row.data),
                          }
                        : {}),
                    cell: ({ row, getValue }) => {
                        const value = getValue();

                        return column.cell
                            ? column.cell({
                                  data: row.original.data,
                                  rowId: row.id,
                                  depth: row.depth,
                                  value,
                              })
                            : String(value ?? '');
                    },
                }),
            ),
        [columns],
    );

    const table = useTable({
        features,
        data: rows,
        columns: columnDefs,
        getRowId: row => row.id,
    });

    const visibleRows = table.getRowModel().rows;

    return (
        <table aria-label={ariaLabel} className={className}>
            {showHeader && (
                <thead>
                    {table.getHeaderGroups().map(headerGroup => (
                        <tr key={headerGroup.id}>
                            {headerGroup.headers.map(header => (
                                <th key={header.id} scope="col">
                                    {!header.isPlaceholder &&
                                        flexRender(
                                            header.column.columnDef.header,
                                            header.getContext(),
                                        )}
                                </th>
                            ))}
                        </tr>
                    ))}
                </thead>
            )}
            <tbody>
                {visibleRows.length > 0 ? (
                    visibleRows.map(row => (
                        <tr key={row.id}>
                            {row.getAllCells().map(cell => (
                                <td key={cell.id}>
                                    {flexRender(
                                        cell.column.columnDef.cell,
                                        cell.getContext(),
                                    )}
                                </td>
                            ))}
                        </tr>
                    ))
                ) : (
                    <tr>
                        <td colSpan={Math.max(1, columnDefs.length)}>
                            {emptyContent}
                        </td>
                    </tr>
                )}
            </tbody>
        </table>
    );
};

export default Table;
