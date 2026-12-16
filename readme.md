# Setup

1. `pnpm add -D @virtuallyunknown/oxlint-config oxlint @stylistic/eslint-plugin typescript tsrs`

2. Create an `oxlint.config.ts` with the following contents:

```ts
import preset from '@virtuallyunknown/oxlint-config';
import { defineConfig } from 'oxlint';

export default defineConfig({
    extends: [preset],
    options: {
        denyWarnings: true,
        reportUnusedDisableDirectives: 'warn',
        typeAware: true,
        typeCheck: true,
    },
    // disables all rules in the correctness category,
    // since they are enabled by default
    categories: { correctness: 'off' },
    ignorePatterns: ['**/*', '!src/**/*', '!oxlint.config.ts'],
});
```

# Publishing
