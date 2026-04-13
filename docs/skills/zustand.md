---
name: harmony-zustand
description: Patterns for global state management and state slices using Zustand in the Harmony TCM project. Use when handling complex, shared state across multiple components.
---

# Harmony Zustand Skill

## Instructions

When managing global or shared state in the Harmony TCM project, use Zustand instead of React Context or Redux. Follow these best practices:

1. **State Slices:** Create separate Zustand stores for distinct domains of your application (e.g., `useUserStore`, `useCartStore`, `useUISettingsStore`). Do not put the entire app state into a single monolithic store.
2. **TypeScript Integration:** Always define an `interface` for your store's state and actions. Pass this interface as a generic type to the `create` function.
3. **Actions alongside State:** Define your state mutations (actions) within the same store definition. Avoid exporting setter functions directly; instead, export semantic actions (e.g., `toggleMenu()`, `setLanguage()`).
4. **Selective Rendering:** When consuming state in components, select only the properties you need to prevent unnecessary re-renders. Avoid destructuring the entire store (`const store = useStore()`).
5. **Immutability:** Do not mutate state directly. Zustand uses an immutable state model under the hood; always return a new object or use a library like Immer if dealing with deeply nested state.

## Examples

### Creating a Store

```tsx
import { create } from 'zustand';

// Define the interface for the store
interface UIStore {
  isMobileMenuOpen: boolean;
  activeModal: string | null;
  toggleMobileMenu: () => void;
  openModal: (modalId: string) => void;
  closeModal: () => void;
}

// Create the store
export const useUIStore = create<UIStore>((set) => ({
  isMobileMenuOpen: false,
  activeModal: null,
  
  toggleMobileMenu: () => set((state) => ({ 
    isMobileMenuOpen: !state.isMobileMenuOpen 
  })),
  
  openModal: (modalId) => set({ activeModal: modalId }),
  
  closeModal: () => set({ activeModal: null })
}));
```

### Consuming the Store in a Component

```tsx
import React from 'react';
import { useUIStore } from '../store/uiStore';

export function Navbar() {
  // Select ONLY what you need to prevent unnecessary re-renders
  const isMobileMenuOpen = useUIStore((state) => state.isMobileMenuOpen);
  const toggleMobileMenu = useUIStore((state) => state.toggleMobileMenu);

  return (
    <nav>
      {/* ... logo ... */}
      
      <button onClick={toggleMobileMenu}>
        {isMobileMenuOpen ? 'Close Menu' : 'Open Menu'}
      </button>

      {isMobileMenuOpen && (
        <div className="mobile-menu">...</div>
      )}
    </nav>
  );
}
```
