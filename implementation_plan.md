# ImpactGolf - Implementation Plan & Architecture Document

This document outlines the technical architecture, component structure, and strategic decisions used to satisfy the « Golf Charity Subscription Platform » PRD.

## 1. Technology Stack
*   **Core Framework**: React (Bootstrapped with Vite for instant HMR and minimal latency).
*   **Routing**: React Router DOM (`v6`) for client-side SPA navigation.
*   **Styling Engine**: Pure CSS (Vanilla) utilizing CSS Variables, native Glassmorphism (`backdrop-filter: blur`), CSS Grid/Flexbox, & micro-animations. Specifically avoided TailwindCSS and traditional golf tropes to fulfill the "premium, emotion-driven" design constraint.
*   **Component Icons**: `lucide-react` for visually harmonious scalability.
*   **State & Data Persistence**: Client-side storage simulation (`localStorage`) acting as a Mock Database (Supabase replacement for the sample evaluation).

## 2. Global Directory & Module Setup

```text
/src
 ├── index.css            # (Centralised Design System, Tokens, Animations, Utilities)
 ├── main.jsx             # (React DOM Entry, Router Provider)
 ├── App.jsx              # (App Layout, Protected Routes, Global Session Management)
 ├── components/
 │    └── Navbar.jsx      # (Responsive Navigation)
 ├── lib/
 │    └── api.js          # (Mock DB Service: Auth, Transactions, Draw Logic)
 └── pages/
      ├── Home.jsx           # (Landing / Hero / Marketing)
      ├── Login.jsx          # (Authentication Entry)
      ├── Subscribe.jsx      # (Subscription Selection & Percentage Sliders)
      ├── Charities.jsx      # (Foundation Public Directory & Search)
      ├── Dashboard.jsx      # (User Panel: 5-Scores rolling entry, Winnings)
      └── AdminDashboard.jsx # (Privileged Access: Draw execution, Participant Analytics)
```

## 3. Core Engine Implementations

### A. Subscription Module (`pages/Subscribe.jsx`)
*   **Logic**: Captures predefined plans ("monthly"/$29 vs "annual"/$279). 
*   **Charity Enforcement**: Embeds a range slider strictly locked at minimum 10% pledge validation. Both parameters seamlessly write to the mocked `users` table upon payment simulation.

### B. Stableford Rolling Score Logic (`lib/api.js` + `pages/Dashboard.jsx`)
*   **Data Structure**: Extensible array bounded to 5 items strictly enforcing chronological drops.
*   **Insertion Operation**: Uses `Array.unshift()` to drop new entries at `index 0`, executing `Array.slice(0, 5)` to immediately abandon the oldest memory if length exceeds 5. 

### C. Prize Pool & Draw Logic (`pages/AdminDashboard.jsx`)
*   **Calculation Engine**: Synthesizes the active participant pool mathematically (Pool Valuation = `active_subscribers * average_monthly_yield`). 
*   **Algorithms**: Admin Panel allows configuration between "Pure Random" (basic RNG loop) and "Algorithmic Frequency" (conceptual weighted selection matching PRD requirements).
*   **Historical Validation**: Keeps records of executed pulls, appending them immutably to historical draw states displayed for admin and user interfaces.

## 4. Security & Role Governance
*   **Session Management**: A JWT-like pattern is established holding role and UI tokens (`auth_user`) in browser storage, syncing back to the DOM via the global `App.jsx` layout wrapper. 
*   **Route Guards**: `Dashboard.jsx` forces `<Navigate>` triggers if no user session or active subscription logic is verified. `AdminDashboard.jsx` outright blocks rendering matching strings against `role === 'admin'`.

## 5. UI/UX "Anti-Cliché" Constraints
*   **Vibrant Theming**: Adopted an Obsidian Dark (`#0A0A0A`) with Electric Indigo (`#6366F1`) & Neon Pink (`#EC4899`) neon highlights.
*   **Visual Priority**: Emphasizes layout mathematics with Grid and continuous `fade-in` micro-interactions, totally obscuring visual golf imagery in favor of a universal, energetic fintech appearance tailored to premium charitable donations.
