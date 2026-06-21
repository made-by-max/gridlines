# Sections

Page-specific composed sections for non-MDX pages (home, about, resume, uses, etc.).

These are larger, opinionated building blocks that combine multiple UI primitives for a specific page context — e.g. `HeroSection`, `AboutIntro`, `FeaturedWork`, `ContactBlock`.

## Convention

Each section follows the same folder structure as `components/ui/`:

```
sections/
  HeroSection/
    HeroSection.tsx
    HeroSection.module.css
    index.ts
```

**Container queries**: Any section component that wraps variable-width content must declare `container-type: inline-size` and a `container-name` on its root element. See ARCHITECTURE.md for the full convention.
