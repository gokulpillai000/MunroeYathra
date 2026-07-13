# Module 6: Contact & Inquiry Forms

This document outlines the codebase features, components, and testing suite configured for **Module 6**.

---

## 1. Scope & Objective

Module 6 builds the Contact page, implementing contact cards, validated inquiry inputs, success banners, auto-resets, and timeout banners.

---

## 2. Components & Pages Documentation

### Contact Portal (`src/pages/Contact.jsx`)
- **Features**:
  - Displays office contact channels (phone, email, geographic address).
  - **Inquiry Form Validation Rules**:
    - **Full Name**: Required, minimum length of 3 characters.
    - **Email Address**: Validates formatting syntax using a regular expression.
    - **Subject**: Required field.
    - **Your Message**: Required field, minimum length of 10 characters.
  - **Submission Response**:
    - On submission, if validation rules match, a temporary success banner mounts displaying `Your message was sent successfully! We will reply within 24 hours.`
    - Resets all form fields immediately.
    - Sets a timeout callback to auto-hide the success banner after 5 seconds.

---

## 3. Testing & Verification

1. **`Contact.test.jsx`**:
   - Asserts page layouts, phone links, and contact card labels render correctly.
   - Verifies input validation requirements for empty submissions, short names, formatting syntax, and short messages.
   - Mocks submission delay timers using Vitest's fake timers to verify banner displays, field resets, and automated 5-second fades.
2. **`App.test.jsx`**:
   - Updated integration checks for `/contact` to search for the `'Get In Touch'` heading name.

All 62 tests pass successfully with **100% total statement, line, and branch coverage**.
