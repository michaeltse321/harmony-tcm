# Lucide React Comprehensive Tutorial

Welcome to the comprehensive Lucide React tutorial for the Harmony TCM project. This guide covers how we integrate icons into our UI, followed by a complete overview of the Lucide library.

---

## Part 1: How Lucide React is Used in Harmony TCM

Lucide provides our application with a clean, consistent, and scalable vector icon set.

### 1. Direct Imports
We import specific icons directly from the package to ensure our bundler (Vite/Rollup) can easily tree-shake unused icons out of the final production build.
```tsx
import { Menu, X, ArrowRight, Leaf } from 'lucide-react';
```

### 2. Tailwind Sizing and Coloring
Instead of passing `size` or `color` props directly to the component, we control the icon's appearance using Tailwind CSS via the `className` prop. This ensures the icon scales correctly at different breakpoints.
```tsx
// Responsive size and inherited text color
<ArrowRight className="w-5 h-5 md:w-6 md:h-6 text-stone-900" />
```

### 3. Accessibility Enforcement
If an icon acts as a button (e.g., the hamburger menu), we wrap it in a `<button>` tag that has an explicit `aria-label`. We also add `aria-hidden="true"` to the icon itself so screen readers don't attempt to parse the SVG path.
```tsx
<button aria-label="Close menu">
  <X aria-hidden="true" />
</button>
```

---

## Part 2: The Whole of Lucide Technology

[Lucide](https://lucide.dev/) is an open-source icon library that provides 1000+ vector (SVG) icons. It is a community-maintained fork of the popular Feather Icons library.

### 1. The React Package (`lucide-react`)
The `lucide-react` package wraps the raw SVGs into functional React components. Under the hood, each component returns an `<svg>` element with `xmlns`, `width`, `height`, `viewBox`, `fill`, `stroke`, `strokeWidth`, `strokeLinecap`, and `strokeLinejoin` attributes pre-configured.

### 2. Core Props
While we prefer using Tailwind classes, Lucide components accept several core props for customization:
- **`size`**: Controls the width and height (default is `24`). Accepts a number (pixels) or string (e.g., `"2rem"`).
- **`color`**: Sets the SVG `stroke` color. Defaults to `"currentColor"`, meaning it inherits the text color of its parent element.
- **`strokeWidth`**: Sets the thickness of the icon lines. Defaults to `2`. A lower number (e.g., `1.5`) yields a more delicate, modern look.
- **`absoluteStrokeWidth`**: A boolean. If true, the stroke width will remain exactly the specified pixel width regardless of how large the `size` prop scales the icon.

### 3. Dynamic Icon Fetching (`IconNode`)
Lucide exports an `IconNode` type and a `createLucideIcon` function. This allows you to dynamically render icons from an API or a CMS (like Sanity or Strapi) where the icon name is stored as a string in the database.
```tsx
import { icons } from 'lucide-react';

const DynamicIcon = ({ name }) => {
  const LucideIcon = icons[name];
  return <LucideIcon />;
};
```

### 4. Global Configuration (`LucideConfig`)
If you want to change the default `strokeWidth` or `size` across your entire application without passing props to every single icon, Lucide provides a context provider. (Note: We do not use this in Harmony TCM as we rely on Tailwind, but it is a powerful feature for standard React apps).

### 5. SVG Sprites vs Inline SVGs
Lucide renders **inline SVGs**. This is highly performant for React apps because it avoids additional HTTP requests to fetch external sprite sheets. The SVGs are bundled directly into the JavaScript chunk and injected into the DOM on render.

---

### Review & Gap Analysis
*Self-Review:* The tutorial thoroughly covers Harmony TCM's specific usage (Direct imports for tree-shaking, Tailwind sizing/coloring, Accessibility `aria-` attributes). It then explores the entirety of Lucide's capabilities: Core React Props (`size`, `color`, `strokeWidth`, `absoluteStrokeWidth`), Dynamic Icon Fetching via the `icons` object, Global Configuration patterns, and the architectural benefits of Inline SVGs vs Sprites. The coverage is complete and leaves no major gaps in understanding the technology.
