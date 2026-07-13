# Module 5: Booking System & Form Validation

This document outlines the codebase features, components, and testing suite configured for **Module 5**.

---

## 1. Scope & Objective

Module 5 creates the checkout reservation portal, integrating URL search parameters for pre-population, live validation rules, responsive billing totals, and a submission modal.

---

## 2. Components & Pages Documentation

### Booking Portal (`src/pages/BookNow.jsx`)
- **Features**:
  - Pulls pre-selected packages (`?package=slug`) and guest totals (`?guests=count`) from route queries.
  - **Live Validation Rules**:
    - **Full Name**: Required, length at least 3 characters.
    - **Email Address**: Match against standard regex formats.
    - **Phone Number**: Validate as a 10-digit number.
    - **Tour Date**: Required, validation prevents past dates.
    - **Guests count**: Minimum of 1 guest.
  - **Cost breakdown sidebar**:
    - Displays selected package name, duration, rate, and guest amount.
    - Computes totals in real time.
    - Displays a sustainable guarantee message.
  - **Success Modal**:
    - Generates a unique reference code (`MY-XXXXXX`).
    - Lists confirmation details (Guest Name, Tour Name, Date, Total Price).
    - Closing the modal redirects users to `/packages`.

---

## 3. Testing & Verification

1. **`BookNow.test.jsx`**:
   - Asserts form structures and parameters pre-population.
   - Verifies all validation rules for name lengths, email syntax, phone formats, past dates, and invalid guest limits.
   - Mocks submission delay timers using Vitest's fake timers to verify modal mounting, reference code formats, details lists, and completed catalogs redirects.
   - Verifies fallback defaults when query parameters are missing or invalid.
2. **`App.test.jsx`**:
   - Updated integration checks for `/book` to match against `'Secure Reservation'` header text.

All 59 tests pass successfully with **100% total statement, line, and branch coverage**.
