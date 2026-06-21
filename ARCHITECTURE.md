# Architecture

## Folder Structure

```
grid-portfolio/
├── content/                    # MDX source files, outside src/
│   ├── case-studies/           # /work/[slug] content
│   ├── blog/                   # /blog/[slug] content
│   └── playground/             # /playground/[slug] content
│
└── src/
    ├── app/                    # Next.js App Router
    │   ├── page.tsx            # /
    │   ├── about/page.tsx      # /about
    │   ├── work/
    │   │   ├── page.tsx        # /work
    │   │   └── [slug]/page.tsx # /work/:slug
    │   ├── blog/
    │   │   ├── page.tsx        # /blog
    │   │   └── [slug]/page.tsx # /blog/:slug
    │   └── playground/
    │       ├── page.tsx        # /playground
    │       └── [slug]/page.tsx # /playground/:slug
    │   # Future: resume/page.tsx (/resume), uses/page.tsx (/uses)
    │
    ├── components/
    │   ├── ui/                 # Low-level reusable primitives
    │   ├── layout/             # Site-wide structural components (Nav, Footer, PageShell)
    │   ├── mdx/                # Components for use inside MDX content
    │   └── sections/           # Page-specific composed sections for non-MDX pages
    │
    └── styles/
        └── globals.css         # Global resets and base element styles only
```

---

## CSS Modules Convention

Every component's `.module.css` file lives **next to** its `.tsx` file in the same folder. There is no separate `/styles` directory for component styles.

```
components/ui/Button/
  Button.tsx
  Button.module.css   ← co-located, not in src/styles/
  index.ts
```

Each component folder exports its public API through `index.ts`, so import sites use the folder path:

```ts
import { Button } from "@/components/ui/Button";
```

---

## Container Query Convention

### The rule

Any component in `components/ui/` or `components/sections/` that **wraps variable-width content** — cards, panels, grid items, sidebars, feature blocks — must declare `container-type` and `container-name` on its root element, even if no `@container` query consumes it yet.

```css
/* Card.module.css */
.card {
  container-type: inline-size;
  container-name: card;
}
```

Establishing containment up front means the boundary is in place before it's needed. Adding a container query later is a one-line change in the consuming stylesheet; without this, you'd need to refactor the component tree first.

### Writing a container query against a named ancestor

`@container name (condition)` queries the nearest ancestor in the DOM that has that `container-name`. This means a child component can respond to a **specific ancestor's size**, not just its immediate parent.

**Example — a card responding to its own width:**

```css
/* Inside Card.module.css */
@container card (width < 400px) {
  .body {
    flex-direction: column;
  }
}
```

**Example — a card responding to the grid it sits in:**

```css
/* A grid that names itself */
.grid {
  container-type: inline-size;
  container-name: work-grid;
}

/* Card responds to the grid's width, not the card's own width */
@container work-grid (width < 600px) {
  .card {
    grid-column: 1 / -1;
  }
}
```

The key insight: named containers let any descendant opt in to querying a specific ancestor. This makes it possible to express "when the card is in a narrow grid column" separately from "when the card itself is narrow."
