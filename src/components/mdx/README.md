# MDX Components

This folder contains React components designed to be used **inside MDX content files** — not imported into page layouts directly.

MDX components are passed to the `<MDXProvider>` (or the `components` prop of the compiled MDX output) so that MDX authors can use them as if they were native HTML elements or as named JSX components within `.mdx` files.

## What belongs here

- **Custom element overrides** — e.g. a custom `<a>` that handles internal vs external links, or a `<pre>` with a copy button.
- **Named content components** — e.g. `<Callout>`, `<VideoEmbed>`, `<Tweet>` (wrapping `react-tweet`), `<Figure>`.
- **Content-specific layout helpers** — e.g. a two-column comparison block, an image grid.

## What does NOT belong here

- Site-wide UI primitives → `components/ui/`
- Page layout chrome (Nav, Footer) → `components/layout/`
- Page-specific composed sections → `components/sections/`

## Convention

Each MDX component follows the same folder structure as `components/ui/`:

```
mdx/
  Callout/
    Callout.tsx
    Callout.module.css
    index.ts
```

CSS Modules are co-located next to the `.tsx` file. No separate styles directory.
