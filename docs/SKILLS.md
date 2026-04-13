# Agent Skills Overview

This directory contains Agent Skills that provide domain-specific expertise, workflows, context, and best practices for developing and maintaining the **Harmony TCM** project. These skills are structured to guide AI agents (like Claude) automatically when relevant.

## Pre-built Project Skills

Each skill document below is formatted with metadata (`name`, `description`), `Instructions`, and `Examples` to enforce consistent development patterns across the project.

- **[React](./skills/react.md)**: Guidelines for building components, using hooks, and ensuring modularity.
- **[TypeScript](./skills/typescript.md)**: Best practices for static typing, interfaces, and compiler configurations.
- **[Tailwind CSS](./skills/tailwind-css.md)**: Workflows for utility-first styling, responsiveness, and layout management.
- **[Framer Motion](./skills/framer-motion.md)**: Instructions for implementing fluid animations and advanced UI interactions.
- **[React Router](./skills/react-router.md)**: Directives for handling SPA routing, scroll restoration, and navigation.
- **[Zustand](./skills/zustand.md)**: Patterns for global state management and state slices.
- **[Vite](./skills/vite.md)**: Rules for local development, production builds, and environment variables.
- **[Lucide React](./skills/lucide-react.md)**: Instructions for implementing scalable vector icons within the UI.

## How to use these skills

When an agent needs to work on a specific part of the Harmony TCM stack, it should read the corresponding skill file via the filesystem to load instructions and best practices into context before generating code.
