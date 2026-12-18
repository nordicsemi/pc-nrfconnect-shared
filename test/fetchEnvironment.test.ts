/*
 * Copyright (c) 2026 Nordic Semiconductor ASA
 *
 * SPDX-License-Identifier: LicenseRef-Nordic-4-Clause
 */

describe('fetchEnvironment', () => {
    it('still provides a DOM', () => {
        expect(document.createElement('div')).toBeInstanceOf(HTMLElement);
    });

    it('can fetch', async () => {
        const response = await fetch('data:text/plain,hello');

        expect(response).toBeInstanceOf(Response);
        expect(await response.text()).toBe('hello');
    });

    it('accepts abort signals in requests', () => {
        const controller = new AbortController();
        const request = new Request('https://example.com', {
            signal: controller.signal,
        });

        controller.abort();

        expect(request.signal.aborted).toBe(true);
    });
});
