/*
 * Copyright (c) 2026 Nordic Semiconductor ASA
 *
 * SPDX-License-Identifier: LicenseRef-Nordic-4-Clause
 */

import React from 'react';
import { useSelector } from 'react-redux';

import { ToastNotification } from './ToastNotification';
import { getToasts } from './toastNotificationSlice';

interface Props {
    /** Distance from the bottom of the window in px. Equals Tailwind's `tw-bottom-10` by default. */
    bottomOffset?: number;
}

const ToastNotifications = ({ bottomOffset = 40 }: Props) => {
    const toasts = useSelector(getToasts);

    if (toasts.length === 0) return null;

    return (
        <div
            className="tw-fixed tw-left-4 tw-z-[1000] tw-flex tw-flex-col-reverse tw-gap-2"
            style={{ bottom: bottomOffset }}
        >
            {toasts.map(toast => (
                <ToastNotification key={toast.id} {...toast} />
            ))}
        </div>
    );
};

export default ToastNotifications;
