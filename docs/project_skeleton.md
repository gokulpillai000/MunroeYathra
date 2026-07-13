# Project Structure Skeleton

This document provides a clean, generalized skeleton template for a modern single-page frontend application built with **React**, **Vite**, **React Router (v7)**, **Framer Motion** (for animations), and **Lucide React** (for icons). It is styled using vanilla CSS variables and modular component stylesheets.

---

## Directory Structure

```text
├── .gitignore
├── CNAME                         # (Optional) For custom domain mapping
├── index.html                    # HTML document shell (entry point)
├── package.json                  # Dependencies, metadata, and build scripts
├── vite.config.js                # Vite build and server settings
├── public/                       # Static public assets (never processed by compiler)
│   ├── favicon.svg               # App favicon
│   ├── robots.txt                # Search engine guidelines
│   ├── sitemap.xml               # Sitemap for SEO discovery
│   ├── icons.svg                 # SVG sprite sheet (if applicable)
│   ├── images/                   # Static images
│   └── videos/                   # Video assets
└── src/                          # Application source code
    ├── App.css                   # Layout/App wrapper styles
    ├── App.jsx                   # Central routing and base application layout
    ├── index.css                 # Base design system, resets, CSS vars, utility classes
    ├── main.jsx                  # React DOM initialization & bootstrapper
    ├── responsive.css            # Global media queries & viewport overrides
    ├── assets/                   # Compiled asset imports (images, logos, etc.)
    ├── config/                   # Configuration files (API endpoints, external links)
    │   └── config.js
    ├── data/                     # Static structure database
    │   ├── index.js              # Aggregate export
    │   └── categoryData.js       # Category/product objects
    ├── components/               # Reusable section and UI components
    │   ├── SEO.jsx               # Dynamic page metadata helper
    │   ├── ScrollToTop.jsx       # Route-change scroll resetting utility
    │   ├── ComponentName.jsx     # Template React Component
    │   └── ComponentName.css     # Component-specific styles
    ├── pages/                    # Routed page views
    │   ├── PageName.jsx          # Template Page Component
    │   └── PageName.css          # Page-specific styles
    └── utils/                    # Helper/Utility modules
        └── helper.js
```

---

## 1. Project Configuration Files

### `package.json`
Standard configuration file defining dependencies for Vite, React, Routing, Icons, and Animations.

```json
{
  "name": "app-template",
  "private": true,
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build && node -e \"require('fs').copyFileSync('dist/index.html', 'dist/404.html')\"",
    "lint": "eslint .",
    "preview": "vite preview"
  },
  "dependencies": {
    "framer-motion": "^12.38.0",
    "lucide-react": "^1.14.0",
    "react": "^19.2.5",
    "react-dom": "^19.2.5",
    "react-router-dom": "^7.14.2"
  },
  "devDependencies": {
    "@eslint/js": "^10.0.1",
    "@types/react": "^19.2.14",
    "@types/react-dom": "^19.2.3",
    "@vitejs/plugin-react": "^6.0.1",
    "eslint": "^10.2.1",
    "eslint-plugin-react-hooks": "^7.1.1",
    "eslint-plugin-react-refresh": "^0.5.2",
    "globals": "^17.5.0",
    "vite": "^8.0.10"
  }
}
```

### `vite.config.js`
Configuration for Vite to run React.

```javascript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/',
  plugins: [react()],
  server: {
    port: 3000,
    open: true
  }
})
```

### `index.html`
The HTML entry point containing preloads, metadata, external Google Fonts, and the root React mounting node.

```html
<!doctype html>
<html lang="en" dir="ltr">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
    <meta name="theme-color" content="#101010" />

    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <title>Application Title</title>
    <meta name="description" content="A description of the web application for SEO purposes." />

    <!-- Google Fonts Preconnect and Links -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet">
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
```

---

## 2. Bootstrapping React

### `src/main.jsx`
Mounts the main App component inside React's `StrictMode`.

```javascript
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
```

### `src/App.jsx`
Sets up routing with `react-router-dom` and loads common navigation/footer structures.

```javascript
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import Home from './pages/Home';
import ItemsList from './pages/ItemsList';
import ItemDetails from './pages/ItemDetails';
import Contact from './pages/Contact';
import './App.css';

function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="app">
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/items" element={<ItemsList />} />
            <Route path="/items/:categorySlug" element={<ItemsList />} />
            <Route path="/items/:categorySlug/:itemId" element={<ItemDetails />} />
            <Route path="/contact" element={<Contact />} />
            {/* Catch-all redirect */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
```

---

## 3. Styling & Token System

### `src/index.css`
Contains design system variables, page reset, core typographic styles, and custom scrollbars.

