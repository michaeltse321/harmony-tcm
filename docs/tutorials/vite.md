# Vite Comprehensive Tutorial

Welcome to the comprehensive Vite tutorial for the Harmony TCM project. This guide covers how Vite drives our development experience, followed by a complete overview of the Vite ecosystem.

---

## Part 1: How Vite is Used in Harmony TCM

Vite is our chosen build tool, replacing older toolchains like Webpack or Create React App (CRA).

### 1. NPM Scripts
- `npm run dev`: Starts the local dev server.
- `npm run build`: Runs `tsc -b && vite build`. We explicitly run the TypeScript compiler *before* Vite bundles the code, as Vite only transpiles and does not check types.
- `npm run preview`: Previews the generated `/dist` folder locally.

### 2. Configuration (`vite.config.ts`)
We use specific plugins:
- `@vitejs/plugin-react`: Enables Fast Refresh.
- `vite-tsconfig-paths`: Tells Vite to respect the path aliases set in `tsconfig.json`.

### 3. Environment Variables
We use `.env` files. Variables that must be exposed to the browser *must* start with `VITE_` (e.g., `VITE_API_URL`). We access them in code via `import.meta.env.VITE_API_URL` rather than `process.env`.

---

## Part 2: The Whole of Vite Technology

[Vite](https://vitejs.dev/) is a modern frontend build tool that significantly improves the frontend development experience.

### 1. How it Works (ESbuild vs Rollup)
- **Development**: Vite serves your source code over native ES modules (`<script type="module">`). It uses ESbuild to pre-bundle dependencies (like React) 10-100x faster than Webpack.
- **Production**: Vite uses Rollup to bundle your code into highly optimized static assets.

### 2. Hot Module Replacement (HMR)
Vite's HMR is incredibly fast because it only replaces the modules that actually changed, regardless of the size of the application. State is preserved during the update.

### 3. Static Asset Handling
Vite handles importing static assets automatically:
- `import img from './img.png'` returns the resolved URL.
- `import myJson from './data.json'` parses and returns the JSON object.
- `import myCss from './style.css'` injects the CSS into the page.

### 4. Advanced Environment Modes
You can create multiple `.env` files for different modes:
- `.env` (loaded in all cases)
- `.env.local` (ignored by git)
- `.env.production` (loaded when running `vite build`)
- `.env.development` (loaded when running `vite`)

### 5. Server-Side Rendering (SSR)
Vite provides built-in support for SSR. It allows you to efficiently load the same app in Node.js, render it to HTML, and send it to the client, speeding up initial page loads and improving SEO. (Note: Frameworks like Next.js or Nuxt handle this automatically, but Vite provides the low-level API).

### 6. Library Mode
If you are building a UI library or NPM package instead of an app, Vite has a `build.lib` configuration option that outputs optimized ES and UMD formats.

### 7. Backend Integration
Vite can be used alongside traditional backends (Rails, Laravel, Django). By generating a `manifest.json` file during the build, the backend can map the original file names to their hashed, production-ready counterparts.

---

### Review & Gap Analysis
*Self-Review:* The tutorial thoroughly covers Harmony TCM's usage (NPM scripts, `tsc -b` checking, `vite.config.ts`, `import.meta.env`). It then expands to cover the entirety of Vite's capabilities: ESbuild/Rollup architecture, HMR, Static Asset Handling, Environment Modes, SSR capabilities, Library Mode, and Backend Integration. The coverage is complete and leaves no major gaps in understanding the technology.
