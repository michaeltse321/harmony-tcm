---
name: harmony-typescript
description: Best practices for static typing, interfaces, and compiler configurations in the Harmony TCM project. Use when adding new types or configuring the TypeScript compiler.
---

# Harmony TypeScript Skill

## Instructions

When working with TypeScript in the Harmony TCM project, you must follow these guidelines to enforce strict typing and maintain codebase health:

1. **Strict Mode:** TypeScript should always run in strict mode (`"strict": true` in `tsconfig.json`).
2. **Explicit Interfaces:** Define `interface` structures for all React component props, API responses, and shared data objects. Prefer `interface` over `type` for object shapes to allow declaration merging and better IDE performance.
3. **Avoid `any`:** Never use the `any` type. Use `unknown` if the type is truly unknown, or use generics (`<T>`) for reusable utilities.
4. **Exporting Types:** Keep component-specific interfaces in the same file as the component. For shared types (like user profiles or API structures), export them from a central `src/types/` directory.
5. **No Deprecated Compiler Options:** Do not use `baseUrl` for path mapping in `tsconfig.json` (it is deprecated in TS 5.8+). Use `paths` or Vite's alias resolution instead.
6. **Return Types:** Explicitly declare return types for custom hooks and complex utility functions.

## Examples

### Defining Component Props

```tsx
// Prefer interfaces for component props
interface ServiceCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  price?: number; // Optional property
}

export function ServiceCard({ title, description, icon, price }: ServiceCardProps) {
  return (
    <div className="p-6 border rounded-xl">
      {icon}
      <h3 className="text-xl font-medium">{title}</h3>
      <p>{description}</p>
      {price && <span>${price}</span>}
    </div>
  );
}
```

### Using Generics for Utility Functions

```typescript
// A generic function that takes an array of any type and returns the first element
export function getFirstElement<T>(arr: T[]): T | undefined {
  return arr.length > 0 ? arr[0] : undefined;
}

// Usage:
const firstString = getFirstElement<string>(['a', 'b', 'c']);
```
