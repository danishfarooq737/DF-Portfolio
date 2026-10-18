# Danish Farooq — Full-Stack MERN Portfolio

[![Live Portfolio](https://img.shields.io/badge/Live_Portfolio-df--portfolio.onrender.com-00c853?style=for-the-badge&logo=render&logoColor=white)](https://df-portfolio.onrender.com)
[![GitHub Profile](https://img.shields.io/badge/GitHub-danishfarooq737-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/danishfarooq737)
[![WhatsApp](https://img.shields.io/badge/WhatsApp-Chat-25D366?style=for-the-badge&logo=whatsapp&logoColor=white)](https://wa.me/923215271609)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Connect-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/danish-farooq-511383422/)

A high-performance developer portfolio showcasing 12 production-grade web applications. Engineered with a **Liquid Glass** aesthetic, continuous **dual-track infinite marquee animations**, responsive category filters, and an accessible stationary grid alternative.

---

## 🌟 Showcased Projects Directory (12 Verified Live Demos)

Every project listed below has been verified with an active HTTP 200 health check and features direct access to both its live deployment and open-source GitHub repository:

| # | Project Name | Tech Stack | Live Demo | Source Code | Verified Deployment |
|---|--------------|------------|-----------|-------------|---------------------|
| 1 | **DF CollabVerse** *(Flagship)* | React, Node.js, Express, MongoDB, Socket.io, JWT | [Live Demo](https://df-collabverse-app.onrender.com/) | [GitHub](https://github.com/danishfarooq737/DF-Collabverse-APP) | 🟢 Render (Production) |
| 2 | **DF Management Tool** | React, Vite, Tailwind CSS, Node.js, Express, MongoDB | [Live Demo](https://df-management-tool.onrender.com) | [GitHub](https://github.com/danishfarooq737/DF-Management-Tool-) | 🟢 Render (Production) |
| 3 | **DF Foodz** | React, Node.js, Express, MongoDB, Stripe | [Live Demo](https://df-foodz.onrender.com) | [GitHub](https://github.com/danishfarooq737/DF-Foodz) | 🟢 Render (Production) |
| 4 | **DF Blogs** | React, Vite, Node.js, Express, MongoDB, JWT Auth | [Live Demo](https://df-blogs.onrender.com) | [GitHub](https://github.com/danishfarooq737/DF-Blogs) | 🟢 Render (Production) |
| 5 | **DF Library System** | React, Node.js, Express, MongoDB, JWT Auth | [Live Demo](https://df-library-system.onrender.com) | [GitHub](https://github.com/danishfarooq737/DF-Library-System) | 🟢 Render (Production) |
| 6 | **DF Travel Booking System** | React, Node.js, Express, MongoDB, Stripe | [Live Demo](https://df-travel-booking-system.onrender.com) | [GitHub](https://github.com/danishfarooq737/DF-Travel-Booking-System) | 🟢 Render (Production) |
| 7 | **DF E-Commerce Store** | React, Node.js, Express, MongoDB, Stripe | [Live Demo](https://df-store-website.onrender.com) | [GitHub](https://github.com/danishfarooq737/DF-Store-Website) | 🟢 Render (Production) |
| 8 | **DF Freelancer Marketplace** | React, Redux Toolkit, Node.js, Express, MongoDB | [Live Demo](https://df-maketplace.onrender.com) | [GitHub](https://github.com/danishfarooq737/DF-Maketplace) | 🟢 Render (Production) |
| 9 | **DF Social Network** | React, Node.js, Express, MongoDB, Socket.io, JWT | [Live Demo](https://social-network-frontend-5eu0.onrender.com/) | [GitHub](https://github.com/danishfarooq737/Social-Network) | 🟢 Render (Production) |
| 10 | **DF Music Player** | React, HTML5 Audio, Node.js, Express, MongoDB | [Live Demo](https://df-musicplayer.onrender.com) | [GitHub](https://github.com/danishfarooq737/MusicPlayer) | 🟢 Render (Production) |
| 11 | **Personal Portfolio** | HTML5, CSS3, JavaScript (Liquid Glass) | [Live Demo](https://df-portfolio.onrender.com) | [GitHub](https://github.com/danishfarooq737/DF-Portfolio) | 🟢 Render (Production) |
| 12 | **To-Do List App** | HTML5, CSS3, JavaScript, localStorage | [Live Demo](https://danishfarooq737.github.io/todolist/) | [GitHub](https://github.com/danishfarooq737/todolist) | 🟢 GitHub Pages |

---

## 💎 Liquid Glass UI Architecture

- **Translucent Glass Materials**: Layered backdrop blur (`backdrop-filter: blur(16px)`), specular edge highlights (`box-shadow: inset 0 1px 1px rgba(255, 255, 255, 0.2)`), and refined border refraction.
- **Ambient Chromatic Canvas**: Fixed deep obsidian background with multi-point radial gradients that shift subtly as light passes through translucent UI components.
- **Floating Glass Navigation**: Frosted navbar with an integrated live scroll-progress bar, responsive mobile menu drawer, and quick contact action pills.
- **Graceful Fallbacks**: Comprehensive `@supports not (backdrop-filter: blur(1px))` queries providing solid, high-contrast dark slate surfaces on older browsers.

---

## ⚡ Infinite Marquee Animation System

- **Seamless Dual-Track Motion**: Two offset horizontal marquee tracks gliding continuously:
  - **Row 1 (Glide Left, 55s)**: Flagship CollabVerse, Management Tool, Foodz, Blogs, Library System, Travel Booking System.
  - **Row 2 (Glide Right, 58s)**: E-Commerce Store, Freelancer Marketplace, Social Network, Music Player, Portfolio, To-Do App.
- **Zero-Jump Mathematical Loop**: Uses GPU-accelerated CSS keyframe transforms (`translate3d(calc(-100% - 24px), 0, 0)`) matching cloned card clusters for genuinely continuous motion with zero blank gaps or resets.
- **Instant Pause on Interaction**: Animation automatically pauses on hover (`:hover`) and when any link inside a card receives keyboard focus (`:focus-within`), allowing visitors and screen readers to inspect links effortlessly.
- **Interactive Controls Bar**:
  - **Pause / Resume**: Dedicated control button to freeze or resume card movement at any time.
  - **Grid View Toggle**: One-click switcher allowing recruiters to toggle between the continuous infinite marquee stream and a clean, stationary 3-column responsive grid.
  - **Smart Category Filtering**: Recruiter filter pills (`All`, `MERN`, `E-Commerce & Booking`, `Real-Time & Social`, `Front-End & Tools`) dynamically illuminate matching cards with a gold specular glow while softly dimming non-matching cards without breaking the infinite marquee momentum.
- **Accessibility & Reduced Motion**: Full compliance with `@media (prefers-reduced-motion: reduce)`. Motion-sensitive environments automatically disable continuous scrolling and display an accessible, touch/trackpad-scrollable card strip or stationary grid. Cloned cards use `aria-hidden="true"` and `tabindex="-1"` on duplicate links to preserve clean keyboard tab sequences.

---

## 🌐 Cross-Browser Compatibility

Tested and verified for consistent rendering and interaction in:
- Google Chrome & Chromium-based browsers
- Mozilla Firefox
- Apple Safari (macOS & iOS WebKit)
- Microsoft Edge

---

## 💻 Local Setup

No build step or dependencies required. Simply clone and open:

```bash
git clone https://github.com/danishfarooq737/DF-Portfolio.git
cd DF-Portfolio
# Open index.html directly in any web browser
```
