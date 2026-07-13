# Module 3: About, Activities, & Gallery Pages

This document outlines the codebase features, components, and testing suite configured for **Module 3**.

---

## 1. Scope & Objective

Module 3 expands the available pages of the website to describe our values and heritage, present local activities, and showcase photography of Munroe Island in a searchable, filtered media grid.

---

## 2. Components & Pages Documentation

### About Page (`src/pages/About.jsx`)
- **Features**:
  - Narrative on the heritage of Munroe Island.
  - Three core pillars: Eco-tourism first, Local empowerment, and Cultural integrity.
  - Radial overlays and animations utilizing Framer Motion.

### Activities Page (`src/pages/Activities.jsx`)
- **Features**:
  - Displays canoe cruises, kayaking adventures, bird watching, village walks, and traditional fishing excursions.
  - Highlights difficulty labels and duration requirements for each experience.
  - Action buttons link travelers directly to the Booking portal (`/book`).

### Gallery Page (`src/pages/Gallery.jsx`)
- **Features**:
  - Category filters to separate photos by canoeing, kayaking, village life, or sunsets.
  - Layout transition animations using Framer Motion's `layout` attributes.
  - Hover triggers displaying caption summaries and launchers for the Lightbox popup viewer.

### Lightbox Component (`src/components/Lightbox.jsx`)
- **Features**:
  - Image expansion overlay styled with glassmorphism backdrops.
  - Handles next and previous controls with automatic circular index wrapping.
  - Supports keyboard shortcuts: **Escape** to close, **ArrowRight** to slide next, and **ArrowLeft** to slide previous.
  - Incorporates `e.stopPropagation()` on button nodes to prevent click bubbling.

---

## 3. Testing & Verification

We expanded the unit test suites to assert routing structures and interactions:
1. **`About.test.jsx`**: Verify that titles, heritage paragraphs, and all three philosophy cards render correctly.
2. **`Activities.test.jsx`**: Asserts details, duration labels, difficulty metadata, and booking link directories map correctly.
3. **`Lightbox.test.jsx`**: Asserts click events, onClose callbacks, circular indices update correctly, caption text fallbacks, and Arrow/Escape keyboard key binds.
4. **`Gallery.test.jsx`**: Asserts tab selection category filters and open/close clicks trigger the lightbox layout properly.
5. **`App.test.jsx`**: Added integration route testing for `/activities` and verified that `/gallery` asserts against its `'Media Gallery'` heading.

All 48 tests pass cleanly with **100% total statement, line, and branch coverage**.
