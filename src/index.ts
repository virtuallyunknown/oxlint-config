import type { OxlintConfig } from 'oxlint';
import { configBase } from './configs/base.ts';
import { configImport } from './configs/import.ts';
import { configOxc } from './configs/oxc.ts';
import { configPromise } from './configs/promise.ts';
import { configReact } from './configs/react.ts';
import { configStylistic } from './configs/stylistic.ts';
import { configTypescript } from './configs/typescript.ts';
import { configUnicorn } from './configs/unicorn.ts';

export {
    configBase,
    configImport,
    configOxc,
    configPromise,
    configReact,
    configStylistic,
    configTypescript,
    configUnicorn,
};

/**
 * Project-specific settings (ignorePatterns, options such as typeAware
 * or denyWarnings) are left to the consuming config.
 */
const config: OxlintConfig = {
    extends: [
        configBase,
        configOxc,
        configPromise,
        configTypescript,
        configImport,
        configUnicorn,
        configReact,
        configStylistic,
    ],
};

export default config;
