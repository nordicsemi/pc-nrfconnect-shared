/*
 * Copyright (c) 2026 Nordic Semiconductor ASA
 *
 * SPDX-License-Identifier: LicenseRef-Nordic-4-Clause
 */

import { TestEnvironment } from 'jest-environment-jsdom';

// jsdom lacks the fetch API, so take it from Node. AbortController has to come
// from Node too, because Node's Request rejects the signals created by jsdom.
export default class FetchEnvironment extends TestEnvironment {
    constructor(...args: ConstructorParameters<typeof TestEnvironment>) {
        super(...args);

        Object.assign(this.global, {
            AbortController,
            AbortSignal,
            Blob,
            fetch,
            Headers,
            Request,
            Response,
        });
    }
}
