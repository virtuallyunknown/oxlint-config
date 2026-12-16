import type { OxlintConfig } from 'oxlint';

export const configPromise: OxlintConfig = {
    plugins: ['promise'],
    rules: {
        'promise/no-multiple-resolved': 'warn',
    },
};
