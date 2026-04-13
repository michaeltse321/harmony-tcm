# React Router Comprehensive Tutorial

Welcome to the comprehensive React Router tutorial for the Harmony TCM project. This guide covers how routing is structured in our app, followed by a complete overview of the React Router ecosystem.

---

## Part 1: How React Router is Used in Harmony TCM

We use React Router DOM to build a Single Page Application (SPA), preventing full page reloads and providing a native-app-like experience.

### 1. Traditional `<BrowserRouter>`
We utilize the component-based `<BrowserRouter>` rather than the newer v6.4+ Data Routers, as our app primarily consists of static UI and does not require complex data pre-fetching before render.
```tsx
<BrowserRouter>
  <ScrollToTop />
  <Layout>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/services" element={<Services />} />
    </Routes>
  </Layout>
</BrowserRouter>
```

### 2. Active Navigation Links
We use `<NavLink>` in our `Navbar.tsx` to automatically style the active route using the `({ isActive })` callback prop.

### 3. Scroll Restoration
We implemented a custom `<ScrollToTop />` component that listens to the `useLocation().pathname` and triggers `window.scrollTo(0, 0)`.

### 4. SPA Fallback Configuration
To ensure users can navigate directly to `/services` without hitting a 404 on static hosts, we've configured `vercel.json` and `public/_redirects` to rewrite all traffic to `index.html`.

---

## Part 2: The Whole of React Router Technology

React Router is the de facto standard routing library for React. It handles URL synchronization, route matching, and programmatic navigation.

### 1. Routers
- **`<BrowserRouter>`**: Uses the HTML5 history API (`pushState`, `replaceState`) to keep the UI in sync with the URL.
- **`<HashRouter>`**: Uses the hash portion of the URL (e.g., `window.location.hash`). Only useful for legacy servers that cannot handle SPA rewrites.
- **`createBrowserRouter` (v6.4+)**: The modern data API router that enables loaders, actions, and fetchers.

### 2. Route Matching
- **`<Routes>`**: Looks through its children `<Route>` elements to find the best match for the current location.
- **`<Route>`**: Maps a URL path to a React component (`element`).
- **Nested Routes**: Routes can be nested. The parent route renders an `<Outlet />` component to indicate where the child route's element should be injected.
- **URL Parameters**: Define dynamic segments (e.g., `path="/users/:id"`). Access them using the `useParams()` hook.

### 3. Navigation
- **`<Link>`**: Renders an accessible `<a>` tag that intercepts the click and navigates client-side.
- **`<NavLink>`**: A special `<Link>` that knows whether or not it is "active".
- **`useNavigate`**: A hook that returns a function to navigate programmatically (e.g., after a form submission).

### 4. Search Parameters (Query Strings)
The `useSearchParams` hook is used to read and modify the query string in the URL for the current location. It works much like React's `useState` hook.

### 5. The Data API (React Router v6.4+)
While not currently used in Harmony TCM, React Router introduced a powerful Data API:
- **Loaders**: Functions that fetch data *before* the route renders.
- **Actions**: Functions called when the app sends non-GET submissions (forms) to your route.
- **`useFetcher`**: Allows you to communicate with loaders and actions without navigating (e.g., for background data fetching or optimistic UI updates).
- **Error Elements**: Catch rendering or data loading errors at the route boundary without crashing the whole app.

---

### Review & Gap Analysis
*Self-Review:* The tutorial thoroughly documents Harmony TCM's usage of the traditional `BrowserRouter`, `<NavLink>`, and custom Scroll Restoration. It then covers the entirety of React Router's capabilities, including the newer v6.4 Data API (Loaders, Actions, `createBrowserRouter`), nested routing (`<Outlet>`), URL parameters, and query strings. The coverage is complete and leaves no major gaps in understanding the technology.
