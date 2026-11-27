# Trainlyze — Modern Fitness & Workout SaaS Landing Page

> **TRAIN. TRACK. TRANSFORM.**  
> A premium, dark-themed, production-ready SaaS landing page for an advanced workout and fitness intelligence platform.

![Trainlyze Preview](assets/images/logo.svg)

---

## 📌 Project Overview

**Trainlyze** is a modern, responsive, and high-performance SaaS landing page built for an athlete-centric workout tracking platform. It is engineered with modern frontend design principles, clean typography, glassmorphism, soft glowing neon accents, and interactive data visualization.

- **Brand:** Trainlyze
- **Tagline:** TRAIN. TRACK. TRANSFORM.
- **Theme:** Dark SaaS Aesthetic (`#0B0F14`, `#111821`, `#151D27`, `#B6F23A`)
- **Category:** Health, Fitness & Performance SaaS

---

## ✨ Features & Architecture

### 1. Sticky Navigation Bar & Mobile Drawer
- Transparent glassmorphic header with `backdrop-filter: blur(20px)` and scroll-detection elevation.
- Custom vector SVG Trainlyze fitness logo.
- Smooth scroll navigation links with active **Scrollspy** indicator.
- Fully accessible mobile drawer with hamburger toggle animation, ARIA expanded state, and ESC key support.
- One-click interactive **Log In** and **Get Started** modal triggers.

### 2. High-Impact Hero Section
- Bold, inspiring headline: `"BUILD YOUR STRONGER SELF."` with gradient text styling.
- Subtitle emphasizing scientific training, progressive tracking, and transformation.
- Dual call-to-action buttons (`Start Your Journey` & `Explore Features`).
- Social proof trust metrics:
  - **10,000+** Active Members (with community avatar stack)
  - **500+** Workouts
  - **4.9 / 5** User Rating (with glowing star rating)
- Visual athlete showcase with **4 interactive floating stat cards**:
  - Weekly Activity bar chart (92% goal reached, +18% vs last week)
  - Calories Tracking card with radial progress bar (840 / 1,000 kcal)
  - Workout Streak badge (18 Days Active Streak, Personal Record)
  - Live Heart Rate Zone pill (142 BPM • Peak Performance)

### 3. Core Features Section
- 6 rounded feature cards with neon lime glow, icon elevation, and micro-metric badges:
  1. **Smart Workout Plans:** Personalized AI plans based on individual fitness goals and equipment.
  2. **Progress Tracking:** Rep-by-rep volume logging, RPE, rest timers, and estimated 1RM.
  3. **Performance Analytics:** Muscle fatigue balance, weekly volume, and recovery curves.
  4. **Goal Setting:** Predictive milestone tracking and hypertrophy targets.
  5. **Workout Library:** 500+ routines from powerlifting to HIIT and mobility.
  6. **Daily Motivation:** Streaks, badges, squad leaderboards, and habit momentum.

### 4. Interactive Product Dashboard Mockup
- Pure HTML5 and CSS3 dashboard simulation replicating a real SaaS application interface (`app.trainlyze.com`):
  - macOS-style window controls and live sync indicator.
  - 4 KPI cards: Total Volume (42,850 kg), Calories Burned (3,420 kcal), Duration (6h 45m), and Active Streak (18 Days).
  - Interactive Weekly Activity Bar Chart with hover tooltips and peak day highlight.
  - Monthly Hypertrophy Milestone progress bar (82% complete).
  - Recent Workout History log with PR badges.

### 5. Interactive Workout Split & Volume Estimator
- Custom interactive tool allowing visitors to select their goal (Strength, Hypertrophy, Conditioning) and weekly training frequency (3 to 6 days).
- Live calculation of recommended split names, weekly sets, estimated caloric output, and daily schedules.

### 6. How It Works (3-Step Workflow)
- Connected 3-step visual workflow:
  - **STEP 01 — Create Your Profile:** Baseline metrics and equipment calibration.
  - **STEP 02 — Start Training:** Structured workout guidance with automatic rest intervals.
  - **STEP 03 — Track Your Progress:** Performance curves and verified PR milestones.

### 7. Dynamic Pricing Tiers with Annual Toggle
- **Monthly / Yearly switch** that calculates a **20% discount**:
  - **Starter:** $0/month (Free forever)
  - **Pro (Most Popular):** $12/month (or $9.60/month billed yearly) with glowing neon lime border and popular badge.
  - **Elite:** $24/month (or $19.20/month billed yearly) for competitive athletes.
- Interactive plan selection with instant feedback notifications.

### 8. Athlete Testimonials
- Realistic reviews with verified athlete badges, 5-star ratings, and tangible PR achievements (+25kg Squat PR, 10k PR: 41:20, 180 Days Consistent).

### 9. Functional FAQ Accordion
- 6 key questions with smooth accordion transitions, accessible keyboard interactions, and ARIA attributes:
  - What is Trainlyze?
  - Is Trainlyze free to use?
  - Can I cancel my subscription anytime?
  - Does Trainlyze work on mobile?
  - How can I track my progress?
  - Which plan is right for me?

### 10. High-Conversion Final CTA & Footer
- Glowing neon call-to-action banner.
- Newsletter subscription form with real-time email validation, error handling, and animated success confirmation.
- Social media links, legal terms, and smooth floating back-to-top button.

