# Module 2: Landing Page & Core Sections

This document outlines the codebase features, data stores, components, and testing suite configured for **Module 2**.

---

## 1. Scope & Objective

Module 2 constructs the main landing experience of the website, introducing the interactive sections, static data architecture, and visual content that hook visitors and drive tour exploration.

---

## 2. Tour Packages Static Database (`src/data/packagesData.js`)

To drive the app components and details pages, we created a structured tour database containing:
- **Sunset Canoe Cruise**: A slow 3-hour hand-rowed canoe trip through narrow canals.
- **Sunrise Kayaking Adventure**: A 2.5-hour early morning active paddling tour.
- **Full-Day Village Life Experience**: A 7-hour cultural immersion covering coir spinning, hook fishing, and a traditional banana-leaf Sadhya lunch.
- **Premium Backwater Houseboat Day Cruise**: A private charter sailing on Ashtamudi Lake with fresh fish fry.

Each tour entry defines rating scores, price levels, structured itineraries, inclusions/exclusions, safety rules, and refund guidelines.

---

## 3. Landing Components Documentation

### Hero Section (`src/components/Hero.jsx`)
- **Aesthetic**: Radial dark gradient overlay placed over a generated backwater sunrise image asset.
- **Animations**: Slide up staggered animations for headlines, paragraph text, and call-to-action buttons.
- **Features**: Links direct visitors immediately to `/packages` and `/book`.

### Featured Packages (`src/components/FeaturedPackages.jsx`)
- **Features**:
  - Filters packages where `featured === true`.
  - Renders a 3-column layout displaying duration badges, rating stars, price levels, and links to details.

### Testimonials Slider (`src/components/Testimonials.jsx`)
- **Features**:
  - An animated slider cycling through customer reviews.
  - Automatically advances to the next review slide every 6 seconds.
  - Left/right chevron navigation keys and dot selectors for manual jumps.

### FAQ Accordion (`src/components/FAQ.jsx`)
- **Features**:
  - Interactive Q&A list related to transportation, best visiting seasons, safety rules, and tour custom details.
  - Selecting a question opens the answer container and automatically collapses any other open cards.

### Map & Direction Guide (`src/components/MapSection.jsx`)
- **Features**:
  - Highlights transportation details by Train, Road, and Air.
  - Displays a side-by-side interactive Google Maps embed of Munroe Island backwater channels.

---

## 4. Testing & Verification

We mocked `framer-motion` inside `src/setupTests.js` to bypass CSS transition and animation delays in the jsdom runner. This allows all Framer Motion components to render synchronously and be tested without timeouts.

### Implemented Unit Tests:
1. **`Hero.test.jsx`**:
   - Asserts heading text, subtitles, and CTA buttons are rendered with the correct redirection targets.
2. **`FeaturedPackages.test.jsx`**:
   - Asserts only the featured packages are rendered.
   - Verifies individual metadata displays (prices, ratings).
3. **`Testimonials.test.jsx`**:
   - Verifies chevrons slide reviews forward and backward.
   - Asserts dot buttons jump index states.
   - Verifies the auto-sliding interval transitions slides after 6 seconds using fake timers.
4. **`FAQ.test.jsx`**:
   - Verifies clicking titles toggles visibility of details containers.
   - Asserts selecting a second question collapses the first open card.
5. **`MapSection.test.jsx`**:
   - Asserts travel guide text contents and the presence of the Google Maps iframe element.
6. **`Home.test.jsx`**:
   - Verifies that the page container mounts all landing subcomponents successfully.

All tests passed with **100% total code coverage** across statements, branches, functions, and lines.
