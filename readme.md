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

## Releasing a new version

1. Make your changes (rules, dependencies, etc.) and check them:

```sh
pnpm typecheck && pnpm lint
```

2. Commit them with `git add` and `git commit`.

3. Run `pnpm version <major|minor|patch|X.Y.Z> -m "chore: release %s"`.
   `pnpm version`:
    - refuses to run unless the working tree is clean
    - bumps `version` in `package.json`
    - commits that change (`%s` in the message becomes the new version)
    - creates an annotated tag `vX.Y.Z` on that commit, with the same message
    - uses the `-m` message for both the commit and the tag, in
      conventional-commit style (`chore: release 0.3.0`)

4. Push the commit and the tag with `git push --follow-tags`. A plain
   `git push` doesn't push tags, and without the tag nothing gets published.

5. Pushing the tag starts the GitHub Actions workflow. It checks that the tag
   matches `package.json`, runs typecheck and lint, and publishes the version
   to npm. Check the run in the **Actions** tab, then the package page on
   npmjs.com.

### If the workflow fails

If it failed before the publish step, nothing reached npm. Delete the tag, fix
the problem, and tag again:

```sh
git tag -d vX.Y.Z                   # delete the tag locally
git push origin :refs/tags/vX.Y.Z   # delete the tag on GitHub
# fix, then git add / git commit
git tag -a vX.Y.Z -m "chore: release X.Y.Z"
git push --follow-tags
```

If the publish step succeeded, that version is on npm for good. Release the
next version instead.