---

## 🛠️ Technology Stack

| Technology | Purpose |
| :--- | :--- |
| **HTML5** | Semantic structure, landmarks, ARIA accessibility, metadata, and Open Graph tags |
| **CSS3** | Custom properties (CSS variables), Flexbox, CSS Grid, animations, and glassmorphism |
| **Vanilla JavaScript (ES6+)** | DOM manipulation, state management, scroll listeners, and form validation |
| **Google Fonts** | Plus Jakarta Sans & Inter |
| **Font Awesome 6** | Clean vector icons |
| **SVG** | Scalable vector graphics for branding and athletic silhouettes |

*Zero external runtime dependencies. No React, Vue, Angular, or backend required.*

---

## 📂 Project Structure

```text
trainlyze-landing-page/
│
├── index.html                  # Semantic landing page structure
├── css/
│   └── style.css               # Complete dark SaaS design system
├── js/
│   └── script.js               # Interactive Vanilla JS features & validation
├── assets/
│   └── images/
│       ├── logo.svg            # Custom Trainlyze brand mark
│       ├── hero-athlete.svg    # High-resolution athletic vector fallback
│       ├── avatar-marcus.svg   # Testimonial avatar
│       ├── avatar-elena.svg    # Testimonial avatar
│       ├── avatar-david.svg    # Testimonial avatar
│       ├── avatar-user1.svg    # Community avatar
│       ├── avatar-user2.svg    # Community avatar
│       └── avatar-user3.svg    # Community avatar
│
└── README.md                   # Documentation and deployment guide
```

---

## 🚀 How to Run Locally

Because this project is built entirely with standard web technologies (HTML, CSS, Vanilla JS), you can run it instantly using any local static file server or directly in the browser:

### Option 1: Double Click (Simplest)
Open `trainlyze-landing-page/index.html` directly in Google Chrome, Microsoft Edge, Mozilla Firefox, or Safari.

### Option 2: Using VS Code Live Server
1. Open the `trainlyze-landing-page` folder in Visual Studio Code.
2. Click **Go Live** on the bottom status bar (using the Live Server extension).
3. The page will open at `http://127.0.0.1:5500/`.

### Option 3: Using Python HTTP Server
Run the following command in your terminal inside the project directory:
```bash
# Python 3
python -m http.server 8000
```
Then visit: `http://localhost:8000`

### Option 4: Using Node.js `serve` / `npx`
```bash
npx serve .
```

---

## 🌐 Deployment Instructions for Vercel

You can deploy Trainlyze to **Vercel** in less than 2 minutes with zero configuration:

### Method 1: Using the Vercel CLI
1. Install Vercel globally (if not already installed):
   ```bash
   npm i -g vercel
   ```
2. Navigate to the project directory:
   ```bash
   cd trainlyze-landing-page
   ```
3. Run the deploy command:
   ```bash
   vercel
   ```
4. Follow the brief prompts:
   - *Set up and deploy?* **Y**
   - *Which scope?* Select your Vercel account.
   - *Link to existing project?* **N**
   - *Project name?* `trainlyze-fitness`
   - *In which directory is your code located?* `./`
5. To deploy directly to production:
   ```bash
   vercel --prod
   ```

### Method 2: Deploying via GitHub to Vercel
1. Push your repository to GitHub.
2. Go to [vercel.com](https://vercel.com) and log in.
3. Click **"Add New Project"** and select your GitHub repository.
4. Set the **Root Directory** to `trainlyze-landing-page` (or `./` if deployed from the project root).
5. Framework Preset: **Other** (Static Site).
6. Click **Deploy**. Vercel will assign a production URL (e.g., `https://trainlyze.vercel.app`).

---

## 📱 Responsive Screen Sizes Verified

The layout has been tested across mobile-first breakpoints:

- **320px — 375px:** iPhone SE / small Android devices (compact stacked layout, no horizontal scroll)
- **375px — 425px:** iPhone 12/13/14/15, Samsung Galaxy (optimized spacing, custom touch targets)
- **768px:** iPad Mini / Tablets (2-column grids, collapsible drawer)
- **1024px:** iPad Pro / Small Laptops (desktop navigation, side-by-side dashboard)
- **1280px:** Standard Desktop & MacBook screens
- **1440px+:** Ultra-wide displays (centered container constraint at 1360px)

---

## ♿ Accessibility & Performance

- **Semantic Landmark Elements:** `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`.
- **Skip Link:** Keyboard users can press `Tab` on load to bypass navigation directly to `#main-content`.
- **Keyboard Navigation:** Full focus management for modals, accordions, and buttons.
- **Prefers-Reduced-Motion:** Automatically disables floating loops and counters when the user enables reduced motion in their OS.
- **Color Contrast:** Evaluated against WCAG 2.1 AA standards for high contrast readability on dark backgrounds.

---

## 📄 License & Credits

- **Author:** Senior Frontend Developer
- **Brand:** Trainlyze
- **Copyright:** &copy; 2026 Trainlyze Inc. All rights reserved.
#   S a a s - L a n d i n g - P a g e  
 #   S a a s L a n d i n g P a g e  
 