# Vue 3 Library Monorepo

A pnpm workspace monorepo for Vue 3 libraries written in TypeScript.

## Packages

- `@vue3-library/utils`: framework-agnostic utility helpers.
- `@vue3-library/hooks`: Vue composition hooks.
- `@vue3-library/components`: Vue 3 components and installable plugin.

## Scripts

```bash
pnpm install
pnpm build
pnpm typecheck
pnpm test
```

Each package builds ESM, CommonJS, and TypeScript declaration outputs into its own `dist` directory.
