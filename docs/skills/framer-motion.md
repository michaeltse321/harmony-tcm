---
name: harmony-framer-motion
description: Instructions for implementing fluid animations, page transitions, and advanced UI interactions (like custom cursors) in the Harmony TCM project. Use when adding motion or interactivity.
---

# Harmony Framer Motion Skill

## Instructions

When adding animations to the Harmony TCM project using Framer Motion, follow these guidelines to ensure performance and visual consistency:

1. **Motion Components:** Always use `motion.*` components (e.g., `motion.div`, `motion.h1`) for elements that need to animate.
2. **Variants:** Define reusable animation states outside the component rendering flow using variants. This keeps JSX clean and allows for staggered children animations.
3. **Scroll Animations:** Use `whileInView` for elements that should animate when they enter the viewport. Set `viewport={{ once: true, margin: "-100px" }}` to trigger the animation only once and slightly before the element fully enters the screen.
4. **Easing:** Prefer cubic bezier curves for a smooth, editorial feel (e.g., `ease: [0.22, 1, 0.36, 1]`). Avoid standard linear or simple ease-in/out transitions unless matching a specific design.
5. **Types:** Ensure your easing arrays are strictly typed, or use `as const` to avoid TypeScript errors (`TS2322: Type 'number[]' is not assignable to type 'Easing | Easing[]'`).
6. **Performance:** Only animate `transform` (e.g., `y`, `x`, `scale`) and `opacity`. Avoid animating `height`, `width`, or `top`/`left` properties, as they trigger expensive layout recalculations.

## Examples

### Scroll-Linked Reveal Animation

```tsx
import { motion } from 'framer-motion';

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1] as const // Strict typing for Framer Motion easing
    }
  }
};

export function RevealSection() {
  return (
    <motion.section
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      variants={fadeInUp}
      className="py-24"
    >
      <h2 className="text-4xl">Animated Content</h2>
    </motion.section>
  );
}
```

### Staggered Children Animation

```tsx
import { motion } from 'framer-motion';

const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const item = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

export function StaggeredList() {
  return (
    <motion.ul variants={container} initial="hidden" animate="visible">
      {[1, 2, 3].map(i => (
        <motion.li key={i} variants={item}>
          List Item {i}
        </motion.li>
      ))}
    </motion.ul>
  );
}
```
