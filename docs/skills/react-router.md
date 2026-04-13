---
name: harmony-react-router
description: Directives for handling Single Page Application (SPA) routing, scroll restoration, and navigation within the Harmony TCM project. Use when adding new pages or modifying navigation links.
---

# Harmony React Router Skill

## Instructions

When working with navigation and routing in the Harmony TCM project using React Router DOM, follow these guidelines:

1. **Routing Setup:** All routes must be defined within the main `<Routes>` block in the `App.tsx` or root component. Wrap the application in `<BrowserRouter>`.
2. **Navigation Links:** Always use the `<Link>` or `<NavLink>` components from `react-router-dom` instead of standard `<a>` tags to prevent full page reloads.
3. **Scroll Restoration:** By default, SPAs do not reset the scroll position when navigating between routes. You must include a `<ScrollToTop />` utility component inside the `<BrowserRouter>` or use React Router's built-in `<ScrollRestoration />` (if using Data Routers) to ensure pages load at the top.
4. **Active States:** Use `useLocation` to determine the current active path and apply conditional styling to navigation elements (e.g., highlighting the active link in the Navbar).
5. **Deployment Considerations:** Ensure `vercel.json` and `public/_redirects` are configured to catch all routes and redirect them to `index.html`, as SPAs rely on client-side routing.

## Examples

### Scroll Restoration Component

```tsx
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}
```

### Active Link Styling

```tsx
import { Link, useLocation } from 'react-router-dom';
import { cn } from '../utils'; // Assume a tailwind-merge utility

export function NavLink({ to, children }: { to: string; children: React.ReactNode }) {
  const location = useLocation();
  const isActive = location.pathname === to;

  return (
    <Link
      to={to}
      className={cn(
        "text-sm font-medium transition-colors hover:text-stone-900",
        isActive ? "text-stone-900 border-b-2 border-stone-900 pb-1" : "text-stone-500"
      )}
    >
      {children}
    </Link>
  );
}
```

### Basic Router Setup

```tsx
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Home } from './pages/Home';
import { About } from './pages/About';
import { Layout } from './components/Layout';
import { ScrollToTop } from './components/ScrollToTop';

export function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
```
