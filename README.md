<p align="center">
  <h1 align="center">🧘 StretchFlow</h1>
  <p align="center">
    <strong>Smart stretch reminders & guided exercises to keep you flexible throughout the day.</strong>
  </p>
  <p align="center">
    <a href="#-features">Features</a> •
    <a href="#%EF%B8%8F-tech-stack">Tech Stack</a> •
    <a href="#-architecture">Architecture</a> •
    <a href="#-getting-started">Getting Started</a> •
    <a href="#-user-guide">User Guide</a>
  </p>
</p>

---

## 🎯 Objectives

StretchFlow was built to solve a simple problem: **people who sit for hours forget to move**. The app provides:

1. **Curated Stretch Library** — 30+ exercises across 7 body categories with step-by-step instructions and muscle targeting data.
2. **Smart Category Selection** — Filter stretches by body area (neck, shoulders, back, hips, legs, wrists, full-body) and difficulty level to build routines that match your needs.
3. **Guided Timer Sessions** — Follow along with a hands-free circular countdown timer that auto-advances between stretches with transition cues.
4. **Stretch Alert Notifications** — Browser notifications remind you to stretch at configurable intervals (30–120 min), with quiet hours and contextual stretch suggestions per notification.

---

## ✨ Features

| Feature | Description |
|---------|-------------|
| 🔍 **Browse & Filter** | Search stretches by name, muscle, or keyword. Multi-select categories and difficulty levels. |
| ⏱️ **Guided Timer** | SVG circular countdown with auto-advance, 5-second transition screen, pause/skip/end controls. |
| 📦 **Session Presets** | One-click presets: Quick 5-min, Desk Break 10-min, Full Body 20-min. |
| 🔔 **Smart Notifications** | Browser Notification API with 22 motivational messages, random stretch suggestions, and quiet hours. |
| 📊 **Dashboard** | Streak tracking, personalized stretch suggestions, session history with ratings. |
| 🌙 **Dark Mode** | Automatic dark/light theme via `prefers-color-scheme`. |
| 📱 **Responsive** | Mobile-first with bottom navigation, desktop top nav. |
| 🔧 **PWA Ready** | Service worker for offline caching, `manifest.json` for installability. |

---

