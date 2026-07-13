# Module 1: Core Foundation & UI System

This document outlines the codebase features, components, and testing suite configured for **Module 1**.

---

## 1. Scope & Objective

Module 1 sets up the technical foundation for the MunroeYathra application, ensuring routing, styling, global layout templates, and automated testing are configured correctly from the start.

---

## 2. Configured Files & Scripts

- **`package.json`**: Defins the project metadata and core production/testing scripts:
  - `npm run dev`: Starts the local Vite preview server.
  - `npm run test`: Executes Vitest tests.
  - `npm run test:coverage`: Analyzes and reports files' test code coverage.
- **`vite.config.js`**: Integrates Vite plugins and configures Vitest setup parameters (e.g. DOM tests environment selection, coverage filters).
- **`src/setupTests.js`**: Connects Jest DOM assertions to the test environment, mocking window events (`scrollTo`, `IntersectionObserver`) that the browser DOM emulator doesn't run natively.

---

## 3. Global Styling Setup

- **`src/index.css`**: Defines CSS custom properties (variables) for the design system (greens, teals, sand, creams), font mappings (`Inter`, `Outfit`), and standard global selectors (buttons, container bounds).
- **`src/App.css`**: Configures wrapper margins, ensuring pages do not overlap the fixed top navigation bar.
- **`src/responsive.css`**: Sets media query viewport thresholds for text sizing and flex layouts to achieve mobile responsiveness.

---

## 4. Components Documentation

### Navbar (`src/components/Navbar.jsx`)
- **Aesthetic**: Modern white glassmorphism overlay on scroll, green branding with custom Lucide Compass emblem.
- **Features**:
  - Automatically turns semi-opaque and blurry when the user scrolls past 20px of Y-axis offsets.
  - Full-screen slide-down menu overlay on mobile screen widths.
  - NavLink tags automatically assign `.active` styles to show the user which page they are visiting.

### Footer (`src/components/Footer.jsx`)
- **Aesthetic**: Deep charcoal green backdrop with warm gold headings and teal icons.
- **Features**:
  - Divided into 4 layout blocks: brand tagline, page directory links, list of tourism activities, and contact card.
  - Interactive email subscriber form with simulated state tracking (automatically resets success messages after 5 seconds).

### SEO (`src/components/SEO.jsx`)
- **Features**:
  - Headless component that modifies `document.title` and updates/inserts `<meta name="description">` tags on viewport changes, keeping routing crawlable for search engines.

### ScrollToTop (`src/components/ScrollToTop.jsx`)
- **Features**:
  - Detects path modifications via React Router's location hooks and scrolls window views back to `(0, 0)` coordinates.

---

## 5. Testing & Verification

We use **Vitest** and **React Testing Library** to maintain high-quality guarantees.

### Implemented Unit Tests:
1. **`Navbar.test.jsx`**:
   - Confirms brand and routing links are visible.
   - Asserts window scrolls change Navbar background classes.
   - Verifies clicking menu toggle opens and closes mobile layouts.
   - Asserts clicking any link automatically shuts the mobile overlay.
2. **`Footer.test.jsx`**:
   - Asserts brand, text, and column layout nodes render properly.
   - Verifies typing an email and hitting submit triggers the subscription notification.
   - Asserts timer ticks clear success messages.
   - Verifies empty spaces do not trigger sign-ups.
3. **`SEO.test.jsx`**:
   - Confirms tab title changes.
   - Verifies creation of description tags, and updates existing meta properties.
4. **`ScrollToTop.test.jsx`**:
   - Asserts initial renders run `window.scrollTo`.
   - Verifies route path updates execute subsequent scroll resets.
5. **`App.test.jsx`**:
   - Asserts base App renders layout structures.
   - Verifies that URL paths load corresponding pages and fallback routes redirect to `/`.
