/*
 * Copyright (c) 2026 Nordic Semiconductor ASA
 *
 * SPDX-License-Identifier: LicenseRef-Nordic-4-Clause
 */

import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import {
    mdiAlertCircleOutline,
    mdiAlertOutline,
    mdiCheckCircleOutline,
    mdiClose,
} from '@mdi/js';
import Icon from '@mdi/react';

import classNames from '../utils/classNames';
import {
    removeToast,
    type Toast,
    type ToastVariant,
} from './toastNotificationSlice';

const variantIcons: Partial<Record<ToastVariant, string>> = {
    success: mdiCheckCircleOutline,
    warning: mdiAlertOutline,
    error: mdiAlertCircleOutline,
};

const variantStyles: Record<ToastVariant, string> = {
    neutral: 'tw-bg-gray-700 tw-text-white',
    success: 'tw-bg-green-900 tw-text-white',
    warning: 'tw-bg-amber-600 tw-text-gray-900',
    error: 'tw-bg-red-900 tw-text-white',
};

export const ToastNotification = ({
    id,
    message,
    variant,
    showIcon,
}: Toast) => {
    const dispatch = useDispatch();
    const [isClosing, setIsClosing] = useState(false);

    const iconPath = showIcon ? variantIcons[variant] : undefined;

    return (
        <div
            role={variant === 'error' ? 'alert' : 'status'}
            className={classNames(
                'tw-flex tw-min-w-[260px] tw-max-w-[400px] tw-flex-col tw-overflow-hidden tw-text-sm tw-font-normal',
                isClosing ? 'tw-animate-toast-out' : 'tw-animate-toast-in',
                variantStyles[variant],
            )}
            onAnimationEnd={event => {
                if (isClosing && event.target === event.currentTarget) {
                    dispatch(removeToast(id));
                }
            }}
        >
            <div className="tw-flex tw-items-center tw-gap-4 tw-px-3 tw-py-2">
                <div className="tw-flex tw-flex-1 tw-items-center tw-gap-1">
                    {iconPath && (
                        <Icon
                            path={iconPath}
                            className="tw-size-4 tw-shrink-0"
                        />
                    )}
                    <span title={message} className="tw-line-clamp-2">
                        {message}
                    </span>
                </div>
                <button
                    type="button"
                    aria-label="Close"
                    className="tw-flex tw-shrink-0 tw-border-0 tw-bg-transparent tw-p-0 tw-text-[inherit]"
                    onClick={() => setIsClosing(true)}
                >
                    <Icon path={mdiClose} className="tw-size-4" />
                </button>
            </div>
            <div className="tw-relative tw-h-0.5 tw-w-full">
                <div className="tw-absolute tw-inset-0 tw-bg-[currentColor] tw-opacity-30" />
                <div
                    className="tw-absolute tw-inset-0 tw-origin-left tw-animate-toast-timer tw-bg-[currentColor]"
                    onAnimationEnd={() => setIsClosing(true)}
                />
            </div>
        </div>
    );
};
