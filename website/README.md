# Bod Website

This website is built with [Fumadocs](https://fumadocs.dev) and
[React Router](https://reactrouter.com) in SSG mode.

## Development

```bash
pnpm dev
```

The dev server runs at `http://localhost:5173/bod/`.

## Build

```bash
pnpm build:docs
```

The static site is generated in `website/build/client` and assembled into the
repository root `build` directory for GitHub Pages deployment under `/bod/`.
