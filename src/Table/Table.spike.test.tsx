/*
 * Copyright (c) 2026 Nordic Semiconductor ASA
 *
 * SPDX-License-Identifier: LicenseRef-Nordic-4-Clause
 */

import React from 'react';
import {
    createSortedRowModel,
    rowSortingFeature,
    sortFns,
    tableFeatures,
    useTable,
} from '@tanstack/react-table';
import { fireEvent, render, screen } from '@testing-library/react';

const features = tableFeatures({
    rowSortingFeature,
    sortedRowModel: createSortedRowModel(),
    sortFns,
});

const data = [{ name: 'Charlie' }, { name: 'Alice' }, { name: 'Bob' }];

const columns = [
    {
        accessorKey: 'name',
        header: 'Name',
    },
];

const TestTable = () => {
    const table = useTable({
        features,
        data,
        columns,
    });

    return (
        <>
            <button
                type="button"
                onClick={() => table.setSorting([{ id: 'name', desc: false }])}
            >
                Sort
            </button>

            <table>
                <tbody>
                    {table.getRowModel().rows.map(row => (
                        <tr key={row.id}>
                            <td>{row.original.name}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </>
    );
};

describe('TanStack Table v9', () => {
    it('renders and sorts rows', () => {
        render(<TestTable />);

        expect(
            screen.getAllByRole('cell').map(cell => cell.textContent),
        ).toEqual(['Charlie', 'Alice', 'Bob']);

        fireEvent.click(screen.getByRole('button', { name: 'Sort' }));

        expect(
            screen.getAllByRole('cell').map(cell => cell.textContent),
        ).toEqual(['Alice', 'Bob', 'Charlie']);
    });
});
