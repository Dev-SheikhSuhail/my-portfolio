# Suhail — Software Engineer (Frontend) Portfolio

**A modern, premium portfolio website built with React, Vite, and Tailwind CSS. It showcases my skills, experience, and projects as a Frontend Engineer. The design focuses on high performance, accessibility, and exceptional user experience through engaging animations and micro-interactions.**

A state-of-the-art, responsive, and installable **Progressive Web App (PWA)** portfolio, features a curated dark-mode aesthetic (`#0a192f` Navy & `#22c55e` Teal), tactile micro-interactions, responsive mobile navigation, intelligent auto-scrolling, and serverless contact messaging—all engineered for **100/100 Lighthouse Accessibility, SEO, and Performance**.

---

## 🌐 Live Deployment

- **Production URL:** [https://dev-suhail.netlify.app/](https://dev-suhail.netlify.app/)
- **Hosting:** Automatically integrated and deployed via Netlify CI/CD from GitHub.

---

## ✨ Key Features & Highlights

- 📱 **Installable PWA (`SE-Suhail`)**: Registered as an installable Progressive Web App with custom SVG/PNG icon masks, offline caching via Workbox, and a dedicated mobile splash screen.
- 🎨 **Glassmorphism & Curated Design System**: Sleek frosted-glass navigation bars (`backdrop-blur-md`), responsive typography (`text-5xl lg:text-7xl` hero), and universal tactile micro-animations (`active:scale-95`).
- 📍 **Mobile-First App Experience**:
  - **Bottom Navigation Bar**: Native app-like bottom bar on mobile screens (`md:hidden`) with `react-scroll` spy tracking that dynamically highlights and scales the active section icon.
  - **Optimized Experience Layout**: Single-row horizontal badge (`Company   ||   Duration`) on mobile screens with balanced spacing, switching to a left/right split on widescreen viewports.
- 🔄 **Intelligent Auto-Scroll Engine (`AutoScroll.jsx`)**:
  - Smooth automated page traversal (`0.01 px/ms`) that pauses automatically on tap/click anywhere on screen.
  - Smart external link and PDF detection to prevent scrolling conflict when interacting with links.
  - Persistent floating control toggle with user override memory.
- 📬 **Serverless Contact Form (`Web3Forms`)**:
  - Direct HTTP POST messaging using `FormData` without needing a static backend or external email clients.
  - Interactive UI states including loading spinners, emerald success banners, and error notifications.

---

## 🛠️ Technology Stack

| Category                   | Technologies                                                                                                |
| :------------------------- | :---------------------------------------------------------------------------------------------------------- |
| **Core Framework**         | [React 18](https://react.dev/), [Vite 5](https://vitejs.dev/)                                               |
| **Styling & Design**       | [Tailwind CSS 3](https://tailwindcss.com/), Vanilla CSS (`src/index.css`), Google Fonts (_Inter_, _Outfit_) |
| **Animations**             | [Framer Motion 11](https://www.framer.com/motion/), CSS Micro-transitions                                   |
| **Navigation & Scrolling** | [React Scroll](https://github.com/fisshy/react-scroll) (Scroll Spy, Smooth Offsets)                         |
| **PWA & Offline**          | [`vite-plugin-pwa`](https://vite-pwa-org.netlify.app/) (Workbox auto-update service worker)                 |
| **Serverless Messaging**   | [Web3Forms API](https://web3forms.com/)                                                                     |
| **Icons**                  | [React Icons](https://react-icons.github.io/react-icons/) (FontAwesome, HeroIcons)                          |

---

> **Updating Content:** To update personal details, add new projects, or change social links, edit **`src/data/portfolio.js`**—no component code modifications required!

---

## 👤 Author & Contact

**Suhail Ahmad Sheikh**  
_Software Engineer (Frontend)_

- 🌐 **Portfolio URL:** [https://dev-suhail.netlify.app/](https://dev-suhail.netlify.app/)
- 📧 **Email:** [dev.sheikhsuhail@gmail.com](mailto:dev.sheikhsuhail@gmail.com)
- 💼 **LinkedIn:** [Suhail8493](https://www.linkedin.com/in/Suhail8493)
- 🐙 **GitHub:** [Dev-SheikhSuhail](https://github.com/Dev-SheikhSuhail)
- 📍 **Location:** Pampore, Srinagar, J & K, India

---

_Built with passion using **React**, **Vite**, **TypeScript/JavaScript**, and **Tailwind CSS**._
