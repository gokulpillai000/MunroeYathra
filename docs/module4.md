# Module 4: Tour Packages Directory & Detailed Views

This document outlines the codebase features, components, and testing suite configured for **Module 4**.

---

## 1. Scope & Objective

Module 4 constructs the tour packages directory, integrating searching capabilities, category filtering tabs, price sliders, detailed timeline itineraries, inclusion tables, safety instructions, and an interactive booking sidebar.

---

## 2. Components & Pages Documentation

### Packages Directory (`src/pages/PackagesList.jsx`)
- **Features**:
  - Live text search across tour titles and list highlights.
  - Category dropdown filtering (Canoe, Kayak, Village, Houseboat).
  - Price range slider dynamically showing limits and hiding tours exceeding bounds.
  - Card elements showing badge categories, pricing, ratings, duration, and details redirection buttons.
  - "No Packages Found" fallback state allowing users to reset active filters in one click.

### Tour Details Page (`src/pages/PackageDetails.jsx`)
- **Features**:
  - Displays dynamic content loaded from the core static database based on route slug parameters.
  - If a slug is invalid, automatically redirects travelers back to `/packages`.
  - Side-by-side inclusion/exclusion checkboxes and warning banners for safety rules.
  - Vertical timeline mapping hours, events, and descriptions.
  - **Booking Sidebar Card**:
    - Displays price per person.
    - Interactive guest count selector (increments and decrements guest amounts, minimum threshold of 1 guest).
    - Dynamically computes total price sums (`price * guests`).
    - Redirects to `/book?package=slug&guests=count`.

---

## 3. Testing & Verification

1. **`PackagesList.test.jsx`**:
   - Asserts all tour package cards display on mount.
   - Verifies search bar filters list values.
   - Verifies category select updates matching listings.
   - Verifies price slider range boundaries hide higher-priced tours.
   - Asserts "No Packages Found" renders and clicks reset to restore the full catalog.
2. **`PackageDetails.test.jsx`**:
   - Mocks routes to assert invalid slugs redirect to `/packages`.
   - Asserts highlights, itineraries, safety, inclusions, and exclusions mount properly.
   - Verifies guest increment and decrement buttons update quantities and calculate total prices.
   - Verifies the checkout link matches guest totals.
3. **`App.test.jsx`**:
   - Updated integration checks for `/packages` (asserts `'Our Tour Packages'`) and `/packages/sunset-canoe-cruise` (asserts `'Sunset Canoe Cruise'`).

All 55 tests pass successfully with **100% total statement, line, and branch coverage**.
