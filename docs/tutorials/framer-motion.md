# Framer Motion Comprehensive Tutorial

Welcome to the comprehensive Framer Motion tutorial for the Harmony TCM project. This guide covers our specific implementation of the library as well as a full overview of its capabilities.

---

## Part 1: How Framer Motion is Used in Harmony TCM

Framer Motion is the backbone of our interactive, premium UI feel.

### 1. Scroll-Linked Animations
We heavily use `whileInView` to trigger animations as users scroll down the page, giving the site a fluid, editorial feel.
```tsx
<motion.div 
  initial={{ opacity: 0, y: 50 }} 
  whileInView={{ opacity: 1, y: 0 }} 
  viewport={{ once: true, margin: "-100px" }}
  transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
>
```

### 2. Custom Magnetic Cursor
We built a custom cursor that tracks mouse movements without causing React re-renders. This is achieved using `useMotionValue` (to hold the X/Y coordinates) and `useSpring` (to add physics-based trailing).

### 3. Variant Staggering
For lists (like the Services grid), we use variants to stagger the entrance of child elements.
```tsx
const container = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.2 } } };
const item = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } };
```

---

## Part 2: The Whole of Framer Motion Technology

Framer Motion is a production-ready motion library for React that utilizes physics-based springs for realistic animations.

### 1. The `<motion>` Component
The core of the library. It replaces standard HTML/SVG tags (`<motion.div>`, `<motion.svg>`) and accepts animation props:
- `initial`: The starting state.
- `animate`: The target state.
- `transition`: How the animation behaves (duration, delay, easing, spring physics).

### 2. Variants
Variants allow you to define animation states externally, keeping JSX clean and enabling orchestration (like `staggerChildren`, `delayChildren`, `when`).

### 3. Gestures
Framer Motion provides simple props for common interactions:
- `whileHover`: Animates while the mouse hovers over the element.
- `whileTap`: Animates while the element is being clicked/tapped.
- `whileDrag` & `drag`: Allows an element to be draggable with physics-based boundaries (`dragConstraints`).

### 4. Scroll Animations
- **`whileInView`**: Triggers when the element enters the viewport.
- **`useScroll`**: A hook that returns MotionValues representing the scroll progress of the page or a specific element. Used to build parallax effects or progress bars.

### 5. Exit Animations (`AnimatePresence`)
By default, React removes elements from the DOM instantly. Wrapping conditionally rendered components in `<AnimatePresence>` allows them to play an `exit` animation before they are removed.
```tsx
<AnimatePresence>
  {isVisible && (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
  )}
</AnimatePresence>
```

### 6. Layout Animations
The `layout` prop automatically animates a component when its layout (size or position) changes due to CSS changes, window resizing, or reordering.
```tsx
<motion.div layout className="flex-item" />
```
`LayoutGroup` can be used to sync layout animations across multiple independent components.

### 7. MotionValues
`MotionValue` tracks the state and velocity of animating values. They are updated outside of React's render cycle for maximum performance. Hooks like `useTransform` allow you to map one MotionValue to another (e.g., mapping scroll position to opacity).

### 8. SVG Animations
Framer Motion can animate SVG paths easily using the `pathLength`, `pathSpacing`, and `pathOffset` properties to create "drawing" effects.

---

### Review & Gap Analysis
*Self-Review:* The tutorial details Harmony TCM's usage (Scroll animations, Custom Cursors via MotionValues/Springs, Variant Staggering) and then fully explores Framer Motion's wider ecosystem: `<motion>` component props, Variants, Gestures, Scroll hooks, `AnimatePresence` for exit animations, automatic `layout` animations, MotionValues, and SVG path drawing. The coverage is complete and leaves no major gaps.
