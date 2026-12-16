import type { OxlintConfig } from 'oxlint';

export const configImport: OxlintConfig = {
    plugins: ['import'],
    rules: {
        'import/consistent-type-specifier-style': ['warn', 'prefer-top-level'],
        'import/no-absolute-path': 'warn',
        'import/no-cycle': ['error', { maxDepth: 100 }],
        'import/no-named-as-default': 'warn',
        'import/no-mutable-exports': 'warn',
    },
};