## 🛠️ Tech Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| **Framework** | [Next.js 16](https://nextjs.org/) (App Router) | Server Components, file-based routing, SSG |
| **Language** | TypeScript (strict mode) | Type safety across the codebase |
| **Styling** | [Tailwind CSS v4](https://tailwindcss.com/) + CSS Custom Properties | Utility classes + Organic Calm design tokens |
| **State** | [Zustand](https://github.com/pmndrs/zustand) | 3-slice store with persist middleware |
| **Validation** | [Zod](https://zod.dev/) | Runtime schema validation for all data types |
| **Fonts** | Google Fonts (Outfit + Inter) | Display headings + readable body text |
| **Notifications** | Web Notification API + Service Worker | Scheduled stretch reminders with push support |
| **Build** | Turbopack | Fast HMR and builds |

---

## 📐 Architecture

```
stretchflow/
├── public/
│   ├── sw.js                    # Service worker (offline + push)
│   └── manifest.json            # PWA manifest
│
└── src/
    ├── app/
    │   ├── (marketing)/         # Landing page + About (public)
    │   │   ├── layout.tsx       # Floating navbar layout
    │   │   ├── page.tsx         # Hero, features, CTAs
    │   │   └── about/page.tsx
    │   │
    │   ├── (app)/               # Authenticated app shell
    │   │   ├── layout.tsx       # Top nav + mobile bottom nav
    │   │   ├── dashboard/       # Home: streak, suggestions, history
    │   │   ├── stretches/       # Browse grid + [id] detail
    │   │   ├── session/         # Builder + guided timer
    │   │   └── settings/        # Notification preferences
    │   │
    │   ├── globals.css          # Organic Calm design system tokens
    │   ├── layout.tsx           # Root layout + SEO metadata
    │   └── not-found.tsx        # Custom 404
    │
    ├── components/              # 10 client components
    │   ├── CategoryFilter.tsx   # Multi-select category grid
    │   ├── StretchCard.tsx      # Individual stretch card
    │   ├── StretchGrid.tsx      # Filtered grid with count
    │   ├── StretchDetailClient.tsx
    │   ├── SessionBuilder.tsx   # Presets + sortable list
    │   ├── GuidedTimer.tsx      # Circular timer + controls
    │   ├── DashboardClient.tsx  # Dashboard widgets
    │   ├── NotificationBanner.tsx
    │   └── NotificationSettings.tsx
    │
    ├── store/
    │   └── useStretchStore.ts   # Zustand (library + session + prefs)
    │
    └── lib/
        ├── types/index.ts       # Zod schemas + TypeScript types
        ├── data/stretches.ts    # 30 stretch exercises
        ├── notifications.ts     # Notification API wrapper
        └── notification-content.ts  # Messages + suggestions
```

### Data Flow

```
┌─────────────┐     ┌──────────────┐     ┌─────────────────┐
│  Stretch     │────▶│  Zustand     │────▶│  Components     │
│  Data (30)   │     │  Store       │     │  (React 19)     │
│  /lib/data/  │     │  3 slices    │     │  useShallow +   │
│              │     │  + persist   │     │  useMemo        │
└─────────────┘     └──────────────┘     └─────────────────┘
                           │
                    ┌──────▼──────┐
                    │ localStorage │
                    │ (persisted)  │
                    └─────────────┘
```

### Key Design Decisions

- **Server/Client Split**: Browse pages use Server Components for data, Client Components for interactivity — keeping the JS bundle lean.
- **Zustand + useShallow**: React 19 strict `useSyncExternalStore` requires stable selector returns. All derived selectors use `useShallow` and `useMemo`.
- **Static Generation**: All 30 stretch detail pages are statically generated at build time via `generateStaticParams`.
- **CSS Custom Properties**: Design tokens live in CSS variables (not Tailwind config) for runtime theme switching.

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** 18.17 or later
- **npm** 9+ (or pnpm/yarn)

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/stretchflow.git
cd stretchflow

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
# Create optimized build
npm run build

# Start production server
npm start
```

### Project Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server with Turbopack HMR |
| `npm run build` | Create production build (37 static pages) |
| `npm start` | Serve production build |
| `npm run lint` | Run ESLint |

---

## 📖 User Guide

### 1. Browse Stretches

Navigate to **Stretches** from the top navigation bar.

- **Filter by category**: Click one or more category cards (Neck, Shoulders, Back, Hips, Legs, Wrists, Full Body) to narrow results. Active filters show a green border.
- **Filter by difficulty**: Use the pill buttons (Beginner, Intermediate, Advanced) below the categories.
- **Search**: Type in the search bar to find stretches by name, description, or muscle group.
- **View details**: Click any stretch card title to see full instructions, muscles targeted, and duration.
- **Add to session**: Click the green "Add to Session" button on any card to queue it.

### 2. Build a Session

Navigate to **Session** to see the session builder and guided timer side by side.

- **Quick presets**: Click "Quick 5-min", "Desk Break 10-min", or "Full Body 20-min" to auto-populate your session.
- **Custom session**: Add individual stretches from the Browse page, then reorder using the ▲/▼ arrows.
- **Remove stretches**: Click the ✕ button next to any stretch.
- **Start**: When ready, click "Start Session →" in the sticky bottom bar.

### 3. Guided Timer

Once a session is started:

- A **circular countdown timer** shows remaining time for the current stretch.
- **Instructions** are displayed below the timer.
- The timer **auto-advances** to the next stretch with a 5-second "Get Ready" transition.
- Use the controls:
  - **Pause/Resume** — Freeze or continue the timer.
  - **Skip** — Jump to the next stretch immediately.
  - **End** — Stop the session early (asks for confirmation).
- After completing all stretches, rate the session 1–5 stars and save.

### 4. Set Up Notifications

Navigate to **Settings** to configure stretch reminders.

1. **Enable Reminders** — Toggle the switch. You'll be prompted to allow browser notifications.
2. **Choose interval** — Select how often to be reminded: every 30, 45, 60, 90, or 120 minutes.
3. **Set quiet hours** — Pick a start and end time during which no notifications will fire (e.g., 10 PM – 7 AM).
4. **Test** — Click "Send Test Notification" to preview what you'll receive.

Each notification includes:
- A motivational message (rotates through 22 unique messages)
- A suggested stretch from your focus categories
- Click the notification to open the app directly

### 5. Dashboard

The **Dashboard** is your home base:

- **Greeting** — Time-of-day aware welcome message.
- **Streak** — Tracks consecutive days with at least one completed session.
- **Quick Actions** — One-tap access to Start a Stretch, Browse Stretches, or Set Up Reminders.
- **Suggestions** — 3 stretches recommended based on your focus categories.
- **Recent Sessions** — Last 5 completed sessions with date, duration, and rating.

---

## 🏗️ Stretch Categories

| Category | Stretches | Example |
|----------|-----------|---------|
| 🦒 Neck | 4 | Side Neck Tilt, Chin Tuck |
| 💪 Shoulders | 4 | Cross-Body Shoulder, Doorway Chest Stretch |
| 🔙 Back | 4 | Cat-Cow, Seated Spinal Twist |
| 🦴 Hips | 4 | Kneeling Hip Flexor, Pigeon Pose |
| 🦵 Legs | 4 | Standing Quad Stretch, Wall Calf Stretch |
| 🤚 Wrists | 4 | Wrist Flexor Stretch, Prayer Stretch |
| 🧘 Full Body | 4 | Sun Salutation A, World's Greatest Stretch |

Each stretch includes: name, description, category, difficulty, duration, step-by-step instructions, and muscles targeted.

---

## 📂 Key Files Reference

| File | Purpose |
|------|---------|
| `src/lib/types/index.ts` | All TypeScript types + Zod validation schemas |
| `src/lib/data/stretches.ts` | 30 stretch exercise definitions |
| `src/store/useStretchStore.ts` | Zustand store (library, session, preferences slices) |
| `src/lib/notifications.ts` | Notification API: permission, scheduling, test |
| `src/lib/notification-content.ts` | Smart notification messages + quiet hours |
| `src/app/globals.css` | Organic Calm design system tokens |
| `public/sw.js` | Service worker for offline + push |

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
