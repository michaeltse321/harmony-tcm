---
name: harmony-vite
description: Rules and commands for local development, production builds, and environment variable handling using Vite in the Harmony TCM project.
---

# Harmony Vite Skill

## Instructions

When working with build tools and running the Harmony TCM project, use Vite commands and best practices:

1. **Development Server:** Use `npm run dev` or `pnpm run dev` to start the local Vite development server. This provides instant Hot Module Replacement (HMR).
2. **Build and Type Checking:** Always run `npm run build` or `pnpm run build` to generate the production build. Note that the build script runs `tsc -b` first to strictly check for TypeScript errors before compiling assets.
3. **Environment Variables:** Define environment variables in `.env` files. Variables that must be exposed to the client (like API endpoints) MUST be prefixed with `VITE_` (e.g., `VITE_API_URL`).
4. **Accessing Env Vars:** Access environment variables in the code using `import.meta.env.VITE_VAR_NAME` rather than `process.env`.
5. **Path Aliasing:** Do not configure path mapping using TypeScript's `baseUrl`. Instead, rely on Vite's `vite-tsconfig-paths` plugin to sync your TypeScript paths automatically with Vite's resolver.

## Examples

### Accessing Environment Variables

```typescript
// Good - Accessing a Vite environment variable
const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3000';

// Bad - Do not use process.env in Vite client-side code
// const apiUrl = process.env.API_URL; 
```

### Vite Configuration Snippet

```typescript
// vite.config.ts
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tsconfigPaths from 'vite-tsconfig-paths';

export default defineConfig({
  plugins: [
    react(),
    tsconfigPaths() // Automatically resolves tsconfig paths
  ],
  server: {
    port: 5173,
    open: true
  },
  build: {
    outDir: 'dist',
    sourcemap: true
  }
});
```
