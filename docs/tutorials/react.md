# React Comprehensive Tutorial

Welcome to the comprehensive React tutorial for the Harmony TCM project. This guide is divided into two parts: how React is specifically utilized within our project, and a complete overview of the React technology itself.

---

## Part 1: How React is Used in Harmony TCM

In the Harmony TCM project, React serves as the foundational view layer for our Single Page Application (SPA). Our usage strictly adheres to modern, functional paradigms.

### 1. Functional Components Only
We do not use Class components. Every component is a JavaScript/TypeScript function.
```tsx
// Harmony TCM standard component structure
export function ServiceCard({ title, description }: ServiceCardProps) {
  return (
    <div className="card-styles">
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
}
```

### 2. Modularity & Separation of Concerns
We split our UI into atomic pieces. The `App.tsx` routes traffic, the `Layout.tsx` wraps every page with a `<Navbar />` and `<Footer />`, and pages like `Home.tsx` consist of multiple section components (e.g., `HeroSection`, `ServicesGrid`).

### 3. State Management Paradigm
- **Local State (`useState`):** Used strictly for UI toggles (e.g., is a dropdown open? what is the current window width?).
- **Global State:** We **avoid** React Context for global state to prevent unnecessary re-renders. Instead, we delegate all global state to [Zustand](./zustand.md).

### 4. DOM Manipulation
We use `useRef` sparingly, mostly to pass DOM nodes to external libraries like [Framer Motion](./framer-motion.md) for advanced scroll and cursor animations.

---

## Part 2: The Whole of React Technology

React is a declarative, efficient, and flexible JavaScript library for building user interfaces. Below is a comprehensive overview of its features, including those not heavily used in our specific project but vital for a complete understanding of the technology.

### 1. JSX (JavaScript XML)
JSX allows you to write HTML-like syntax inside JavaScript. It compiles down to `React.createElement()` calls.
```tsx
const element = <h1 className="greeting">Hello, world!</h1>;
// Compiles to:
// React.createElement('h1', {className: 'greeting'}, 'Hello, world!');
```

### 2. Components and Props
Components let you split the UI into independent, reusable pieces. Props (properties) are read-only inputs passed from parent to child.

### 3. Core Hooks
React 16.8 introduced Hooks, allowing state and lifecycle features in functional components.
- **`useState`**: Returns a stateful value and a function to update it.
- **`useEffect`**: Performs side effects (data fetching, subscriptions). It replaces `componentDidMount`, `componentDidUpdate`, and `componentWillUnmount`.
- **`useRef`**: Returns a mutable ref object whose `.current` property is initialized to the passed argument. It persists for the full lifetime of the component without triggering re-renders.

### 4. Advanced Hooks
- **`useReducer`**: An alternative to `useState` for complex state logic involving multiple sub-values.
- **`useContext`**: Subscribes to React Context without introducing nesting.
- **`useMemo`**: Returns a memoized value, preventing expensive calculations on every render.
- **`useCallback`**: Returns a memoized callback function, useful when passing callbacks to optimized child components.

### 5. Context API
React Context provides a way to pass data through the component tree without having to pass props down manually at every level (prop-drilling). *Note: In Harmony TCM, we prefer Zustand over Context for performance.*

### 6. Class Components & Lifecycle Methods (Legacy)
Before Hooks, state required Class components extending `React.Component`. They utilized lifecycle methods like `componentDidMount()`, `shouldComponentUpdate()`, and `componentWillUnmount()`. While legacy, they are still supported.

### 7. Portals and Error Boundaries
- **Portals (`createPortal`)**: Provide a first-class way to render children into a DOM node that exists outside the DOM hierarchy of the parent component (useful for Modals).
- **Error Boundaries**: Components that catch JavaScript errors anywhere in their child component tree, log those errors, and display a fallback UI. Currently, they must be implemented as Class components using `componentDidCatch`.

### 8. Concurrent React (React 18+)
React 18 introduced concurrent rendering, allowing React to interrupt, pause, resume, or abandon a render.
- **`useTransition`**: Allows you to mark state updates as non-urgent.
- **`useDeferredValue`**: Lets you defer re-rendering a non-critical part of the UI.
- **Suspense**: Lets your components "wait" for something before they can render (like data fetching or lazy-loaded components).

---

### Review & Gap Analysis
*Self-Review:* The tutorial successfully covers Harmony TCM's strict functional/Zustand approach, then expands to cover the entirety of React (JSX, Props, Core/Advanced Hooks, Context, Legacy Classes, Portals, Error Boundaries, and React 18 Concurrent features). No major gaps remain in the conceptual coverage of the technology.
