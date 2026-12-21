/*
 * Copyright (c) 2022 Nordic Semiconductor ASA
 *
 * SPDX-License-Identifier: LicenseRef-Nordic-4-Clause
 */

import { type BrowserWindow, ipcRenderer, type WebContents } from 'electron';

let launcherWindow: BrowserWindow | undefined;

export const registerLauncherWindowFromMain = (window: BrowserWindow) => {
    launcherWindow = window;
};

export const removeLauncherWindowFromMain = () => {
    launcherWindow = undefined;
};

export const send =
    <T extends (...args: never[]) => void>(channel: string) =>
    (...args: Parameters<T>) =>
        launcherWindow?.webContents.send(channel, ...args);

export const on =
    <T extends (...args: never[]) => void>(channel: string) =>
    (handler: T) => {
        const listener = (_event: unknown, ...args: unknown[]) =>
            handler(...(args as Parameters<T>));
        ipcRenderer.on(channel, listener);

        return () => {
            ipcRenderer.removeListener(channel, listener);
        };
    };

// Broadcast with a subchannel

export const broadcast =
    <T extends (...args: never[]) => void>(channel: string) =>
    (
        subChannel: string,
        targets: Pick<WebContents, 'send'>[] = [],
        ...args: Parameters<T>
    ) =>
        targets.forEach(target => {
            target.send(`${channel}_${subChannel}`, ...args);
        });

export const onBroadcasted = <T extends (...args: never[]) => void>(
    channel: string,
    subChannel: string,
) => on<T>(`${channel}_${subChannel}`);
