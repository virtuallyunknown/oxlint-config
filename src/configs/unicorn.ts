import type { OxlintConfig } from 'oxlint';

export const configUnicorn: OxlintConfig = {
    plugins: ['unicorn'],
    rules: {
        'unicorn/consistent-existence-index-check': 'warn',
        'unicorn/error-message': 'warn',
        'unicorn/new-for-builtins': 'error',
        'unicorn/no-array-sort': 'warn',
        'unicorn/no-array-reverse': 'warn',
        'unicorn/no-await-in-promise-methods': 'warn',
        'unicorn/no-invalid-remove-event-listener': 'error',
        'unicorn/no-useless-fallback-in-spread': 'error',
        'unicorn/no-useless-spread': 'warn',
        'unicorn/prefer-import-meta-properties': 'warn',
        'unicorn/prefer-modern-dom-apis': 'warn',
        'unicorn/prefer-node-protocol': 'error',
        'unicorn/prefer-number-properties': 'warn',
        'unicorn/prefer-type-error': 'warn',
        'unicorn/switch-case-braces': 'warn',
        // not ported: unicorn/prefer-json-parse-buffer (no oxlint equivalent as of 1.97.0;
        //   TypeScript's JSON.parse only accepts strings anyway)
    },
};
