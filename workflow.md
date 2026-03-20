# ImpactGolf - Application Workflow & User Journey

This document outlines the step-by-step lifecycle and operational workflow of the Golf Charity Subscription Platform.

## 1. Visitor to Subscriber Journey

**Step 1.1: Landing & Discovery**
*   **Action**: A public visitor arrives at the `Home.jsx` page.
*   **Experience**: They are greeted with dynamic glassmorphic visuals contrasting "Charity" with "Performance". The Call-To-Action (CTA) guides them to explore the platform or subscribe directly.

**Step 1.2: Exploring Charities**
*   **Action**: Visitor explores the `/charities` route.
*   **Experience**: They can search and filter the live directory of supported foundations, reading about their impact statements and upcoming events (managed centrally by `api.js` mock).

**Step 1.3: Subscription Gate (`/subscribe`)**
*   **Action**: Visitor decides to click "Subscribe".
*   **Workflow**: 
    1.  The user selects a plan (Monthly @ $29 or Annual @ $279).
    2.  The user targets a specific Charity from a dropdown.
    3.  The user enforces a minimum **10% Pledge** via a strict range slider, scaling up to 100% impact.
    4.  *Validation Check*: If they are unauthenticated, they are redirected to `/login` to create a mock session, otherwise, the subscription activates, mapping `charityId` and `charityPercentage` to their account record.

## 2. Subscriber Daily Workflow (Performance)

**Step 2.1: The Impact Dashboard (`/dashboard`)**
*   **State Check**: Global routing (`App.jsx`) continuously verifies `user.subscription.status === 'active'`. If lapsed, the dashboard forcefully ejects them back to the subscription gate.

**Step 2.2: Stableford Entry Window**
*   **Action**: The user inputs a score (1–45).
*   **Algorithm**: The API executes `user.scores.unshift(newScore)` and truncates via `.slice(0,5)`. 
*   **Real-time Update**: The UI instantly reacts. The oldest score vanishes, and the new score crowns the top of the chronological "Recent 1" stack.

**Step 2.3: Draw Eligibility Qualification**
*   **Action**: The system monitors the score log array length.
*   **State**: Until exactly 5 valid entries exist, the Draw Notification reads "Pending: Log X more scores." 
*   **Completion**: Once 5 elements exist, the user enters a "Fully Qualified" status for the upcoming draw sequence.

## 3. Draw Engine & Admin Workflow

**Step 3.1: Admin Verification**
*   **Action**: The platform Administrator logs in (`admin@heroes`).
*   **State Check**: The router recognizes the `admin` role mapping and redirects to `/admin` (`AdminDashboard.jsx`).

**Step 3.2: Execution Environment**
*   **Overview Map**: The administrator observes total active subscribers (`activeSubs`) and mathematically generated "Monthly Prize Pools".
*   **System Configuration**: The admin sets the Engine Logic:
    *   *Pure Random*: A standard RNG extracting 5 winning integers.
    *   *Algorithmic Frequency*: (Conceptual) A weighted algorithm designed to combat frequently submitted typical scores by prioritizing anomalies.

**Step 3.3: Execution & Distribution**
*   **Action**: Admin triggers `Execute Draw`.
*   **Data Flow**:
    1.  A new UUID draw string is generated.
    2.  The "Winning Numbers" are solidified.
    3.  A mock validation routine identifies "Winners" across the active subscriber base.
    4.  The new global draw is appended (`unshifted`) to the historical draw state list.
    5.  *(Theoretical Flow)*: Winnings are mathematically distributed according to PRD bounds (40% Jackpot, 35% 4-number, 25% 3-number), depositing into the user's `user.winnings` integer, and updating their Dashboard view simultaneously.
