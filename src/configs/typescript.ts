import type { OxlintConfig } from 'oxlint';

export const configTypescript: OxlintConfig = {
    plugins: ['typescript'],
    rules: {
        'typescript/await-thenable': 'error',
        'typescript/ban-ts-comment': [
            'warn',
            {
                'ts-ignore': 'allow-with-description',
                'ts-nocheck': 'allow-with-description',
                'minimumDescriptionLength': 5,
            },
        ],
        'typescript/consistent-type-exports': 'warn',
        'typescript/consistent-type-imports': 'warn',
        'typescript/explicit-member-accessibility': [
            'warn',
            { accessibility: 'explicit', overrides: { constructors: 'off' } },
        ],
        'typescript/method-signature-style': ['warn', 'property'],
        'typescript/no-array-delete': 'error',
        'typescript/no-base-to-string': ['error', { checkUnknown: true }],
        'typescript/no-deprecated': 'warn',
        'typescript/no-empty-object-type': ['warn', { allowInterfaces: 'with-single-extends' }],
        'typescript/no-explicit-any': ['warn', { ignoreRestArgs: true }],
        'typescript/no-floating-promises': ['error', { ignoreIIFE: true, ignoreVoid: true }],
        'typescript/no-implied-eval': 'error',
        'typescript/no-import-type-side-effects': 'error',
        'typescript/no-misused-promises': [
            'error',
            { checksSpreads: false, checksVoidReturn: { arguments: false, attributes: false } },
        ],
        'typescript/no-misused-spread': 'error',
        'typescript/no-non-null-assertion': 'error',
        'typescript/no-redundant-type-constituents': 'warn',
        'typescript/no-unnecessary-condition': ['warn', { allowConstantLoopConditions: true }],
        'typescript/no-unnecessary-type-conversion': 'warn',
        'typescript/no-unsafe-assignment': 'warn',
        'typescript/no-unsafe-function-type': 'warn',
        'typescript/no-unsafe-member-access': 'warn',
        'typescript/no-unsafe-return': 'warn',
        'typescript/no-unsafe-argument': 'warn',
        'typescript/no-unsafe-call': 'error',
        'typescript/no-wrapper-object-types': 'error',
        'typescript/only-throw-error': 'error',
        'typescript/prefer-as-const': 'warn',
        'typescript/prefer-nullish-coalescing': [
            'warn',
            {
                ignoreTernaryTests: true,
                ignoreConditionalTests: true,
                ignoreMixedLogicalExpressions: true,
            },
        ],
        'typescript/prefer-optional-chain': 'warn',
        'typescript/prefer-promise-reject-errors': 'error',
        'typescript/return-await': ['warn', 'in-try-catch'],
        'typescript/require-await': 'warn',
        'typescript/switch-exhaustiveness-check': [
            'warn',
            { considerDefaultExhaustiveForUnions: true, requireDefaultForNonUnion: true },
        ],
        'typescript/use-unknown-in-catch-callback-variable': 'error',
        // maybe
        // typescript/restrict-plus-operands
        // typescript/promise-function-async
    },
};
