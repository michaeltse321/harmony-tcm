---
name: harmony-tailwind
description: Workflows for utility-first styling, responsiveness, and layout management in the Harmony TCM project. Use when designing UI components or modifying styles.
---

# Harmony Tailwind CSS Skill

## Instructions

When working with Tailwind CSS in the Harmony TCM project, you must adhere to the following styling guidelines:

1. **Utility-First Paradigm:** Do not write custom CSS classes in `.css` files unless absolutely necessary (e.g., custom SVGs like `.noise-bg`). Style directly in the component's `className` attribute.
2. **Responsive Design:** Mobile-first is the default. Start with classes for mobile screens, and use the `md:` and `lg:` prefixes to scale up for tablets and desktops (e.g., `text-2xl md:text-4xl lg:text-6xl`).
3. **Color Palette:** Stick to the project's established color theme (e.g., `stone-50`, `stone-900`, `amber-700`). Do not hardcode hex values in the JSX; use Tailwind's predefined semantic colors or extend the `tailwind.config.js` file.
4. **Layout:** Prefer Flexbox (`flex`, `items-center`, `justify-between`) for 1-dimensional layouts, and CSS Grid (`grid`, `grid-cols-1 md:grid-cols-2`) for 2-dimensional grid layouts.
5. **Class Merging:** When building reusable components that accept custom classes via props, use `clsx` and `tailwind-merge` (`twMerge`) to safely combine classes without specificity conflicts.
6. **Typography:** Use the `tracking-tight` or `tracking-tighter` utilities for large headings, and `font-serif` for primary display fonts to match the brand identity.

## Examples

### Responsive Grid Layout

```tsx
export function ServicesGrid() {
  return (
    // Mobile: 1 column, Tablet/Desktop: 3 columns
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 py-12">
      <div className="bg-white p-6 shadow-sm rounded-lg">Service 1</div>
      <div className="bg-white p-6 shadow-sm rounded-lg">Service 2</div>
      <div className="bg-white p-6 shadow-sm rounded-lg">Service 3</div>
    </div>
  );
}
```

### Safe Class Merging Utility

```tsx
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Usage in a Button component
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {}

export function Button({ className, ...props }: ButtonProps) {
  return (
    <button
      className={cn(
        "px-6 py-3 bg-stone-900 text-white rounded-full hover:bg-stone-800 transition-colors",
        className
      )}
      {...props}
    />
  );
}
```
