/*
 * Copyright (c) 2026 Nordic Semiconductor ASA
 *
 * SPDX-License-Identifier: LicenseRef-Nordic-4-Clause
 */
import '@testing-library/jest-dom';

import React, { Fragment } from 'react';
import {
    columnFilteringFeature,
    createExpandedRowModel,
    createFilteredRowModel,
    createSortedRowModel,
    filterFn_includesString as filterFnIncludesString,
    rowExpandingFeature,
    rowSelectionFeature,
    rowSortingFeature,
    sortFns,
    tableFeatures,
    useTable,
} from '@tanstack/react-table';
import { fireEvent, render, screen } from '@testing-library/react';

// --------------------------------------------------
// TanStack features
// --------------------------------------------------

const features = tableFeatures({
    rowExpandingFeature,
    rowSortingFeature,
    rowSelectionFeature,
    columnFilteringFeature,

    expandedRowModel: createExpandedRowModel(),
    sortedRowModel: createSortedRowModel(),
    filteredRowModel: createFilteredRowModel(),

    sortFns,

    filterFns: {
        includesString: filterFnIncludesString,
    },
});

const nestedFeatures = tableFeatures({});

// --------------------------------------------------
// Types
// --------------------------------------------------

type TestRow = {
    id: string;
    name: string;
    uuid: string;
    expansion?: 'static' | 'collapsible';
    subRows?: TestRow[];
    hasCustomContent?: boolean;
};

// --------------------------------------------------
// Data
// --------------------------------------------------

const data: TestRow[] = [
    {
        id: 'battery',
        name: 'Battery Service',
        uuid: '0x180F',
        expansion: 'collapsible',
        hasCustomContent: true,
        subRows: [
            {
                id: 'battery-level',
                name: 'Battery Level',
                uuid: '0x2A19',
            },
        ],
    },
    {
        id: 'uart',
        name: 'UART Service',
        uuid: '6E400001',
        expansion: 'collapsible',
        subRows: [
            {
                id: 'uart-rx',
                name: 'RX Characteristic',
                uuid: '6E400002',
            },
            {
                id: 'uart-tx',
                name: 'TX Characteristic',
                uuid: '6E400003',
            },
        ],
    },
    {
        id: 'generic-access',
        name: 'Generic Access',
        uuid: '0x1800',
        expansion: 'static',
        subRows: [
            {
                id: 'device-name',
                name: 'Device Name',
                uuid: '0x2A00',
            },
        ],
    },
];

const columns = [
    {
        accessorKey: 'name',
        header: 'Name',
        filterFn: 'includesString' as const,
    },
    {
        accessorKey: 'uuid',
        header: 'UUID',
    },
];

// --------------------------------------------------
// Nested table data
// --------------------------------------------------

const nestedData = [
    {
        property: 'Battery',
        value: '85%',
    },
];

const nestedColumns = [
    {
        accessorKey: 'property',
        header: 'Property',
    },
    {
        accessorKey: 'value',
        header: 'Value',
    },
];

// --------------------------------------------------
// Nested table component
// --------------------------------------------------

const NestedTable = () => {
    const table = useTable({
        features: nestedFeatures,
        data: nestedData,
        columns: nestedColumns,
    });

    return (
        <table aria-label="Battery details">
            <thead>
                <tr>
                    <th>Property</th>
                    <th>Value</th>
                </tr>
            </thead>

            <tbody>
                {table.getRowModel().rows.map(row => (
                    <tr key={row.id}>
                        {row.getAllCells().map(cell => (
                            <td key={cell.id}>{String(cell.getValue())}</td>
                        ))}
                    </tr>
                ))}
            </tbody>
        </table>
    );
};

// --------------------------------------------------
// Main hierarchy table component
// --------------------------------------------------

