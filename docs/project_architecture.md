# MunroeYathra Project Architecture

This document tracks the architecture, design choices, and module divisions for the **MunroeYathra** website.

---

## 1. System Overview

MunroeYathra is a modern React-based Single-Page Application (SPA) designed to showcase tourism experiences for Munroe Island, Kerala.

- **Frontend Tech Stack**: React (v19), Vite, React Router (v7), Framer Motion (for smooth micro-animations), Lucide React (for icons).
- **Styling Method**: Vanilla CSS Custom Properties (Variables) with modular sheets per component/page to ensure maximum performance, customization, and maintainability.
- **Database & Data Handling**: Structured client-side local database stored in static JS modules (`src/data/`) with state management and booking persistence handled via browser `localStorage`.
- **Testing Architecture**: Unit and integration test coverage targeted at 100% using **Vitest**, **React Testing Library (RTL)**, and **jsdom**.

---

## 2. Directory Structure

```text
├── package.json                  # Dependencies, test scripts, configurations
├── vite.config.js                # Vite build and Vitest configurations
├── index.html                    # Root HTML document shell
├── public/                       # Unprocessed static assets (icons, maps, backgrounds)
└── src/
    ├── App.css                   # General layout styles (e.g. main-content adjustments)
    ├── App.jsx                   # Central routing paths and base application layout
    ├── index.css                 # Base design system, variables, resets, and utility classes
    ├── main.jsx                  # React DOM mount loader
    ├── responsive.css            # Media queries for viewport overrides
    ├── assets/                   # SVG sprites, logos, images
    ├── components/               # Reusable section and layout components
    │   ├── SEO.jsx               # HTML head meta-tag helper
    │   ├── ScrollToTop.jsx       # Viewport scroll resets on page changes
    │   ├── Navbar.jsx            # Sticky navigation header
    │   └── Footer.jsx            # Detailed page footer & contact info
    ├── data/                     # Local data stores (packages, blogs)
    ├── pages/                    # Routed page views (Home, About, Packages, Book, Admin)
    ├── utils/                    # Helper functions and client-side database mock APIs
    └── __tests__/                # Integration test specifications
```

---

## 3. Design System (Nature-Inspired Palette)

To align with the beauty of Munroe Island, we utilize colors inspired by the rivers, beaches, and backwater flora:

| Variable | Hex Value | Name / Purpose |
| :--- | :--- | :--- |
| `--primary` | `#1B4332` | Forest Jungle Green (Kerala vegetation) |
| `--primary-hover` | `#081C15` | Deep Charcoal Green |
| `--secondary` | `#0A9396` | Calm River Teal / Water Blue |
| `--secondary-hover` | `#005F73` | Deep Water Blue |
| `--accent` | `#EE9B00` | Warm Sunset Gold (Highlights & buttons) |
| `--accent-hover` | `#CA6702` | Warm Ochre Gold |
| `--accent-light` | `#E9D8A6` | Warm Beach Sand (Card accents / alerts) |
| `--bg-light` | `#F8F9FA` | Off-white cream (Base body background) |
| `--bg-dark` | `#081C15` | Dark green charcoal (Dark mode overlays / headers) |
| `--text-dark` | `#212529` | Charcoal text |

- **Typography**:
  - Headings: `Outfit` (Modern, rounded, friendly sans-serif).
  - Body: `Inter` (Extremely legible, clean interface sans-serif).

---

## 4. Module Split & Plan

The system development is split into 6 modules:

### Module 1: Core Foundation & UI System
- Setup packages, configs, design system styles, base routing placeholders, shared layout components (`Navbar`, `Footer`, `SEO`, `ScrollToTop`), and Vitest configurations.

### Module 2: Home Page (Landing Page)
- Main landing view with animations, featured package lists, testimonials, FAQ, contact sections.

### Module 3: About, Activities, & Gallery Pages
- Info views, village activities lists, and a media gallery with tag filters and custom lightboxes.

### Module 4: Packages & Detailed Experiences
- Detailed tour layouts, filtered searches, itineraries, highlights, pricing, and safety tips.

### Module 5: Booking & Inquiry System
- Interactive booking validations, pricing calculators, localStorage database writes, and email/WhatsApp configurations.

### Module 6: Blogs, Reviews, & Admin Panel
- Article directories, star rating submissions, and an admin workspace showing bookings tables and inquiries dashboard stats.