```css
:root {
  /* Color Palette */
  --primary: #1A365D;
  --primary-hover: #2A4365;
  --accent: #D69E2E;
  --accent-hover: #B7791F;
  --bg-light: #F7FAFC;
  --bg-dark: #1A202C;
  --text-dark: #2D3748;
  --text-light: #FFFFFF;
  --text-muted: #718096;
  
  /* Layout Dimensions */
  --header-height: 80px;
  --border-radius: 12px;
  
  /* Animations */
  --transition-smooth: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
  
  /* Fonts */
  --font-sans: 'Inter', sans-serif;
}

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
  overflow-x: clip;
}

body {
  font-family: var(--font-sans);
  color: var(--text-dark);
  background-color: var(--bg-light);
  line-height: 1.6;
  -webkit-font-smoothing: antialiased;
}

/* Custom Scrollbar styling */
::-webkit-scrollbar {
  width: 8px;
}
::-webkit-scrollbar-track {
  background: var(--bg-light);
}
::-webkit-scrollbar-thumb {
  background: var(--primary);
  border-radius: 4px;
}
```

---

## 4. Boilerplate Templates

### Component Boilerplate (`src/components/Card.jsx`)
Standard component pattern with local CSS imports, React router linkages, animation frames, and icon integration.

```javascript
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import './Card.css';

export default function Card({ title, description, path, image }) {
  return (
    <motion.div 
      className="card-container"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <div className="card-image-wrapper">
        <img src={image} alt={title} className="card-image" />
      </div>
      <div className="card-content">
        <h3 className="card-title">{title}</h3>
        <p className="card-description">{description}</p>
        <Link to={path} className="card-button">
          Explore Now <ArrowRight size={16} />
        </Link>
      </div>
    </motion.div>
  );
}
```

### Component Styles Boilerplate (`src/components/Card.css`)
```css
.card-container {
  background: var(--text-light);
  border-radius: var(--border-radius);
  overflow: hidden;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
  transition: var(--transition-smooth);
}

.card-container:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
}

.card-image-wrapper {
  height: 200px;
  overflow: hidden;
}

.card-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.card-content {
  padding: 1.5rem;
}

.card-title {
  color: var(--primary);
  margin-bottom: 0.5rem;
}

.card-description {
  color: var(--text-muted);
  font-size: 0.95rem;
  margin-bottom: 1.25rem;
}

.card-button {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  color: var(--accent);
  text-decoration: none;
  font-weight: 600;
  transition: var(--transition-smooth);
}

.card-button:hover {
  color: var(--accent-hover);
}
```

### Utility Boilerplate (`src/components/ScrollToTop.jsx`)
Automatically scrolls the user back to the top of the viewport on page navigation.

```javascript
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export default function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}
```

### Dynamic SEO Boilerplate (`src/components/SEO.jsx`)
A component to dynamically control page meta tags (`title`, `description`, `canonical` links) without needing heavy packages.

```javascript
import { useEffect } from 'react';

export default function SEO({ title, description, canonicalUrl }) {
  useEffect(() => {
    if (title) {
      document.title = title;
    }
    
    if (description) {
      let metaDesc = document.querySelector('meta[name="description"]');
      if (!metaDesc) {
        metaDesc = document.createElement('meta');
        metaDesc.name = 'description';
        document.head.appendChild(metaDesc);
      }
      metaDesc.setAttribute('content', description);
    }
    
    if (canonicalUrl) {
      let linkCanonical = document.querySelector('link[rel="canonical"]');
      if (!linkCanonical) {
        linkCanonical = document.createElement('link');
        linkCanonical.rel = 'canonical';
        document.head.appendChild(linkCanonical);
      }
      linkCanonical.setAttribute('href', canonicalUrl);
    }
  }, [title, description, canonicalUrl]);

  return null;
}
```

---

## 5. Structured Data & State

### Data Module (`src/data/categoryData.js`)
Static JS objects acting as the app database, which makes adding, removing, or updating products, pages, or options trivial.

```javascript
export const categoryData = [
  {
    id: "category-one",
    title: "Option Group One",
    slug: "category-one-slug",
    image: "/images/category-one.jpg",
    details: "High level details regarding this specific structural module option."
  },
  {
    id: "category-two",
    title: "Option Group Two",
    slug: "category-two-slug",
    image: "/images/category-two.jpg",
    details: "High level details regarding this specific structural module option."
  }
];
```

### Aggregate Data Entry point (`src/data/index.js`)
Aggregates all modules into a single entry point for cleaner imports.

```javascript
import { categoryData } from './categoryData';

export const allData = {
  categories: categoryData,
  // Add other imported data files here
};

export { categoryData };
```
