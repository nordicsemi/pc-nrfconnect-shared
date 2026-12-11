/*
 * Copyright (c) 2026 Nordic Semiconductor ASA
 *
 * SPDX-License-Identifier: LicenseRef-Nordic-4-Clause
 */

import { createSlice, nanoid, type PayloadAction } from '@reduxjs/toolkit';

export const MAX_TOASTS = 3;

export type ToastVariant = 'neutral' | 'success' | 'error' | 'warning';

export interface Toast {
    id: string;
    message: string;
    variant: ToastVariant;
    showIcon: boolean;
}

export interface ToastPayload {
    message: string;
    variant?: ToastVariant;
    showIcon?: boolean;
}

export interface ToastNotificationsState {
    toasts: Toast[];
}

const initialState: ToastNotificationsState = { toasts: [] };

const slice = createSlice({
    name: 'toastNotification',
    initialState,
    reducers: {
        showToast: (
            state,
            {
                payload: { message, variant = 'neutral', showIcon = true },
            }: PayloadAction<ToastPayload>,
        ) => {
            state.toasts.push({ id: nanoid(), message, variant, showIcon });

            // The fourth toast will remove the oldest one
            if (state.toasts.length > MAX_TOASTS) {
                state.toasts.splice(0, state.toasts.length - MAX_TOASTS);
            }
        },
        removeToast: (state, { payload: id }: PayloadAction<string>) => {
            state.toasts = state.toasts.filter(toast => toast.id !== id);
        },
    },
});

export const getToasts = (state: {
    toastNotifications: ToastNotificationsState;
}) => state.toastNotifications.toasts;

export const {
    reducer,
    actions: { showToast, removeToast },
} = slice;
