import type { OxlintConfig } from 'oxlint';

export const configStylistic: OxlintConfig = {
    jsPlugins: ['@stylistic/eslint-plugin'],
    rules: {
        '@stylistic/brace-style': ['error', 'stroustrup', { allowSingleLine: true }],
        '@stylistic/comma-dangle': ['warn', 'always-multiline'],
        '@stylistic/curly-newline': ['warn', 'always'],
        '@stylistic/eol-last': ['warn', 'always'],
        // replaces array-bracket-newline, array-element-newline and function-paren-newline (deprecated in v6)
        '@stylistic/list-style': 'warn',
        '@stylistic/member-delimiter-style': [
            'warn',
            {
                multiline: {
                    delimiter: 'semi',
                    requireLast: true,
                },
                singleline: {
                    delimiter: 'comma',
                    requireLast: false,
                },
                multilineDetection: 'brackets',
            },
        ],
        '@stylistic/multiline-ternary': ['warn', 'always-multiline'],
        '@stylistic/newline-per-chained-call': [
            'error',
            {
                ignoreChainWithDepth: 2,
            },
        ],
        '@stylistic/semi': [
            'warn',
            'always',
            { omitLastInOneLineBlock: false, omitLastInOneLineClassBody: false },
        ],
        '@stylistic/no-extra-semi': 'warn',
        '@stylistic/jsx-closing-bracket-location': ['warn', 'line-aligned'],
        '@stylistic/jsx-curly-brace-presence': [
            'warn',
            {
                props: 'never',
                children: 'never',
                propElementValues: 'always',
            },
        ],
        // '@stylistic/jsx-curly-newline': [
        //     'warn',
        //     {
        //         singleLine: 'consistent',
        //         multiline: 'require',
        //     },
        // ],
        '@stylistic/jsx-curly-newline': ['warn', 'consistent'],
        '@stylistic/jsx-first-prop-new-line': ['warn', 'multiline-multiprop'],
        '@stylistic/jsx-quotes': ['warn', 'prefer-single'],
        '@stylistic/quote-props': ['warn', 'consistent-as-needed'],
        '@stylistic/quotes': [
            'warn',
            'single',
            {
                allowTemplateLiterals: 'always',
            },
        ],
        '@stylistic/jsx-tag-spacing': [
            'warn',
            {
                closingSlash: 'never',
                beforeSelfClosing: 'always',
                afterOpening: 'never',
                beforeClosing: 'never',
            },
        ],
        '@stylistic/jsx-wrap-multilines': [
            'warn',
            {
                declaration: 'ignore',
                assignment: 'ignore',
                return: 'parens-new-line',
                arrow: 'parens-new-line',
                condition: 'ignore',
                logical: 'ignore',
                prop: 'ignore',
            },
        ],
        '@stylistic/exp-jsx-props-style': ['error', { multiLine: { maxItemsPerLine: 3 } }],
    },
};
