# Workspace setup (pnpm + TypeScript)

A pnpm workspace with one app per puzzle day: `apps/01`, `apps/02`, …

## 0. Prerequisites

1. **Node.js** (LTS). pnpm can run without Node, but packages such as esbuild (used by tsx) run `node` during install.
   - Homebrew: `brew install node`
   - Or a version manager: `brew install fnm`, then `fnm install --lts`. Add fnm's setup line to `~/.zshrc` as its instructions say.
   - Open a new terminal and check that `node -v` prints a version.
2. **pnpm**: check that `pnpm -v` works. If it doesn't, run `brew install pnpm`.
   - `corepack enable` is optional. Node 25 and later don't include corepack (`npm i -g corepack` adds it).

## 1. Declare the workspace (do this before installing)

`pnpm add -w` fails with "--workspace-root may only be used inside a workspace" until this file exists.

`pnpm-workspace.yaml`:

```yaml
packages:
  - "apps/*"
  - "packages/*"   # optional: shared helpers
```

## 2. Root package.json

Add these fields to the existing `package.json`:

```json
{
  "private": true,
  "type": "module",
  "scripts": {
    "day": "pnpm --filter",
    "typecheck": "pnpm -r typecheck"
  }
}
```

Optionally pin pnpm with `"packageManager": "pnpm@<version from pnpm -v>"`. The pin only has an effect when corepack is installed.

## 3. Install shared dev dependencies

```sh
pnpm add -Dw typescript tsx @types/node
```

`-w` installs into the workspace root, so every app can use these packages. `tsx` runs `.ts` files directly, with no build step.

## 4. Shared TypeScript config

`tsconfig.base.json`:

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "NodeNext",
    "moduleResolution": "NodeNext",
    "strict": true,
    "noEmit": true,
    "skipLibCheck": true,
    "types": ["node"]
  }
}
```

## 5. One app per day

Layout:

```
apps/01/
  package.json
  tsconfig.json
  src/index.ts
  input.txt
```

`apps/01/package.json`:

```json
{
  "name": "@aoc/01",
  "private": true,
  "type": "module",
  "scripts": {
    "start": "tsx src/index.ts",
    "typecheck": "tsc"
  }
}
```

`apps/01/tsconfig.json`:

```json
{
  "extends": "../../tsconfig.base.json",
  "include": ["src"]
}
```

To add a new day:

1. `cp -r apps/01 apps/02`
2. Change `"name"` to `@aoc/02` and empty out `src/index.ts` and `input.txt`.
3. Run `pnpm install` so pnpm registers the new app.

## 6. Running

- One day: `pnpm --filter @aoc/01 start`, or `pnpm day @aoc/01 start`
- Typecheck all apps: `pnpm typecheck`

## 7. Optional shared helpers

1. Create `packages/utils` with its own `package.json` (name `@aoc/utils`, `"type": "module"`) and a `tsconfig.json` that extends the base config.
2. In an app's `package.json`, add `"dependencies": { "@aoc/utils": "workspace:*" }`.
3. Run `pnpm install`.

## 8. .gitignore

```
node_modules/
input.txt
```

Advent of Code asks people not to publish their puzzle inputs, which is why `input.txt` is ignored.