const TestHierarchyTable = () => {
    const table = useTable({
        features,
        data,
        columns,

        getRowId: row => row.id,

        getSubRows: row => row.subRows,

        getRowCanExpand: row =>
            Boolean(
                row.original.subRows?.length || row.original.hasCustomContent,
            ),

        initialState: {
            expanded: {
                battery: true,
                'generic-access': true,
            },
        },

        autoResetExpanded: false,

        filterFromLeafRows: true,

        enableSubRowSelection: true,
    });

    // Two additional columns for expansion and selection.
    const columnCount = table.getAllLeafColumns().length + 2;

    return (
        <>
            <button
                type="button"
                onClick={() =>
                    table.setSorting([
                        {
                            id: 'name',
                            desc: false,
                        },
                    ])
                }
            >
                Sort
            </button>

            <input
                aria-label="Filter"
                onChange={event =>
                    table.getColumn('name')?.setFilterValue(event.target.value)
                }
            />

            <table aria-label="GATT table">
                <thead>
                    <tr>
                        <th aria-label="Expand" />
                        <th aria-label="Select" />
                        <th>Name</th>
                        <th>UUID</th>
                    </tr>
                </thead>

                <tbody>
                    {table.getRowModel().rows.map(row => (
                        <Fragment key={row.id}>
                            {/* Standard data row */}
                            <tr>
                                {/* Expansion control */}
                                <td>
                                    {row.getCanExpand() &&
                                        row.original.expansion ===
                                            'collapsible' && (
                                            <button
                                                type="button"
                                                aria-label={`Toggle ${row.original.name}`}
                                                aria-expanded={row.getIsExpanded()}
                                                onClick={() =>
                                                    row.toggleExpanded()
                                                }
                                            >
                                                {row.getIsExpanded()
                                                    ? '▼'
                                                    : '▶'}
                                            </button>
                                        )}
                                </td>

                                {/* Selection control */}
                                <td>
                                    <input
                                        type="checkbox"
                                        aria-label={`Select ${row.original.name}`}
                                        checked={row.getIsSelected()}
                                        onChange={event =>
                                            row.toggleSelected(
                                                event.target.checked,
                                            )
                                        }
                                    />
                                </td>

                                {/* Standard data cells */}
                                {row.getAllCells().map(cell => (
                                    <td key={cell.id}>
                                        {String(cell.getValue())}
                                    </td>
                                ))}
                            </tr>

                            {/* Expanded custom row */}
                            {row.original.hasCustomContent &&
                                row.getIsExpanded() && (
                                    <tr>
                                        <td colSpan={columnCount}>
                                            <NestedTable />
                                        </td>
                                    </tr>
                                )}
                        </Fragment>
                    ))}

                    {/* Standalone custom row */}
                    <tr>
                        <td colSpan={columnCount}>GATT discovery complete</td>
                    </tr>
                </tbody>
            </table>
        </>
    );
};

// --------------------------------------------------
// Tests
// --------------------------------------------------

