# ESLint Configuration (/docs/eslint-config)

[![Author](https://img.shields.io/badge/author-sabertaz-lightgrey?style=for-the-badge)](https://github.com/sabertaz)
[![LICENSE](https://img.shields.io/github/license/sabertaz/bod?style=for-the-badge)](https://raw.githubusercontent.com/sabertaz/bod/main/LICENSE)

[![Node Version](https://img.shields.io/node/v/@dg-scripts/eslint-config?logo=node.js&style=for-the-badge)](https://www.npmjs.com/package/@dg-scripts/eslint-config)
[![NPM Version](https://img.shields.io/npm/v/@dg-scripts/eslint-config?logo=npm&style=for-the-badge)](https://www.npmjs.com/package/@dg-scripts/eslint-config)
[![CDN](https://img.shields.io/npm/v/@dg-scripts/eslint-config?label=CDN&logo=cloudflare&style=for-the-badge)](https://cdn.jsdelivr.net/npm/@dg-scripts/eslint-config@latest/)

[![CI](https://img.shields.io/github/actions/workflow/status/sabertaz/bod/ci.yml?branch=main&style=for-the-badge&logo=github)](https://github.com/sabertaz/bod/actions/workflows/ci.yml)
[![Vitest Coverage](https://img.shields.io/codecov/c/github/sabertaz/bod?logo=codecov&style=for-the-badge)](https://codecov.io/gh/sabertaz/bod)

This package includes the shareable ESLint configuration used by [Bod CLI](https://github.com/sabertaz/bod).

## Installation [#installation]

```bash
npm install -D @dg-scripts/eslint-config
```

## Usage [#usage]

### Basic Usage [#basic-usage]

Create a file named `eslint.config.ts`
with following contents in the root folder of your project:

```js
export { default } from '@dg-scripts/eslint-config'
```

### With Custom Options [#with-custom-options]

Use `defineConfig` to customize the configuration:

```js
import { defineConfig } from '@dg-scripts/eslint-config'

export default defineConfig({
  // Customize TypeScript options
  typescript: {
    tsconfigPath: './path/to/tsconfig.json', // Custom tsconfig path
  },
  // Disable some opinionated rules
  lessOpinionated: true,
  // Other options from @antfu/eslint-config
})
```

### With Additional Rules [#with-additional-rules]

You can override or add rules by using `defineConfig` with additional configs (recommended):

```js
import { defineConfig } from '@dg-scripts/eslint-config'

export default defineConfig(
  {
    typescript: {
      tsconfigPath: 'tsconfig.json',
    },
  },
  {
    name: 'cypress',
    ignores: ['cypress', 'cypress.config.ts'],
  },
  {
    name: 'react',
    rules: {
      'react-refresh/only-export-components': 'off',
    },
  },
)
```

```js
import { defineConfig } from '@dg-scripts/eslint-config'

export default defineConfig(
  {
    name: 'base',
    rules: {
      'node/prefer-global/process': 'off',
      'react-refresh/only-export-components': 'off',
    },
  },
  {
    name: 'ui',
    files: ['src/components/ui/*.tsx'],
    rules: {
      'react/no-children-map': 'off',
      'react/no-clone-element': 'off',
    },
  },
)
```

Or by chaining methods (not recommended):

```js
import eslintConfig from '@dg-scripts/eslint-config'

export default eslintConfig
  .append({
    name: 'cypress',
    ignores: ['cypress', 'cypress.config.ts'],
  })
  .append({
    name: 'react',
    rules: {
      'react-refresh/only-export-components': 'off',
    },
  })
```

## Type-Aware Rules [#type-aware-rules]

By default, type-aware [rules](https://typescript-eslint.io/getting-started/typed-linting) are **enabled** with `tsconfigPath: 'tsconfig.json'`.

The configuration will automatically look for `tsconfig.json` in your project root.
If your `tsconfig.json` is in a different location, you can customize it:

```js
import { defineConfig } from '@dg-scripts/eslint-config'

export default defineConfig({
  typescript: {
    tsconfigPath: './path/to/tsconfig.json',
  },
})
```

To disable type-aware rules:

```js
import { defineConfig } from '@dg-scripts/eslint-config'

export default defineConfig({
  typescript: true, // Enable TypeScript support without type-aware rules
})
```

## Next.js [#nextjs]

When package `next` and `@next/eslint-plugin-next` are installed in your project,
the Next.js configuration will be enabled automatically.
No additional configuration is required.

## Rules [#rules]

See [ESLint inspector report](https://tazimi.dev/bod/eslint) for more details.

## Contact [#contact]

[![GitHub](https://img.shields.io/badge/-GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/sabertaz)
[![Email](https://img.shields.io/badge/-Gmail-ea4335?style=for-the-badge&logo=gmail&logoColor=white)](mailto:sabertazimi@gmail.com)
[![X](https://img.shields.io/badge/-X.com-000000?style=for-the-badge&logo=x&logoColor=white)](https://x.com/sabertazimi)