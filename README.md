# Ahmed Ashraf — UI/UX Designer Portfolio

A dark, minimal, bilingual (English / Arabic RTL) static portfolio website built strictly with **HTML5**, **CSS3**, and **Vanilla JavaScript** — zero frameworks, zero CSS libraries, and zero backend dependencies.

## Features

- **Dark Minimal Creative Aesthetic:** `#08090D` primary canvas, `#10131A` secondary surfaces, `#141821` glass cards, and Electric Blue (`#2979FF` / `#4D9FFF`) accents.
- **Floating Capsule Navbar:** Glassmorphic fixed navigation with smooth scrolling, IntersectionObserver active section tracking, mobile drawer, and instant `EN / AR` language switching.
- **Bilingual EN / AR & RTL / LTR Support:** Complete translations in `js/translations.js` with `localStorage` persistence and automatic `dir="rtl"` / `dir="ltr"` switching.
- **Dynamic Bento Grid Projects:** Managed entirely via `js/projects.js` with category filters (`Mobile App`, `Website`, `Dashboard`, `UX Case Study`, `Other`).
- **Reusable Case Study Template (`projects/project-template.html`):** Dynamically renders only the sections provided for each project across the 12-stage UX case study framework.
- **Factual & Honest Content:** No fabricated statistics, fake skill percentages, fake client jobs, or fake testimonials. Testimonials automatically hide when `TESTIMONIALS_DATA` is empty.
- **Accessible & Motion-Respectful:** Respects `prefers-reduced-motion`, includes keyboard-accessible modals and navigation, and graceful fallbacks for missing images.

## Project Structure

```text
Ahmed-Portfolio/
├── index.html
├── css/
│   ├── style.css
│   ├── responsive.css
│   └── animations.css
├── js/
│   ├── config.js
│   ├── translations.js
│   ├── language.js
│   ├── projects.js
│   ├── project-details.js
│   ├── testimonials.js
│   └── main.js
├── projects/
│   └── project-template.html
├── assets/
│   ├── images/
│   │   ├── profile/
│   │   ├── projects/
│   │   └── certificates/
│   ├── icons/
│   └── documents/
└── README.md
```

## How to Customize

1. **Personal Portrait:** Place your photo at `assets/images/profile/profile.jpg`.
2. **CV PDF:** Place your CV file at `assets/documents/Ahmed-Ashraf-CV.pdf`.
3. **Certificates:** Place certificate images at `assets/images/certificates/nti-certificate.jpg` and `assets/images/certificates/experince-certificate.jpg` (or update paths in `js/config.js`).
4. **Contact & Social Links / Experience:** Edit `js/config.js`.
5. **Projects & Case Studies:** Add or update entries in `js/projects.js`.
6. **Testimonials:** Add entries to `window.TESTIMONIALS_DATA` in `js/testimonials.js` (section appears automatically once at least 1 testimonial is added).
