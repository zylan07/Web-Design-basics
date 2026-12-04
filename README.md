<div align="center">

# Web Design Basics

A clean, responsive single-page reference covering foundational HTML5, CSS3, and vanilla JavaScript patterns.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)
![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-222222?style=flat&logo=githubpages&logoColor=white)
![MIT License](https://img.shields.io/badge/License-MIT-10b981?style=flat)
[![Live Demo](https://img.shields.io/badge/Live%20Demo-Open%20Site-059669?style=flat)](https://zylan07.github.io/Web-Design-basics/)

</div>

## Preview

<table>
  <tr>
    <td width="50%">
      <img src="assets/screenshots/overview.png" alt="Hero header, navigation bar, and performance metrics cards in dark mode" />
      <p align="center"><em>Hero header, navigation bar, and animated metrics grid</em></p>
    </td>
    <td width="50%">
      <img src="assets/screenshots/sections-preview.png" alt="Technology Architecture table and Interactive Demo controls" />
      <p align="center"><em>Technology architecture table and interactive DOM demo</em></p>
    </td>
  </tr>
</table>

## What It Covers

### HTML5 Structure
- **Page landmarks:** Native `<nav>`, `<header>`, `<main>`, `<section>`, and `<footer>` tags paired with a keyboard skip link.
- **Responsive media:** Semantic `<figure>` and `<figcaption>` cards rendering `main.jpeg`, `main1.jpeg`, and `icon.jpeg` at a `3:2` aspect ratio with descriptive `alt` attributes.
- **Structured table:** `<table>` with `<thead>` scopes, separated row cards, and external reference links using `rel="noopener noreferrer"`.
- **Accessible form:** Required `Name`, `Email`, and `Message` fields with native constraint validation and an `aria-live="polite"` status region.

### CSS3 Styling & Layout
- **Design tokens:** `:root` variables for dark mode and `[data-theme="light"]` overrides covering surfaces, borders, shadows, and accent colors.
- **Responsive grids:** `auto-fit` CSS Grid layouts for the 4 performance metric cards, 6 feature cards, and 3 media cards.
- **Typography & motion:** Fluid `clamp()` hero display heading, staggered keyframe letter reveal, and `@media (prefers-reduced-motion: reduce)` fallbacks.
- **Mobile navigation:** Collapsible drawer menu below `768px` and horizontal overflow clipping across viewports.

### Vanilla JavaScript
- **Scroll tracking:** Single `requestAnimationFrame` scroll handler updating the top progress bar, active section nav link, and back-to-top button.
- **Observers & counters:** `IntersectionObserver` section reveal paired with one-shot animated counters (`99`, `100`, `2500`, `15`).
- **Interactive controls:** Live demo actions (`Show Greeting`, `Show Time`, `Random Number`, `Clear`), Clipboard API snippet copy with fallback, and simulated async form feedback.
- **Theme persistence:** Dark/light toggle persisted in `localStorage` with screen-reader status announcements.

## Accessibility Highlights

- Keyboard skip-to-content link and visible `:focus-visible` outlines across links, buttons, and table anchors.
- Hidden `aria-live="polite"` regions announcing theme switches, live demo updates, and form submission status.
- Full support for `prefers-reduced-motion: reduce`, disabling transitions and counter animation delays automatically.

## Project Structure

```text
Web-Design-basics/
├── assets/
│   ├── css/
│   │   └── style.css
│   ├── images/
│   │   ├── icon.jpeg
│   │   ├── main.jpeg
│   │   └── main1.jpeg
│   ├── js/
│   │   └── main.js
│   └── screenshots/
│       ├── overview.png
│       └── sections-preview.png
├── .gitignore
├── index.html
├── LICENSE
└── README.md
```

## Run Locally

1. Clone the repository and move into the project directory:
   ```bash
   git clone https://github.com/zylan07/Web-Design-basics.git
   cd Web-Design-basics
   ```
2. Start a static HTTP server from the root directory:
   ```bash
   python -m http.server 8000
   ```
3. Open `http://localhost:8000` in your browser (or open `index.html` directly).

## License

Licensed under the [MIT License](LICENSE).
