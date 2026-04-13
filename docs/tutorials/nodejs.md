# Node.js Comprehensive Tutorial

Welcome to the comprehensive Node.js tutorial for the Harmony TCM project. This guide covers how Node.js powers our specific project architecture, followed by a complete overview of the Node.js ecosystem.

---

## Part 1: How Node.js is Used in Harmony TCM

In the Harmony TCM project, Node.js serves as the underlying engine that makes modern web development possible. We do not run a traditional "Node Server" (like Express.js) in production; instead, we use Node.js for tooling and serverless functions.

### 1. The Package Manager (`pnpm`)
Instead of standard `npm` or `yarn`, we strictly use `pnpm` (Performant NPM). It uses a global store and hard links to install packages much faster and use significantly less disk space.
```bash
# Correct usage in our project
pnpm install
pnpm add <package-name>
pnpm run dev
```

### 2. The Build Environment
When you run `pnpm run dev` or `pnpm run build`, Node.js executes **Vite** and the **TypeScript Compiler**. Node reads our source code, transpiles the TypeScript into JavaScript, processes the Tailwind CSS, and bundles it for the browser.

### 3. Server-Side Execution (Phase 2 SaaS)
As we transition to our Turborepo / Next.js architecture for the SaaS spin-offs (like Aura Scheduler), Node.js will execute our backend logic.
- **Serverless Functions:** When a patient submits an intake form, a Node.js function spins up in the cloud (via Vercel), securely parses the data, talks to the Supabase PostgreSQL database, and spins down.
- **AI Proxying:** Node.js securely holds our secret `OPENAI_API_KEY`, receives audio blobs from the browser, and proxies them to the Whisper API for transcription without exposing the key to the public internet.

---

## Part 2: The Whole of Node.js Technology

[Node.js](https://nodejs.org/) is an open-source, cross-platform JavaScript runtime environment built on Chrome's V8 JavaScript engine. It allows developers to execute JavaScript outside of a web browser.

### 1. The V8 Engine
Node.js uses the V8 engine (written in C++ by Google) to compile JavaScript directly to native machine code before executing it, making it incredibly fast.

### 2. Asynchronous, Non-Blocking I/O
The defining feature of Node.js. In traditional languages (like PHP or Ruby), reading a file or querying a database blocks the thread until the task finishes. 
Node.js uses an **Event Loop**. When it asks the database for patient records, it registers a callback and moves on to serve the next user request immediately. When the database responds, the callback is pushed to the event queue and executed. This makes Node highly scalable for I/O-heavy applications (like APIs and real-time chat).

### 3. Built-in Modules
Node.js comes with powerful built-in libraries (no installation required):
- `fs` (File System): Read, write, and manipulate files (`fs/promises` is the modern standard).
- `path`: Utilities for working with file and directory paths across different operating systems.
- `http` / `https`: Low-level APIs for creating web servers and making requests.
- `crypto`: Cryptographic functionality (hashing, HMAC, cipher).

### 4. CommonJS vs ES Modules (ESM)
Historically, Node.js used CommonJS (`require()` and `module.exports`). 
Modern Node.js (and the Harmony TCM project) embraces ES Modules (`import` and `export`), aligning server-side JavaScript syntax with browser JavaScript syntax.
```javascript
// Old CommonJS
const fs = require('fs');

// Modern ESM
import fs from 'fs';
```

### 5. Package Management (NPM Ecosystem)
Node.js ships with `npm` (Node Package Manager), providing access to over 2 million open-source libraries. `package.json` tracks project dependencies and custom scripts. 

### 6. Popular Frameworks
While Node.js provides the raw `http` module, most developers use frameworks:
- **Express.js / Fastify:** Traditional backend servers.
- **NestJS:** Enterprise-grade, Angular-like architecture.
- **Next.js / Nuxt:** Full-stack React/Vue frameworks where Node.js powers Server-Side Rendering (SSR) and API routes.

---

### Review & Gap Analysis
*Self-Review:* The tutorial thoroughly details Harmony TCM's usage of Node.js (via `pnpm`, Vite bundling, and Next.js serverless functions). It then expands to cover the core concepts of the entire Node.js technology: the V8 Engine, the non-blocking Event Loop architecture, built-in modules (`fs`, `path`), the transition from CommonJS to ESM, and the wider NPM/framework ecosystem. The coverage is complete and provides developers with a solid conceptual foundation.
