/*
 * Copyright (c) 2025 Nordic Semiconductor ASA
 *
 * SPDX-License-Identifier: LicenseRef-Nordic-4-Clause
 */

import semver, { type SemVer } from 'semver';

export const minimalLauncherVersion = '6.0.0';

export const versionsByLauncherVersion: Record<
    string,
    {
        electron: string;
        chrome: string;
        node: string;
    }
> = {
    '>=6.0.0': {
        electron: '45.5.0',
        chrome: '156.0.8078',
        node: '24.22.3',
    },
};

export const versionsForLauncherVersion = (
    launcherVersion: string | SemVer,
    versions = versionsByLauncherVersion,
) => {
    const result = Object.entries(versions).find(([range]) =>
        semver.satisfies(launcherVersion, range, { includePrerelease: true }),
    );

    if (result == null) {
        throw new Error(
            `No versions found for launcher version ${launcherVersion}. Please update config/versions.ts to include this version.`,
        );
    }

    return result[1];
};
