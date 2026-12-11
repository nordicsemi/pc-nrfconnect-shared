/*
 * Copyright (c) 2023 Nordic Semiconductor ASA
 *
 * SPDX-License-Identifier: LicenseRef-Nordic-4-Clause
 */

const colors = require('./colors');

/** @type {import('tailwindcss').Config} */
module.exports = {
    important: true,
    prefix: 'tw-',
    content: [
        './src/**/*.{html,jsx,tsx}',
        './node_modules/@nordicsemiconductor/pc-nrfconnect-shared/src/**/*.tsx',
    ],
    theme: {
        colors,
        extend: {
            fontSize: {
                '2xs': '0.625rem', // 10px
            },
            keyframes: {
                'toast-in': {
                    from: { transform: 'translateX(-110%)' },
                    to: { transform: 'translateX(0)' },
                },
                'toast-out': {
                    from: { transform: 'translateX(0)' },
                    to: { transform: 'translateX(-110%)' },
                },
                'toast-timer': {
                    from: { transform: 'scaleX(1)' },
                    to: { transform: 'scaleX(0)' },
                },
            },
            animation: {
                'toast-in': 'toast-in 300ms ease-out',
                'toast-out': 'toast-out 300ms ease-in forwards',
                'toast-timer': 'toast-timer 6s linear forwards',
            },
        },
    },
    corePlugins: {
        preflight: false,
    },
    plugins: [],
};
