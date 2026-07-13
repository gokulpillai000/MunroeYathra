# Implementation Plan - MunroeYathra Tourism Website

This implementation plan divides the development of the MunroeYathra website into 6 sequential modules. Each module contains specific documentation and verification procedures (including unit tests targeting 100% code coverage).

---

## Project Architecture & Design System

The application is structured as a React Single-Page Application (SPA) inside Vite, conforming to the template in [project_skeleton.md](file:///c:/Desktop/Netwokzsystems/MunroeYathra/project_skeleton.md).

### Directory Layout
```text
├── package.json                  # Dependencies & test script configuration
├── vite.config.js                # Vite build and Vitest configurations
├── index.html                    # Root HTML document shell
├── public/                       # Static public assets (icons, maps, background images)
└── src/
    ├── App.css                   # General layout styles
    ├── App.jsx                   # Router configurations and app entry layout
    ├── index.css                 # Base design system (colors, typography variables, resets)
    ├── main.jsx                  # React DOM bootstrap
    ├── responsive.css            # Media queries for responsiveness
    ├── assets/                   # SVG icons and logos
    ├── components/               # Shared & reusable components (Navbar, Footer, SEO, ScrollToTop)
    ├── data/                     # Local data files (packages, blog posts)
    ├── pages/                    # Routed page views (Home, About, Packages, Details, Gallery, Contact, BookNow, Admin)
    ├── utils/                    # Helper services and local database simulation (localStorage)
    └── __tests__/                # Component and unit tests
```

### Design System (Nature-Inspired Color Palette)
We will use vanilla CSS variables located in `src/index.css` to govern aesthetics:
- **Primary**: Forest Jungle Green (`#1B4332`) - Represents the lush flora of Munroe Island.
- **Secondary**: Backwater Teal/Blue (`#0A9396`) - Captures the calm rivers and canals.
- **Accent**: Warm Sand Gold (`#EE9B00` / `#E9D8A6`) - Used for highlights, CTA buttons, and pricing indicators.
- **Neutral Light**: Soft Cream Cream (`#F8F9FA` / `#F4F1DE`) - Warm, modern base background.
- **Neutral Dark**: Deep Charcoal (`#212529` / `#081C15`) - Clean typography color.
- **Typography**: `Inter` font family (from Google Fonts).

---

## 6-Module Split

### Module 1: Core Foundation & UI System
- **Scope**: Core project setup, styling configuration, routing wrapper, shared shell components (Navbar, Footer, SEO, ScrollToTop), and test runner setup (Vitest + React Testing Library).
- **Target Files**:
  - `package.json`
  - `vite.config.js`
  - `src/index.css`, `src/App.css`, `src/responsive.css`
  - `src/App.jsx`, `src/main.jsx`
  - `src/components/Navbar.jsx`, `src/components/Navbar.css`
  - `src/components/Footer.jsx`, `src/components/Footer.css`
  - `src/components/SEO.jsx`
  - `src/components/ScrollToTop.jsx`
  - `src/setupTests.js` (for Vitest environment configuration)

### Module 2: Landing Page (Home Page)
- **Scope**: Main landing page with animated hero, featured tours preview, FAQ accordions, testimonials list, interactive map visualizer.
- **Target Files**:
  - `src/pages/Home.jsx`, `src/pages/Home.css`
  - `src/components/Hero.jsx`, `src/components/Hero.css`
  - `src/components/FeaturedPackages.jsx`, `src/components/FeaturedPackages.css`
  - `src/components/Testimonials.jsx`, `src/components/Testimonials.css`
  - `src/components/FAQ.jsx`, `src/components/FAQ.css`
  - `src/components/MapSection.jsx`, `src/components/MapSection.css`

### Module 3: About, Activities, & Gallery Pages
- **Scope**: Company history page, interactive activities directory (rowing, canoe tours, cycling), and media gallery with category filtering and dynamic lightbox popups.
- **Target Files**:
  - `src/pages/About.jsx`, `src/pages/About.css`
  - `src/pages/Activities.jsx`, `src/pages/Activities.css`
  - `src/pages/Gallery.jsx`, `src/pages/Gallery.css`
  - `src/components/Lightbox.jsx`, `src/components/Lightbox.css`

### Module 4: Packages & Detailed Experiences
- **Scope**: Tour listing page with filters (categories, duration, price), dynamic details page displaying route itineraries, guides, inclusions, safety guidelines, and customer reviews.
- **Target Files**:
  - `src/data/packagesData.js`
  - `src/pages/PackagesList.jsx`, `src/pages/PackagesList.css`
  - `src/pages/PackageDetails.jsx`, `src/pages/PackageDetails.css`

### Module 5: Booking & Inquiry System
- **Scope**: Multi-field booking forms, booking price calculator, contact us form, form validations, WhatsApp integration, and localStorage database wrapper for simulating server reservations.
- **Target Files**:
  - `src/pages/BookNow.jsx`, `src/pages/BookNow.css`
  - `src/components/BookingForm.jsx`, `src/components/BookingForm.css`
  - `src/pages/Contact.jsx`, `src/pages/Contact.css`
  - `src/utils/bookingService.js`

### Module 6: Blog, Review Submissions, & Admin Dashboard
- **Scope**: Informational blog center, write-a-review component, and simulated Admin Panel showing reservation tables, inquiry lists, and metrics (inquiries, revenue, visitors).
- **Target Files**:
  - `src/data/blogData.js`
  - `src/pages/BlogList.jsx`, `src/pages/BlogList.css`
  - `src/pages/BlogPost.jsx`, `src/pages/BlogPost.css`
  - `src/pages/AdminDashboard.jsx`, `src/pages/AdminDashboard.css`
  - `src/components/ReviewForm.jsx`, `src/components/ReviewForm.css`

---

## Open Questions

> [!NOTE]
> 1. Are you comfortable using **Vitest** + **React Testing Library** for testing? This is standard for Vite-based React apps.
> 2. The requirements document mentions backend stacks (Node, Postgres, JWT, Stripe). Since we are following `project_skeleton.md` (which describes a frontend template), we will build the application as a highly interactive frontend React app that mocks all API data and simulates checkout/booking/admin updates in browser `localStorage`. Please confirm if this is acceptable or if you want us to set up a separate Node.js/Express backend service.
> 3. Do you have any preference for testing setups? We will target 100% unit and integration test coverage for the React components and hooks using Vitest.

---

## Proposed Changes: Module 1 (Core Foundation)

### [NEW] Configuration files
Configure package scripts and setup Vitest and React Testing Library.

#### [MODIFY] [package.json](file:///c:/Desktop/Netwokzsystems/MunroeYathra/package.json)
Adding testing dependencies and commands:
- `"test": "vitest run"`
- `"test:coverage": "vitest run --coverage"`
- DevDependencies: `vitest`, `@testing-library/react`, `@testing-library/jest-dom`, `@testing-library/user-event`, `@vitest/coverage-v8`, `jsdom`.

#### [NEW] [vite.config.js](file:///c:/Desktop/Netwokzsystems/MunroeYathra/vite.config.js)
Update Vite config to support Vitest environment settings:
```javascript
test: {
  globals: true,
  environment: 'jsdom',
  setupFiles: './src/setupTests.js',
  coverage: {
    reporter: ['text', 'json', 'html'],
  }
}
```

#### [NEW] [src/setupTests.js](file:///c:/Desktop/Netwokzsystems/MunroeYathra/src/setupTests.js)
Setup RTL matchers and mock APIs like `window.scrollTo` or intersections:
```javascript
import '@testing-library/jest-dom';
import { vi } from 'vitest';

// Mock window.scrollTo
window.scrollTo = vi.fn();
```

### [NEW] Core Styles and App Shell
Initialize the CSS design variables, reset styles, and app layout structure.

#### [NEW] [src/index.css](file:///c:/Desktop/Netwokzsystems/MunroeYathra/src/index.css)
Base nature-inspired CSS Variables and typography reset.

#### [NEW] [src/App.css](file:///c:/Desktop/Netwokzsystems/MunroeYathra/src/App.css)
Application content layout structure styles.

#### [NEW] [src/responsive.css](file:///c:/Desktop/Netwokzsystems/MunroeYathra/src/responsive.css)
Global viewport and typography media queries.

#### [NEW] [src/main.jsx](file:///c:/Desktop/Netwokzsystems/MunroeYathra/src/main.jsx)
Standard DOM mounting.

#### [NEW] [src/App.jsx](file:///c:/Desktop/Netwokzsystems/MunroeYathra/src/App.jsx)
Router config using `react-router-dom` v7 with routes:
- `/` -> Home (placeholder)
- `/about` -> About (placeholder)
- `/packages` -> Packages (placeholder)
- `/gallery` -> Gallery (placeholder)
- `/contact` -> Contact (placeholder)
- `/book` -> BookNow (placeholder)

### [NEW] Shared Layout Components
Global UI wrapper components.

#### [NEW] [src/components/Navbar.jsx](file:///c:/Desktop/Netwokzsystems/MunroeYathra/src/components/Navbar.jsx) & [src/components/Navbar.css](file:///c:/Desktop/Netwokzsystems/MunroeYathra/src/components/Navbar.css)
Top navigation with a logo, route links, and a responsive toggle action.

#### [NEW] [src/components/Footer.jsx](file:///c:/Desktop/Netwokzsystems/MunroeYathra/src/components/Footer.jsx) & [src/components/Footer.css](file:///c:/Desktop/Netwokzsystems/MunroeYathra/src/components/Footer.css)
Responsive footer showing contact info, website sitemap, newsletter inquiry subscription (mocked), and social connections.

#### [NEW] [src/components/SEO.jsx](file:///c:/Desktop/Netwokzsystems/MunroeYathra/src/components/SEO.jsx)
Dynamic document title/description manipulator.

#### [NEW] [src/components/ScrollToTop.jsx](file:///c:/Desktop/Netwokzsystems/MunroeYathra/src/components/ScrollToTop.jsx)
Scroll resetting handler.

---

## Verification Plan

### Automated Tests
We will write unit tests for each layout component in `src/components/__tests__/`:
- `Navbar.test.jsx`: Verify links, responsive menu state changes.
- `Footer.test.jsx`: Verify rendering, subscription input form submissions.
- `SEO.test.jsx`: Verify header tags updating.
- `ScrollToTop.test.jsx`: Verify window scroll execution.
- `App.test.jsx`: Verify root mounting and layout pages routing.

We will run the following verification commands:
- `npm install` (to install packages)
- `npm run test` (to confirm all tests pass)
- `npm run test:coverage` (to verify 100% test coverage for files introduced in Module 1)
- `npm run dev` (to verify the app starts and is visually correct)
