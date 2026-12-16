import type { OxlintConfig } from 'oxlint';

export const configOxc: OxlintConfig = {
    plugins: ['oxc'],
    rules: {
        'oxc/missing-throw': 'error',
    },
};