describe('TanStack Table hierarchy', () => {
    it('respects default expansion state', () => {
        render(<TestHierarchyTable />);

        // Expandable parent, expanded by default.
        expect(screen.getByText('Battery Level')).toBeInTheDocument();

        // Expandable parent, collapsed by default.
        expect(screen.queryByText('RX Characteristic')).not.toBeInTheDocument();

        // Static parent with always visible children.
        expect(screen.getByText('Device Name')).toBeInTheDocument();

        // Static parent has no expansion control.
        expect(
            screen.queryByRole('button', {
                name: 'Toggle Generic Access',
            }),
        ).not.toBeInTheDocument();
    });

    it('expands and collapses child rows', () => {
        render(<TestHierarchyTable />);

        const button = screen.getByRole('button', {
            name: 'Toggle UART Service',
        });

        expect(screen.queryByText('RX Characteristic')).not.toBeInTheDocument();

        // Expand UART Service.
        fireEvent.click(button);

        expect(screen.getByText('RX Characteristic')).toBeInTheDocument();

        expect(screen.getByText('TX Characteristic')).toBeInTheDocument();

        // Collapse UART Service.
        fireEvent.click(button);

        expect(screen.queryByText('RX Characteristic')).not.toBeInTheDocument();

        expect(screen.queryByText('TX Characteristic')).not.toBeInTheDocument();

        // Static children must remain visible.
        expect(screen.getByText('Device Name')).toBeInTheDocument();
    });

    it('renders custom content with a nested table', () => {
        render(<TestHierarchyTable />);

        expect(
            screen.getByRole('table', {
                name: 'Battery details',
            }),
        ).toBeInTheDocument();

        expect(screen.getByText('85%')).toBeInTheDocument();

        expect(screen.getByText('Battery Level')).toBeInTheDocument();

        const button = screen.getByRole('button', {
            name: 'Toggle Battery Service',
        });

        // Collapse both custom and normal child rows.
        fireEvent.click(button);

        expect(
            screen.queryByRole('table', {
                name: 'Battery details',
            }),
        ).not.toBeInTheDocument();

        expect(screen.queryByText('Battery Level')).not.toBeInTheDocument();

        // Expand again.
        fireEvent.click(button);

        expect(
            screen.getByRole('table', {
                name: 'Battery details',
            }),
        ).toBeInTheDocument();

        expect(screen.getByText('Battery Level')).toBeInTheDocument();
    });

    it('renders standalone custom rows', () => {
        render(<TestHierarchyTable />);

        expect(screen.getByText('GATT discovery complete')).toBeInTheDocument();

        fireEvent.click(
            screen.getByRole('button', {
                name: 'Toggle Battery Service',
            }),
        );

        // Standalone rows must not be affected by expansion.
        expect(screen.getByText('GATT discovery complete')).toBeInTheDocument();
    });

    it('preserves parents of matching child rows', () => {
        render(<TestHierarchyTable />);

        fireEvent.change(
            screen.getByRole('textbox', {
                name: 'Filter',
            }),
            {
                target: {
                    value: 'Battery Level',
                },
            },
        );

        // Matching child remains visible.
        expect(screen.getByText('Battery Level')).toBeInTheDocument();

        // Parent remains visible even though it does
        // not directly match the filter.
        expect(screen.getByText('Battery Service')).toBeInTheDocument();

        // Unrelated branches are removed.
        expect(screen.queryByText('UART Service')).not.toBeInTheDocument();

        expect(screen.queryByText('Generic Access')).not.toBeInTheDocument();
    });

    it('selects children when selecting a parent', () => {
        render(<TestHierarchyTable />);

        const parentCheckbox = screen.getByRole('checkbox', {
            name: 'Select Battery Service',
        });

        const childCheckbox = screen.getByRole('checkbox', {
            name: 'Select Battery Level',
        });

        expect(parentCheckbox).not.toBeChecked();
        expect(childCheckbox).not.toBeChecked();

        fireEvent.click(parentCheckbox);

        expect(parentCheckbox).toBeChecked();
        expect(childCheckbox).toBeChecked();

        fireEvent.click(parentCheckbox);

        expect(parentCheckbox).not.toBeChecked();
        expect(childCheckbox).not.toBeChecked();
    });

    it('sorts parents without separating their children', () => {
        render(<TestHierarchyTable />);

        fireEvent.click(
            screen.getByRole('button', {
                name: 'Sort',
            }),
        );

        const cells = screen.getAllByRole('cell').map(cell => cell.textContent);

        expect(cells).toContain('Battery Service');
        expect(cells).toContain('Battery Level');
        expect(cells).toContain('Generic Access');
        expect(cells).toContain('Device Name');
        expect(cells).toContain('UART Service');

        // Parent must remain before its child.
        expect(cells.indexOf('Battery Service')).toBeLessThan(
            cells.indexOf('Battery Level'),
        );

        // Alphabetical order of parent branches.
        expect(cells.indexOf('Battery Service')).toBeLessThan(
            cells.indexOf('Generic Access'),
        );

        expect(cells.indexOf('Generic Access')).toBeLessThan(
            cells.indexOf('UART Service'),
        );

        // Static child must remain inside its parent branch.
        expect(cells.indexOf('Generic Access')).toBeLessThan(
            cells.indexOf('Device Name'),
        );

        expect(cells.indexOf('Device Name')).toBeLessThan(
            cells.indexOf('UART Service'),
        );
    });
});
