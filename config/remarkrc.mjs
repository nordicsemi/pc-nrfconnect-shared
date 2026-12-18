/*
 * Copyright (c) 2026 Nordic Semiconductor ASA
 *
 * SPDX-License-Identifier: LicenseRef-Nordic-4-Clause
 */

import remarkPresetLintMarkdownStyleGuide from 'remark-preset-lint-markdown-style-guide';

export default {
    plugins: [
        remarkPresetLintMarkdownStyleGuide,
        ['remark-lint-emphasis-marker', false],
        ['remark-lint-list-item-content-indent', false],
        ['remark-lint-list-item-indent', false],
        ['remark-lint-list-item-spacing', false],
        ['remark-lint-no-duplicate-headings', false],
        ['remark-lint-no-literal-urls', false],
        // Line wrapping is handled by Prettier, which cannot break long URLs
        ['remark-lint-maximum-line-length', false],
        ['remark-lint-no-file-name-mixed-case', false],
    ],
};
