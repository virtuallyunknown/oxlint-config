import { defineConfig } from 'oxlint';
import preset from './src/index.ts';

// Lints this repo with the preset straight from source.
export default defineConfig({
    extends: [preset],
    options: {
        denyWarnings: true,
        reportUnusedDisableDirectives: 'warn',
        typeAware: true,
        typeCheck: true,
    },
    ignorePatterns: ['**/*', '!src/**/*', '!oxlint.config.ts'],
});
