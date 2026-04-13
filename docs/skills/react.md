---
name: harmony-react
description: Guidelines and instructions for building React components, managing state, and structuring UI elements in the Harmony TCM project. Use when modifying or creating React code.
---

# Harmony React Skill

## Instructions

When working with React in the Harmony TCM project, you must follow these guidelines to ensure consistency, performance, and maintainability:

1. **Functional Components:** Always use functional components with React Hooks. Do not use class components.
2. **TypeScript Integration:** Every component must be typed. Define an interface for `Props` at the top of the file if the component accepts any props.
3. **Modularity:** Break down complex UIs into smaller, reusable components. For example, rather than building the entire header inside a page, use the `<Navbar />` component.
4. **State Management:** Use `useState` for local component state. For complex or globally shared state, refer to the [Zustand](./zustand.md) skill instead.
5. **Side Effects:** Use `useEffect` sparingly and always provide a complete dependency array. Clean up event listeners or intervals by returning a cleanup function.
6. **Refs:** Use `useRef` for direct DOM manipulation (e.g., measuring element sizes or interacting with external libraries like Framer Motion).
7. **Semantic HTML:** Return semantic HTML elements (e.g., `<main>`, `<section>`, `<nav>`, `<footer>`) from your components whenever possible to improve accessibility and SEO.

## Examples

### Creating a Basic Component

```tsx
import React from 'react';
import { useLocation } from 'react-router-dom';

interface PageHeaderProps {
  title: string;
  subtitle?: string;
}

export function PageHeader({ title, subtitle }: PageHeaderProps) {
  return (
    <header className="py-12 bg-stone-50">
      <div className="max-w-7xl mx-auto px-6">
        <h1 className="text-4xl md:text-5xl font-serif text-stone-900 tracking-tight">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-4 text-lg text-stone-600 max-w-2xl">
            {subtitle}
          </p>
        )}
      </div>
    </header>
  );
}
```

### Using Hooks for Side Effects

```tsx
import React, { useState, useEffect } from 'react';

export function WindowWidthMonitor() {
  const [width, setWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => setWidth(window.innerWidth);
    
    window.addEventListener('resize', handleResize);
    // Cleanup function
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return <div>Current width: {width}px</div>;
}
```
