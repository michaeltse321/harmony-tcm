---
name: harmony-lucide
description: Instructions for implementing scalable vector icons within the UI using Lucide React in the Harmony TCM project. Use when adding icons to buttons, menus, or content blocks.
---

# Harmony Lucide React Skill

## Instructions

When adding visual iconography to the Harmony TCM project, use the Lucide React library. Adhere to these guidelines to maintain visual consistency:

1. **Imports:** Always import specific icons directly from `lucide-react`.
2. **Sizing:** Instead of using fixed width and height attributes inline, utilize Tailwind CSS classes via the `className` prop (`w-5 h-5`) so the icon scales responsively alongside the text it accompanies.
3. **Stroke Width:** The default stroke width for Lucide is `2`. Maintain this default across the application for consistency, unless a specific design calls for a thicker or thinner line.
4. **Coloring:** Use the `text-{color}` Tailwind classes on the parent container or directly on the icon component to color the stroke. Do not hardcode the `color` prop.
5. **Accessibility:** If the icon is decorative, use `aria-hidden="true"`. If the icon stands alone (e.g., a menu button without text), provide an `aria-label` on the parent button.

## Examples

### Responsive Icon Styling

```tsx
import { ArrowRight, Leaf } from 'lucide-react';

export function FeatureCard() {
  return (
    <div className="flex flex-col items-start">
      {/* 
        Styling the icon using Tailwind classes 
        for responsive sizing and coloring 
      */}
      <div className="p-3 bg-amber-100 text-amber-700 rounded-full mb-4">
        <Leaf className="w-6 h-6 md:w-8 md:h-8" aria-hidden="true" />
      </div>
      
      <h3 className="text-xl font-medium">Natural Healing</h3>
      
      <button 
        className="mt-4 flex items-center text-amber-700 hover:text-amber-800"
        aria-label="Learn more about natural healing"
      >
        Learn more
        <ArrowRight className="ml-2 w-4 h-4" aria-hidden="true" />
      </button>
    </div>
  );
}
```

### Menu Toggle Button

```tsx
import { Menu, X } from 'lucide-react';

interface MenuToggleProps {
  isOpen: boolean;
  onToggle: () => void;
}

export function MenuToggle({ isOpen, onToggle }: MenuToggleProps) {
  return (
    <button 
      onClick={onToggle}
      className="p-2 text-stone-900"
      aria-label={isOpen ? "Close menu" : "Open menu"}
    >
      {isOpen ? (
        <X className="w-6 h-6" aria-hidden="true" />
      ) : (
        <Menu className="w-6 h-6" aria-hidden="true" />
      )}
    </button>
  );
}
```
