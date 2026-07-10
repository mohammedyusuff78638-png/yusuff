# Implementation Plan: Online Tajweed Classes Landing Page

Design and implement a highly aesthetic, responsive, and interactive landing page website for **@tilawath.yusuff**'s online Tajweed classes. 

The website will be created in a new subdirectory inside the default scratch workspace: `C:\Users\Admin\.gemini\antigravity\scratch\tajweed-website`.

## User Review Required

> [!IMPORTANT]
> **Design Theme & Color Palette:**
> We propose a high-end, modern dark-themed aesthetic inspired by Islamic art and serene spiritual designs:
> - **Primary Accent:** Rich Mint/Emerald Green (`hsl(158, 65%, 45%)`)
> - **Secondary Accent:** Soft Gold/Champagne (`hsl(42, 65%, 65%)`)
> - **Backgrounds:** Deep Slate/Navy Charcoal with subtle emerald hues (`hsl(165, 25%, 8%)` to `hsl(165, 20%, 14%)`)
> - **Typography:** *Outfit* (for headers) and *Inter* (for body) imported from Google Fonts for a clean, premium, and readable typeface.

> [!TIP]
> **Interactive Features:**
> - **Interactive Class Selector:** Allows visitors to toggle between Beginner (Qaida), Intermediate (Rules of Tajweed), and Advanced (Makharij & Fluency) to see details, schedules, and duration.
> - **Booking/Inquiry Form:** A custom contact form that connects directly to the Instagram profile `@tilawath.yusuff` (pre-filled fields or direct messaging CTA links).
> - **FAQ Accordion:** Interactive drop-down answers to common questions about online timings, classes format, and pricing.

---

## Proposed Changes

### Web Application Project Setup
We will initialize the project under the scratch directory: `C:\Users\Admin\.gemini\antigravity\scratch\tajweed-website`.

#### [NEW] [index.html](file:///C:/Users/Admin/.gemini/antigravity/scratch/tajweed-website/index.html)
- Main structural document containing:
  - **Navigation Bar:** Logo/Brand, Class Levels, About, FAQ, and a "Book Trial" Call to Action (CTA) button.
  - **Hero Section:** A visually stunning banner with a glowing tagline, an embedded high-quality generated background image, and a button leading directly to Instagram/Booking.
  - **About the Instructor:** Spotlights **@tilawath.yusuff** as a passionate Tajweed teacher, outlining their teaching philosophy.
  - **Interactive Class Showcase:** Grid containing cards for different class packages.
  - **Why Tajweed?:** Highlights benefits of reciting the Quran with proper rules (Tajweed).
  - **FAQ Section:** Dynamic accordion for answering student queries.
  - **Booking/Inquiry Form:** A elegant glassmorphism form for inquiries, along with direct social buttons (Instagram, WhatsApp).
  - **Footer:** Links, legal placeholders, and social icons.

#### [NEW] [style.css](file:///C:/Users/Admin/.gemini/antigravity/scratch/tajweed-website/style.css)
- Custom CSS design system:
  - Global variable definitions for HSL colors, fonts, spacing, shadows, and borders.
  - Glassmorphism design styling (backdrop filters, semi-transparent borders).
  - Elegant scroll animations and hover transitions.
  - Media queries for smooth responsive layouts (Mobile, Tablet, Desktop).

#### [NEW] [app.js](file:///C:/Users/Admin/.gemini/antigravity/scratch/tajweed-website/app.js)
- Lightweight, interactive javascript logic:
  - Responsive mobile menu toggle.
  - Scroll-triggered reveal animations.
  - Interactive FAQ accordion functionality.
  - Booking form validation and CTA click tracking (redirects to Instagram with pre-filled message templates).

---

## Verification Plan

### Manual Verification
- Run a local static file server to launch the webpage in the browser.
- Verify all interactive components:
  1. Test responsive layout by resizing to phone, tablet, and desktop views.
  2. Verify that clicking the FAQ items smoothly toggles the accordion.
  3. Validate form submission handling.
  4. Ensure all link redirects to the `@tilawath.yusuff` Instagram handle are correctly formatted.
- Utilize the `browser_subagent` to capture screenshots and record a short video/animation walkthrough of the UI.
