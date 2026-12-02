## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)

## Design system (Astrobook)

Components and design tokens are documented with [Astrobook](https://github.com/ocavue/astrobook), available at `http://localhost:4321/astrobook/` while the dev server runs (dev only; not part of `pnpm build`).

- Design tokens live only in `src/styles/tokens.css`. The Foundations pages in `src/design-system/foundations/` parse that file, so keep its format: a comment-only line starts a group (e.g. `/* 色: 面 */`) and each token's trailing comment describes its role.
- Write stories as `*.stories.ts` next to the component. Astrobook supports only `args` and `decorators` from CSF3 (no `title`, `parameters` or slots). Use `withSlots()` and the `fullscreen` / `centered` / `maxWidth()` decorators from `src/design-system/story` when needed.
- Restart the dev server after adding a new stories file; Astrobook registers story routes at startup.
