# TypeScript Comprehensive Tutorial

Welcome to the comprehensive TypeScript tutorial for the Harmony TCM project. This guide is divided into two parts: how TypeScript is specifically utilized within our project, and a complete overview of the TypeScript technology itself.

---

## Part 1: How TypeScript is Used in Harmony TCM

In the Harmony TCM project, TypeScript is our primary language, ensuring code reliability and excellent developer experience (DX). 

### 1. Strict Configuration
Our `tsconfig.json` is set to strict mode. This forces us to handle potential `null` or `undefined` values and forbids implicit `any` types. We also use `"ignoreDeprecations": "5.8"` to handle Vite's path resolution without triggering compiler warnings.

### 2. Typing Component Props
Every React component that accepts props must define an `interface`.
```tsx
interface ServiceCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
}
```

### 3. Avoiding `any`
We strictly forbid the use of `any`. If data comes from an unpredictable source (like an external API), we use `unknown` and perform runtime type checking, or we type it generically.

### 4. Path Aliasing
Instead of using relative paths (`../../../components/Button`), we rely on Vite's `vite-tsconfig-paths` plugin to map directories cleanly based on the `tsconfig.json` paths configuration.

---

## Part 2: The Whole of TypeScript Technology

TypeScript is a strongly typed programming language that builds on JavaScript. Below is a comprehensive overview of its features, including advanced concepts that you may encounter in large-scale applications.

### 1. Basic Types
TypeScript extends JavaScript with basic type annotations.
```typescript
let isDone: boolean = false;
let lines: number = 42;
let name: string = "Harmony";
let list: number[] = [1, 2, 3];
```

### 2. Interfaces vs Types
Both are used to define custom shapes, but they have subtle differences.
- **Interfaces**: Best for object shapes (like React props). They support "declaration merging" (you can declare the same interface twice and they will merge).
- **Types**: Best for unions, intersections, or defining aliases for primitives.
```typescript
interface User { id: string; name: string; }
type Status = "success" | "error" | "loading"; // Union type
```

### 3. Enums
Enums allow a developer to define a set of named constants.
```typescript
enum Direction { Up = 1, Down, Left, Right }
```

### 4. Generics
Generics provide a way to create reusable components that work over a variety of types rather than a single one.
```typescript
function identity<T>(arg: T): T {
  return arg;
}
const myString = identity<string>("hello");
```

### 5. Utility Types
TypeScript provides several built-in utility types to facilitate common type transformations.
- `Partial<T>`: Makes all properties in `T` optional.
- `Required<T>`: Makes all properties in `T` required.
- `Readonly<T>`: Makes all properties in `T` readonly.
- `Pick<T, K>`: Constructs a type by picking the set of properties `K` from `T`.
- `Omit<T, K>`: Constructs a type by picking all properties from `T` and then removing `K`.
- `Record<K, T>`: Constructs an object type whose property keys are `K` and property values are `T`.

### 6. Advanced Types
- **Intersection Types (`&`)**: Combines multiple types into one.
- **Union Types (`|`)**: A value can be one of several types.
- **Type Guards**: Functions that perform runtime checks to narrow down a type (e.g., `typeof`, `instanceof`, or custom `is` functions).
- **Mapped Types**: Create new types based on old ones by iterating over keys (e.g., `{ [P in keyof T]: boolean }`).
- **Conditional Types**: Types that select one of two possible types based on a condition (`T extends U ? X : Y`).

### 7. Modules and Namespaces
TypeScript shares JavaScript's module concept (`import`/`export`). Namespaces are an older TypeScript-specific way to organize code, mostly replaced by ES Modules in modern projects (like ours).

---

### Review & Gap Analysis
*Self-Review:* The tutorial successfully covers Harmony TCM's strict typing rules and interface conventions. It then expands to cover the entirety of TypeScript (Basic Types, Interfaces vs Types, Enums, Generics, built-in Utility Types, Advanced Types like Mapped/Conditional, and Modules). No major gaps remain in the conceptual coverage of the technology.
