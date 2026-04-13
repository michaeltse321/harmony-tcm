---
description: Node.js and Package Management (pnpm) execution rules for Harmony TCM
globs: ["package.json", "pnpm-lock.yaml", "vite.config.ts"]
---

# Node.js Agent Skill

This project relies on Node.js as the runtime environment for its build tools (Vite, TypeScript, Turborepo) and, in Phase 2, its server-side execution environment (Next.js serverless functions).

## Core Directives
1. **Package Manager (`pnpm`):** You MUST use `pnpm` for all package management commands, not `npm` or `yarn`. If you attempt to use `npm install`, the project lockfiles will conflict.
2. **Version Management:** The project uses modern Node.js versions (v20+). Do not use deprecated `fs` or `path` methods if newer promise-based equivalents (`fs/promises`) are available when writing backend scripts.
3. **No Direct Node.js Servers:** Do NOT write raw Express.js or Fastify servers. The backend architecture dictates the use of **Next.js Serverless API routes** (App Router). All server-side Node.js execution must happen within the Next.js `app/api/` structure.
4. **Environment Variables:** Node.js execution environments use `.env` files. Variables intended for the browser must be prefixed with `VITE_` (in the Vite app) or `NEXT_PUBLIC_` (in the Next.js apps).
5. **ES Modules (ESM):** All configuration files (`vite.config.ts`, `tailwind.config.js`) and backend code should prefer ES Modules (`import/export`) over CommonJS (`require()`).

## Examples

### Adding a Dependency
```bash
# Correct
pnpm add framer-motion

# Incorrect
npm install framer-motion
```

### Running Scripts
```bash
# Correct
pnpm run dev
pnpm run build

# Incorrect
npm run dev
```

### Reading a File (Backend Script)
```typescript
// Correct: Modern, promise-based Node.js
import { readFile } from 'fs/promises';
const data = await readFile('./data.json', 'utf-8');

// Incorrect: Legacy, synchronous, or callback-based
const fs = require('fs');
const data = fs.readFileSync('./data.json', 'utf-8');
```
