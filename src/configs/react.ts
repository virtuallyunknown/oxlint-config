import type { OxlintConfig } from 'oxlint';

export const configReact: OxlintConfig = {
    plugins: ['react', 'react-perf'],
    rules: {
        'react/button-has-type': 'warn',
        'react/checked-requires-onchange-or-readonly': 'warn',
        'react/exhaustive-deps': 'error',
        'react/jsx-key': 'warn',
        'react/no-array-index-key': 'warn',
        'react/rules-of-hooks': 'error',
        'react/self-closing-comp': ['warn', { component: true, html: false }],
        'react/void-dom-elements-no-children': 'warn',
        // remove once React Compiler is enabled: it memoizes these values
        'react-perf/jsx-no-new-array-as-prop': 'warn',
        'react/only-export-components': ['warn', { allowConstantExport: true }],
        // not ported: react/jsx-no-leaked-render (no oxlint equivalent as of 1.97.0)
        // not ported: react/no-deprecated (no oxlint equivalent as of 1.97.0;
        //   with React 19 types, removed APIs are TS errors and typescript/no-deprecated
        //   covers @deprecated ones, but legacy class lifecycles are not checked)

        // react-compiler rules
        'react/refs': 'error',
        'react/immutability': 'error',
        'react/globals': 'error',
        'react/set-state-in-render': 'error',
        'react/error-boundaries': 'error',
    },
};
