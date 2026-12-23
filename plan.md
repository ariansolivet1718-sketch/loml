# OUR LITTLE STORY ♡ Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a complete React/Vite/Tailwind single-page romantic experience with six sequential pages: anniversary gate, sentence-by-sentence welcome, letter, scratch-card memories, respectful final question, and conditional date planner.

**Architecture:** Use a single `App.jsx` page-flow controller and a small shared state object for progression and date-planner selections. Each page is an isolated component tree under `src/pages/`, with reusable UI primitives, editable content in `src/data/`, and Framer Motion for transitions. No backend is required for this version; anniversary validation and date proposals are client-side and must not be presented as secure protection.

**Tech Stack:** React 18+, Vite, JavaScript/JSX, Tailwind CSS, Framer Motion, Lucide React, Vitest + React Testing Library.

**Spec:** User-provided “OUR LITTLE STORY ♡” project specification, sections 1–15. Key requirements are copied into Global Constraints below.

## Global Constraints

- Build a new project in the current workspace; do not replace an existing stack.
- Use React functional components and hooks, JavaScript/JSX, not TypeScript.
- Use Vite as the development environment.
- Use Tailwind CSS for styling.
- Use Framer Motion for page transitions and animations.
- Use Lucide React for icons; do not mix icon libraries.
- Keep personal copy and selectable activities in `src/data/`.
- Preserve date/time/activity selections while navigating backward and forward.
- Mobile-first responsive layout; no horizontal scrolling.
- Respect `prefers-reduced-motion`.
- Use the palette exactly: Soft Blush `#F8DDE3`, Cream `#FFF9F5`, Dusty Rose `#D99AA8`, Mauve `#B77C91`, Warm Brown `#70545B`, White `#FFFFFF`.
- Use Playfair Display for headings and Inter or DM Sans for body text.
- Anniversary validation is client-side in this plan and must be described as a memory check, not secure access control.
- Do not expose private credentials or email/API keys in frontend code.
- Date selections are proposals only; no real-world appointment is created.
- Avoid unnecessary dependencies and duplicated code.
- Keep the browser console free of avoidable errors.
- Every interactive control must be keyboard accessible and have an accessible name.
- Every task must leave the app in a runnable state.

## Review Focus

- **Wrong anniversary format or ambiguous date entry:** Accept the configured anniversary exactly as `MMDD` or `YYYYMMDD`, display a gentle error for invalid/incorrect input, and never advance on failure. Owner: Task 2.
- **Scratch-card reveal on touch and mouse:** Support touch/mouse scratching, track percentage, reveal at `>= 60%`, and provide the fallback button. Owner: Task 6.
- **Back-navigation state loss:** Date, time, activity, and custom note must remain selected after moving between planner steps. Owner: Task 9.
- **Reduced motion:** All Framer Motion sequences must collapse to minimal opacity/position changes when `prefers-reduced-motion: reduce` is active. Owner: Task 1 and every animation-heavy task.
- **Page progression integrity:** Users must never skip Page 05 into Page 06 without choosing YES, and must never lose the ability to choose NOT YET. Owner: Task 8.

---

## File Map

Create the following files:

| File | Responsibility |
|---|---|
| `index.html` | Entry document and Google Fonts links |
| `package.json` | Vite/React/Tailwind/Framer Motion/Lucide/Vitest dependencies and scripts |
| `vite.config.js` | Vite and Vitest configuration |
| `tailwind.config.js` | Color/font token definitions |
| `postcss.config.js` | Tailwind/PostCSS configuration |
| `src/main.jsx` | React root mount |
| `src/index.css` | Tailwind layers, base typography, and reduced-motion CSS |
| `src/App.jsx` | Page flow, shared progression, and selection state |
| `src/data/welcomeMessages.js` | Seven editable welcome sentences |
| `src/data/letterContent.js` | Editable letter paragraphs and signature |
| `src/data/dateActivities.js` | Eight activity options |
| `src/data/config.js` | Editable anniversary value and date-planner settings |
| `src/utils/dateHelpers.js` | Date formatting, past-date detection, and validation helpers |
| `src/hooks/useDateSelection.js` | Persistent date/time/activity/note state |
| `src/components/ui/Button.jsx` | Primary/secondary/ghost buttons |
| `src/components/ui/Card.jsx` | Reusable rounded card surface |
| `src/components/ui/ProgressIndicator.jsx` | Step/progress display |
| `src/components/layout/PageTransition.jsx` | Shared animated page wrapper |
| `src/components/anniversary/AnniversaryGate.jsx` | Page 01 orchestration |
| `src/components/anniversary/IPhoneKeypad.jsx` | Numeric keypad UI |
| `src/components/anniversary/UnlockAnimation.jsx` | Success/unlock animation |
| `src/components/welcome/InteractiveWelcome.jsx` | Page 02 screen controller |
| `src/components/welcome/SentenceScreen.jsx` | One-sentence presentation |
| `src/components/letter/LetterPage.jsx` | Page 03 letter presentation |
| `src/components/memories/ScratchCard.jsx` | Canvas scratch interaction |
| `src/components/memories/MemoryCollage.jsx` | Hidden collage image layer |
| `src/components/final/FinalQuestion.jsx` | Page 05 YES/NOT YET experience |
| `src/components/date-planner/DateCalendar.jsx` | Interactive calendar |
| `src/components/date-planner/TimeSelector.jsx` | Preset/custom time selection |
| `src/components/date-planner/ActivitySelector.jsx` | Activity cards/custom activity |
| `src/components/date-planner/DateSummary.jsx` | Review card |
| `src/components/date-planner/DateConfirmation.jsx` | Confirmation state and copy action |
| `src/pages/AnniversaryPage.jsx` | Page 01 page shell |
| `src/pages/WelcomePage.jsx` | Page 02 page shell |
| `src/pages/LetterPage.jsx` | Page 03 page shell |
| `src/pages/MemoriesPage.jsx` | Page 04 page shell |
| `src/pages/FinalQuestionPage.jsx` | Page 05 page shell |
| `src/pages/DatePlannerPage.jsx` | Page 06 page shell |
| `src/assets/images/memory-collage.jpg` | Editable personal collage placeholder |
| `tests/setup.js` | Vitest DOM setup |
| `tests/*.test.jsx` | Component/page tests |

---

## Tasks

### Task 1: Scaffold the React/Vite/Tailwind application

**Files:**
- Create: `package.json`, `vite.config.js`, `tailwind.config.js`, `postcss.config.js`, `index.html`, `src/main.jsx`, `src/index.css`, `src/App.jsx`, `tests/setup.js`

**Interfaces:**
- Consumes: none.
- Produces: `App.jsx` default export rendering the first placeholder page; `index.css` imports Tailwind; `package.json` exposes `dev`, `build`, `test`, and `test:watch` scripts.

- [ ] **Step 1: Write a failing smoke test**

Create `tests/app.test.jsx`:

```jsx
import { render, screen } from '@testing-library/react';
import App from '../src/App';

test('renders the application shell', () => {
  render(<App />);
  expect(screen.getByRole('main')).toBeInTheDocument();
});
```

- [ ] **Step 2: Run the smoke test and verify it fails**

Run: `npm test -- --run`
Expected: FAIL because `src/App.jsx` does not exist or does not render `<main>`.

- [ ] **Step 3: Create the Vite/React/Tailwind scaffold**

Create the files in the File Map with the required dependencies:

- runtime: `react`, `react-dom`
- animation: `framer-motion`
- icons: `lucide-react`
- dev: `vite`, `@vitejs/plugin-react`, `tailwindcss`, `postcss`, `autoprefixer`, `vitest`, `@testing-library/react`, `@testing-library/jest-dom`, `jsdom`

Configure `vite.config.js` with the React plugin and Vitest environment `jsdom`, plus `tests/setup.js`. Import `@testing-library/jest-dom` there.

Create `src/index.css` with `@tailwind base; @tailwind components; @tailwind utilities;`, the font-family base rules, and a global reduced-motion block disabling nonessential animation/transition durations.

- [ ] **Step 4: Add the exact design tokens**

In `tailwind.config.js`, define:

```js
colors: {
  blush: '#F8DDE3',
  cream: '#FFF9F5',
  rose: '#D99AA8',
  mauve: '#B77C91',
  warm: '#70545B',
  white: '#FFFFFF',
},
fontFamily: {
  heading: ['"Playfair Display"', 'serif'],
  body: ['Inter', '"DM Sans"', 'sans-serif'],
  decorative: ['"Cormorant Garamond"', 'cursive'],
}
```

In `index.html`, load Playfair Display and Inter from Google Fonts. Do not load a third icon font.

- [ ] **Step 5: Create a minimal `App.jsx`**

The root must render `<main className="min-h-screen bg-cream text-warm font-body">` containing a temporary “OUR LITTLE STORY ♡” heading. Do not implement page navigation yet.

- [ ] **Step 6: Run the smoke test and build**

Run: `npm test -- --run`
Expected: PASS.

Run: `npm run build`
Expected: successful production build with no errors.

- [ ] **Step 7: Commit**

```bash
git init
git add .
git commit -m "chore: scaffold romantic React application"
```

---

### Task 2: Build the anniversary gate and numeric keypad

**Files:**
- Create: `src/data/config.js`, `src/utils/dateHelpers.js`, `src/components/anniversary/IPhoneKeypad.jsx`, `src/components/anniversary/UnlockAnimation.jsx`, `src/components/anniversary/AnniversaryGate.jsx`, `src/pages/AnniversaryPage.jsx`
- Modify: `src/App.jsx`
- Test: `tests/dateHelpers.test.js`, `tests/IPhoneKeypad.test.jsx`, `tests/AnniversaryGate.test.jsx`

**Interfaces:**
- Consumes: `PageTransition` is not required yet; App uses a simple conditional page render.
- Produces:
  - `config.js` exports `ANNIVERSARY_INPUT` string, `ANNIVERSARY_DISPLAY` string, and `ANNIVERSARY_MESSAGE`.
  - `dateHelpers.js` exports `isValidAnniversaryInput(value: string): boolean` and `matchesAnniversary(value: string, expected: string): boolean`.
  - `IPhoneKeypad` props: `{ onDigit: (digit: string) => void; onBackspace: () => void; disabled?: boolean }`.
  - `AnniversaryGate` props: `{ onSuccess: () => void }`.
  - `App` state exposes `page: 0 | 1 | 2 | 3 | 4 | 5` and `advanceFromAnniversary()`.

- [ ] **Step 1: Write failing date-helper tests**

Create `tests/dateHelpers.test.js` with assertions:

- `isValidAnniversaryInput('')` is `false`.
- `isValidAnniversaryInput('12345')` is `false`.
- `isValidAnniversaryInput('12345678')` is `true`.
- `matchesAnniversary('12345678', '12345678')` is `true`.
- `matchesAnniversary('12345677', '12345678')` is `false`.
- `matchesAnniversary('123456', '12345678')` is `false`.

- [ ] **Step 2: Run tests to verify failure**

Run: `npm test -- --run tests/dateHelpers.test.js`
Expected: FAIL because helpers are missing.

- [ ] **Step 3: Implement `src/utils/dateHelpers.js`**

Implement the two exact exports using regex validation for 8 digits and a length-safe comparison. Do not parse into `Date`; this is a memory check.

- [ ] **Step 4: Add the editable anniversary config**

Create `src/data/config.js` exporting:

```js
export const ANNIVERSARY_INPUT = '01012025';
export const ANNIVERSARY_DISPLAY = '01 / 01 / 2025';
export const ANNIVERSARY_MESSAGE = 'You remembered. ♡';
```

The implementer may replace the value with the real anniversary, but must keep these exact export names.

- [ ] **Step 5: Write failing keypad tests**

Create `tests/IPhoneKeypad.test.jsx` covering:

- renders digits `0–9` with accessible names.
- calls `onDigit` when a digit is clicked.
- calls `onBackspace` when the backspace button is clicked.
- disables controls when `disabled` is true.

- [ ] **Step 6: Implement `IPhoneKeypad.jsx`**

Render a 3-column grid. Digits must be buttons with `aria-label="Digit N"`. Use Lucide `Delete` for backspace and `Lock` for the decorative header icon. Apply blush circular buttons, warm-brown text, and soft shadows. Do not include a call/enter key.

- [ ] **Step 7: Write failing gate tests**

Create `tests/AnniversaryGate.test.jsx` covering:

- shows the heading “What is our anniversary?” and supporting text “A little memory only we know...”.
- shows `ANNIVERSARY_DISPLAY` as formatted placeholders/indicators.
- entering the configured value calls `onSuccess`.
- entering an incorrect 8-digit value shows a gentle error and does not call `onSuccess`.
- entering fewer than 8 digits never shows success.
- backspace removes the last entered digit.

- [ ] **Step 8: Implement `UnlockAnimation.jsx` and `AnniversaryGate.jsx`**

`UnlockAnimation` accepts `{ visible: boolean }` and renders a subtle lock-open/heart-success animation using Framer Motion.

`AnniversaryGate` owns `enteredDigits`, `error`, and `unlocked` state. On 8 digits, validate with `matchesAnniversary`. Incorrect input sets `error = 'That date doesn’t look familiar. Try again. ♡'` and clears the digits after a short delay. Correct input sets `unlocked`, shows `ANNIVERSARY_MESSAGE`, calls `onSuccess()` after the animation completes, and passes `disabled` to the keypad.

- [ ] **Step 9: Wire Page 01 into `App.jsx`**

Add state `page` initialized to `0`. Render `AnniversaryPage` when `page === 0`; `onSuccess` increments `page` to `1`. Keep other pages as placeholders.

- [ ] **Step 10: Run all tests and build**

Run: `npm test -- --run`
Expected: all tests PASS.

Run: `npm run build`
Expected: successful build.

- [ ] **Step 11: Commit**

```bash
git add .
git commit -m "feat: add anniversary password gate"
```

---

### Task 3: Build the sentence-by-sentence welcome experience

**Files:**
- Create: `src/data/welcomeMessages.js`, `src/components/welcome/SentenceScreen.jsx`, `src/components/welcome/InteractiveWelcome.jsx`, `src/pages/WelcomePage.jsx`
- Modify: `src/App.jsx`
- Test: `tests/welcomeMessages.test.js`, `tests/SentenceScreen.test.jsx`, `tests/InteractiveWelcome.test.jsx`

**Interfaces:**
- Consumes: `App.page === 1`.
- Produces:
  - `welcomeMessages.js` exports `WELCOME_MESSAGES: Array<{ id: number; text: string }>` and `WELCOME_INSTRUCTION`.
  - `SentenceScreen` props: `{ message: string; index: number; total: number; onNext: () => void; onPrevious: () => void; isLast: boolean }`.
  - `InteractiveWelcome` props: `{ onComplete: () => void }`.
  - `App` advances from page `1` to `2` only through `onComplete`.

- [ ] **Step 1: Write failing welcome-message tests**

Create `tests/welcomeMessages.test.js` asserting:

- exactly 7 messages.
- first message is exactly `Hi, you. ♡`.
- second message is exactly `I know things haven't been easy between us lately.`
- last message is exactly `Ready?`.
- `WELCOME_INSTRUCTION` is exactly `Tap anywhere to continue.`.

- [ ] **Step 2: Run tests to verify failure**

Run: `npm test -- --run tests/welcomeMessages.test.js`
Expected: FAIL because the module is missing.

- [ ] **Step 3: Create `src/data/welcomeMessages.js`**

Store all seven sentences from the specification, in order, with the exact spelling and punctuation. Keep the data editable and separate from components.

- [ ] **Step 4: Write failing `SentenceScreen` tests**

Create `tests/SentenceScreen.test.jsx` covering:

- renders the supplied message.
- displays progress as `1 / 7` style text.
- calls `onNext` when the Continue button is clicked.
- calls `onNext` when the content area is clicked.
- calls `onPrevious` when the Back button is clicked.
- hides Previous on the first screen.
- shows the exact `WELCOME_INSTRUCTION` on the first screen.

- [ ] **Step 5: Implement `SentenceScreen.jsx`**

Use a centered, full-height layout with cream background, large Playfair Display heading, and small progress indicator. The content area must be a keyboard-focusable button or have a nested button with an accessible name. Use a fade/slide Framer Motion transition keyed by `index`; respect reduced motion through the global CSS and `useReducedMotion()` from Framer Motion.

- [ ] **Step 6: Write failing `InteractiveWelcome` tests**

Create `tests/InteractiveWelcome.test.jsx` covering:

- starts on the first sentence.
- clicking Continue advances one sentence at a time.
- clicking Back returns without resetting the completed progress.
- clicking through all seven sentences calls `onComplete` exactly once.
- does not call `onComplete` before the last sentence.
- does not auto-advance on timer.

- [ ] **Step 7: Implement `InteractiveWelcome.jsx` and `WelcomePage.jsx`**

`InteractiveWelcome` owns `currentIndex`, clamps previous/next navigation, and passes `onComplete` only when the user activates Continue on the final sentence. `WelcomePage` simply renders `InteractiveWelcome` with the App callback.

- [ ] **Step 8: Wire Page 02 into `App.jsx`**

Render `WelcomePage` when `page === 1`; its `onComplete` sets `page` to `2`.

- [ ] **Step 9: Run all tests and build**

Run: `npm test -- --run`
Expected: all tests PASS.

Run: `npm run build`
Expected: successful build.

- [ ] **Step 10: Commit**

```bash
git add .
git commit -m "feat: add interactive sentence welcome"
```

---

### Task 4: Build the emotional letter page

**Files:**
- Create: `src/data/letterContent.js`, `src/components/letter/LetterPage.jsx`, `src/pages/LetterPage.jsx`
- Modify: `src/App.jsx`
- Test: `tests/letterContent.test.js`, `tests/LetterPage.test.jsx`

**Interfaces:**
- Consumes: `App.page === 2`.
- Produces:
  - `letterContent.js` exports `LETTER_TITLE`, `LETTER_PARAGRAPHS: string[]`, `LETTER_SIGNATURE_LINES: string[]`, and `LETTER_CTA`.
  - `LetterPage` props: `{ onNext: () => void }`.
  - `App` advances from page `2` to `3` only through `onNext`.

- [ ] **Step 1: Write failing letter-content tests**

Create `tests/letterContent.test.js` asserting:

- title is exactly `A Short Letter From My Heart`.
- `LETTER_PARAGRAPHS` contains all five specification paragraphs in order.
- final signature line is exactly `Someone who still cares about you. ♡`.
- CTA is exactly `There's one more thing... ♡`.

- [ ] **Step 2: Run tests to verify failure**

Run: `npm test -- --run tests/letterContent.test.js`
Expected: FAIL because the module is missing.

- [ ] **Step 3: Create `src/data/letterContent.js`**

Copy the letter content from the specification exactly, split into editable paragraphs and signature lines. Do not place the letter body in JSX.

- [ ] **Step 4: Write failing `LetterPage` tests**

Create `tests/LetterPage.test.jsx` covering:

- renders the title and all paragraphs.
- renders the signature.
- renders the CTA button with the exact label.
- calls `onNext` once when CTA is clicked.
- gives paragraphs a comfortable reading-width container.

- [ ] **Step 5: Implement `LetterPage.jsx` and `LetterPage.jsx` page shell**

Use cream paper-like background, Playfair Display heading, generous vertical spacing, and a handwritten-style decorative signature treatment. Animate paragraph reveal with staggered opacity/y values through Framer Motion, using `useReducedMotion()` to disable movement.

- [ ] **Step 6: Wire Page 03 into `App.jsx`**

Render `LetterPage` when `page === 2`; `onNext` sets `page` to `3`.

- [ ] **Step 7: Run all tests and build**

Run: `npm test -- --run`
Expected: all tests PASS.

Run: `npm run build`
Expected: successful build.

- [ ] **Step 8: Commit**

```bash
git add .
git commit -m "feat: add short emotional letter page"
```

---

### Task 5: Build the memory collage and scratch-card interaction

**Files:**
- Create: `src/components/memories/MemoryCollage.jsx`, `src/components/memories/ScratchCard.jsx`, `src/pages/MemoriesPage.jsx`, `src/assets/images/memory-collage.jpg`
- Modify: `src/App.jsx`
- Test: `tests/ScratchCard.test.jsx`, `tests/MemoriesPage.test.jsx`

**Interfaces:**
- Consumes: `App.page === 3`.
- Produces:
  - `MemoryCollage` props: `{ src: string; alt: string }`.
  - `ScratchCard` props: `{ imageSrc: string; imageAlt: string; revealThreshold?: number; onComplete: () => void; fallbackLabel?: string }`.
  - `MemoriesPage` props: `{ onNext: () => void }`.
  - `App` advances from page `3` to `4` only through `onNext`.

- [ ] **Step 1: Add a collage image placeholder**

Create `src/assets/images/memory-collage.jpg` as an image asset. Before final delivery, the project owner replaces it with the actual personal collage. The component must use the imported asset path, not a remote image URL.

- [ ] **Step 2: Write failing `MemoryCollage` tests**

Create `tests/ScratchCard.test.jsx` with tests for `MemoryCollage` covering:

- renders an image with the supplied `alt`.
- fills its parent container without horizontal overflow.

- [ ] **Step 3: Implement `MemoryCollage.jsx`**

Use `object-cover`, full-width/full-height layout, and a descriptive alt text. Keep it independent of scratch logic.

- [ ] **Step 4: Write failing scratch-card behavior tests**

Create the remaining tests in `tests/ScratchCard.test.jsx` covering:

- renders the fallback reveal button with exact label `Reveal our memories ♡`.
- clicking the fallback button calls `onComplete` once and removes the scratch layer.
- renders `Use your finger to scratch.`.
- does not call `onComplete` before threshold.
- accepts `revealThreshold` prop, defaulting to `0.6`.

Because canvas drawing is browser-specific, unit tests should assert the component contract and fallback path. Manual verification covers real pointer scratching.

- [ ] **Step 5: Implement `ScratchCard.jsx`**

Render `MemoryCollage` beneath an absolutely positioned `<canvas>`. On mount, size the canvas to its CSS bounding rectangle with `devicePixelRatio`, fill it with the dusty-pink scratch color, and draw subtle sparkle/heart decorations using Canvas API.

Pointer handling:

1. Listen to `pointerdown`, `pointermove`, and `pointerup`/`pointercancel` on the canvas.
2. Use `setPointerCapture` where available.
3. Set `globalCompositeOperation = 'destination-out'` and draw round-capped strokes.
4. Ignore movement while not actively scratching.
5. On movement, sample the canvas image data at a low-frequency interval and calculate transparent pixels.
6. When transparent ratio reaches `revealThreshold`, fade out and remove the remaining cover, then call `onComplete` once.

Add a `useEffect` resize observer so the scratch surface remains aligned on orientation change and desktop resizing. Expose no imperative API beyond the props above.

- [ ] **Step 6: Write failing `MemoriesPage` tests**

Create `tests/MemoriesPage.test.jsx` covering:

- renders heading `There's something I want you to remember...`.
- renders supporting text from the specification.
- reveals post-reveal copy after `onComplete` fires.
- renders navigation button exactly `Can I ask you something? ♡`.
- calls `onNext` once when navigation is clicked.

- [ ] **Step 7: Implement `MemoriesPage.jsx`**

Compose heading, supporting text, `ScratchCard`, post-reveal message, and navigation. The navigation button should only appear after the card is complete, using a Framer Motion fade/scale animation.

- [ ] **Step 8: Wire Page 04 into `App.jsx`**

Render `MemoriesPage` when `page === 3`; `onNext` sets `page` to `4`.

- [ ] **Step 9: Run all tests and build**

Run: `npm test -- --run`
Expected: all tests PASS.

Run: `npm run build`
Expected: successful build.

- [ ] **Step 10: Commit**

```bash
git add .
git commit -m "feat: add scratch card memory reveal"
```

---

### Task 6: Build the respectful final question

**Files:**
- Create: `src/components/final/FinalQuestion.jsx`, `src/pages/FinalQuestionPage.jsx`
- Modify: `src/App.jsx`
- Test: `tests/FinalQuestion.test.jsx`

**Interfaces:**
- Consumes: `App.page === 4`.
- Produces:
  - `FinalQuestion` props: `{ onYes: () => void; onNotYet: () => void }`.
  - `FinalQuestionPage` props: `{ onYes: () => void; onNotYet: () => void }`.
  - `App` sets `page` to `5` only through `onYes`; `onNotYet` sets a separate `notYetSelected` state and keeps `page` at `4`.

- [ ] **Step 1: Write failing final-question tests**

Create `tests/FinalQuestion.test.jsx` covering:

- renders heading `Would you give us another chance?`.
- renders the supporting message exactly from the specification.
- renders option labels `I'd like to try again ♡` and `I need more time`.
- clicking YES calls `onYes` once.
- clicking NOT YET calls `onNotYet` once.
- both options are visible and keyboard reachable at the same time.
- no automatic redirect occurs before an option is selected.

- [ ] **Step 2: Run tests to verify failure**

Run: `npm test -- --run tests/FinalQuestion.test.jsx`
Expected: FAIL because the component is missing.

- [ ] **Step 3: Implement `FinalQuestion.jsx`**

Use two equally prominent rounded cards. YES uses dusty-rose accent and a `Heart` icon; NOT YET uses a neutral warm-brown treatment. Both are native buttons with clear focus states. Use Framer Motion for subtle card entrance and selected-state animation.

- [ ] **Step 4: Implement NOT YET response state**

When NOT YET is selected, replace the options with the exact response:

`That's okay. Take all the time you need. I respect your feelings, and I'm grateful you took the time to read my letter.`

Do not render a date-planning link or pressure copy in this state.

- [ ] **Step 5: Implement YES response state**

When YES is selected, render the exact heartfelt response:

`I'm really glad you said yes. Let's make a new memory, one step at a time. ♡`

Show a gentle heart animation and call `onYes()` when the user activates the continue button `Let's make a little plan ♡`.

- [ ] **Step 6: Wire Page 05 into `App.jsx`**

Render `FinalQuestionPage` when `page === 4`. `onNotYet` stores `notYetSelected = true` and does not advance. `onYes` sets `page = 5`.

- [ ] **Step 7: Run all tests and build**

Run: `npm test -- --run`
Expected: all tests PASS.

Run: `npm run build`
Expected: successful build.

- [ ] **Step 8: Commit**

```bash
git add .
git commit -m "feat: add respectful final question"
```

---

### Task 7: Build shared date-selection state and calendar

**Files:**
- Create: `src/utils/dateHelpers.js` additions, `src/hooks/useDateSelection.js`, `src/components/date-planner/DateCalendar.jsx`
- Modify: `src/App.jsx`
- Test: `tests/dateHelpers.calendar.test.js`, `tests/useDateSelection.test.js`, `tests/DateCalendar.test.jsx`

**Interfaces:**
- Consumes: `App.page === 5`.
- Produces:
  - `dateHelpers.js` exports `formatDisplayDate(date: Date): string`, `isPastDate(date: Date, today?: Date): boolean`, and `addDays(date: Date, days: number): Date`.
  - `useDateSelection(initialState?: object)` returns `{ selectedDate, setSelectedDate, selectedTime, setSelectedTime, selectedActivity, setSelectedActivity, customActivity, setCustomActivity, note, setNote, resetSelections, selection }`.
  - `DateCalendar` props: `{ selectedDate: string | null; onSelectDate: (isoDate: string) => void; onClearDate: () => void }`.
  - App owns one `useDateSelection()` instance for Page 06 and passes setters into planner steps.

- [ ] **Step 1: Write failing date-helper tests**

Add to `tests/dateHelpers.calendar.test.js`:

- `formatDisplayDate(new Date('2026-01-05T12:00:00'))` returns `January 5, 2026`.
- `isPastDate(new Date('2026-01-05T12:00:00'), new Date('2026-01-06T12:00:00'))` is `true`.
- `isPastDate(new Date('2026-01-07T12:00:00'), new Date('2026-01-06T12:00:00'))` is `false`.
- `isPastDate(today, today)` is `false`.
- `addDays(new Date('2026-01-05T12:00:00'), 2)` produces January 7, 2026.

- [ ] **Step 2: Implement date helpers**

Use local date-safe formatting; do not use `toISOString()` for user-facing dates because it can shift across time zones.

- [ ] **Step 3: Write failing `useDateSelection` tests**

Create `tests/useDateSelection.test.js` covering:

- initial selection values are null/empty.
- setters update the corresponding value.
- `selection` contains `date`, `time`, `activity`, and `note`.
- `resetSelections()` clears all values.
- state object identity remains usable across rerenders.

Use React Testing Library’s `renderHook`.

- [ ] **Step 4: Implement `src/hooks/useDateSelection.js`**

Use `useState` for each field and `useMemo` for `selection`. Keep all setters stable with `useCallback`. Do not persist to `localStorage` in this version; selection persistence is within the mounted planner flow.

- [ ] **Step 5: Write failing calendar tests**

Create `tests/DateCalendar.test.jsx` covering:

- renders a calendar grid with previous/next month controls.
- disables all dates before today.
- does not disable today or future dates.
- selects a future date and calls `onSelectDate` with an ISO `YYYY-MM-DD` string.
- highlights the selected date.
- shows `Clear date` and calls `onClearDate`.
- allows changing selection by choosing another date.

- [ ] **Step 6: Implement `DateCalendar.jsx`**

Build a month view with weekday labels, 7-column grid, previous/next month buttons, and native buttons for each date. Use `formatDisplayDate` for labels and `isPastDate` for disabled state. Use Lucide `CalendarDays`, `ChevronLeft`, and `ChevronRight`. Keep the grid responsive and touch-friendly.

- [ ] **Step 7: Wire shared planner state into `App.jsx`**

Add `const dateSelection = useDateSelection()` in `App`. Pass its fields into `DatePlannerPage`. Do not reset state when navigating backward within Page 06.

- [ ] **Step 8: Run all tests and build**

Run: `npm test -- --run`
Expected: all tests PASS.

Run: `npm run build`
Expected: successful build.

- [ ] **Step 9: Commit**

```bash
git add .
git commit -m "feat: add calendar and persistent date selection state"
```

---

### Task 8: Build time, activity, summary, and confirmation planner steps

**Files:**
- Create: `src/data/dateActivities.js`, `src/components/date-planner/TimeSelector.jsx`, `src/components/date-planner/ActivitySelector.jsx`, `src/components/date-planner/DateSummary.jsx`, `src/components/date-planner/DateConfirmation.jsx`, `src/pages/DatePlannerPage.jsx`
- Modify: `src/App.jsx`
- Test: `tests/dateActivities.test.js`, `tests/TimeSelector.test.jsx`, `tests/ActivitySelector.test.jsx`, `tests/DateSummary.test.jsx`, `tests/DateConfirmation.test.jsx`, `tests/DatePlannerPage.test.jsx`

**Interfaces:**
- Consumes: `dateSelection` from Task 7 and `App.page === 5`.
- Produces:
  - `dateActivities.js` exports `ACTIVITY_OPTIONS: Array<{ id: string; label: string; description: string; icon: string }>` and `DEFAULT_TIME_OPTIONS: string[]`.
  - `TimeSelector` props: `{ selectedTime: string | null; onSelectTime: (time: string) => void; onCustomTime: (time: string) => void }`.
  - `ActivitySelector` props: `{ selectedActivity: string | null; onSelectActivity: (activityId: string) => void; customActivity: string; onCustomActivityChange: (value: string) => void }`.
  - `DateSummary` props: `{ selection: object; onEdit: () => void; onConfirm: () => void }`.
  - `DateConfirmation` props: `{ selection: object; onCopy: () => void }`.
  - `DatePlannerPage` props: `{ selection: object; onBack: () => void }`.

- [ ] **Step 1: Write failing activity-data tests**

Create `tests/dateActivities.test.js` covering:

- exactly 8 activity options.
- required IDs: `coffee`, `dinner`, `movie`, `sunset`, `walk`, `dessert`, `fun`, `surprise`.
- required default times: `10:00 AM`, `12:00 PM`, `2:00 PM`, `4:00 PM`, `6:00 PM`.
- every activity has a non-empty label and description.

- [ ] **Step 2: Create `src/data/dateActivities.js`**

Store all eight activities from the specification. Map each ID to a Lucide icon name in the component layer; do not store JSX in data.

- [ ] **Step 3: Write failing `TimeSelector` tests**

Create `tests/TimeSelector.test.jsx` covering:

- renders all five default time options.
- selecting a preset calls `onSelectTime`.
- selected preset receives selected styling and `aria-pressed="true"`.
- custom time input accepts a value and calls `onCustomTime`.
- custom selection is reflected as selected.

- [ ] **Step 4: Implement `TimeSelector.jsx`**

Use rounded cards and Lucide `Clock`. A selected option uses dusty rose background with white text. The custom input uses `type="time"` plus an accessible label `Choose another time`.

- [ ] **Step 5: Write failing `ActivitySelector` tests**

Create `tests/ActivitySelector.test.jsx` covering:

- renders all eight activities.
- selecting one calls `onSelectActivity` with its ID.
- selected activity has `aria-pressed="true"`.
- custom activity input calls `onCustomActivityChange`.
- selecting custom activity uses the custom text as the displayed selection.

- [ ] **Step 6: Implement `ActivitySelector.jsx`**

Render a responsive grid of activity cards. Map IDs to Lucide icons: `Coffee`, `Utensils`, `Film`, `Sunset`, `Footprints`, `IceCreamCone`, `Sparkles`, `Heart`. Include a custom activity input labeled `Or tell me what you have in mind`.

- [ ] **Step 7: Write failing summary and confirmation tests**

Create `tests/DateSummary.test.jsx` covering:

- displays `♡ OUR LITTLE DATE`.
- displays selected date, time, activity, and note.
- disables confirmation until date, time, and activity are selected.
- `onEdit` and `onConfirm` callbacks fire correctly.

Create `tests/DateConfirmation.test.jsx` covering:

- displays `It's a date! ♡`.
- displays the exact confirmation message.
- displays selected values.
- copy button calls `onCopy` once.

- [ ] **Step 8: Implement `DateSummary.jsx` and `DateConfirmation.jsx`**

`DateSummary` uses `Card`, `Button`, Lucide `CalendarDays`, `Clock`, and `Heart`. `DateConfirmation` uses a gentle heart/sparkle animation and a copy button that writes a readable plan string through `navigator.clipboard.writeText`, with a visible copied state fallback if clipboard access fails.

- [ ] **Step 9: Write failing planner-page tests**

Create `tests/DatePlannerPage.test.jsx` covering:

- shows intro heading `Then let's make a little plan. ♡`.
- supports forward navigation through steps 1–4.
- supports backward navigation without losing date/time/activity/note.
- requires date, time, and activity before confirmation.
- renders `DateConfirmation` after confirmation.
- renders a `Change my choices` action before confirmation.

- [ ] **Step 10: Implement `DatePlannerPage.jsx`**

Use a local `step` state with four steps: choose date, choose time, choose activity, review/confirm. Render a small `ProgressIndicator`. Keep the shared `selection` object mounted across steps. On confirmation, set `confirmed = true` and render `DateConfirmation`.

- [ ] **Step 11: Wire Page 06 into `App.jsx`**

Render `DatePlannerPage` only when `page === 5`. It receives `dateSelection.selection` and a no-op/back handler that returns to Page 05 without clearing selections.

- [ ] **Step 12: Run all tests and build**

Run: `npm test -- --run`
Expected: all tests PASS.

Run: `npm run build`
Expected: successful build.

- [ ] **Step 13: Commit**

```bash
git add .
git commit -m "feat: add complete date planner"
```

---

### Task 9: Add shared page transitions and finish the page-flow controller

**Files:**
- Create: `src/components/layout/PageTransition.jsx`, `src/components/ui/Button.jsx`, `src/components/ui/Card.jsx`, `src/components/ui/ProgressIndicator.jsx`
- Modify: `src/App.jsx`
- Test: `tests/PageTransition.test.jsx`, `tests/ui.test.jsx`, `tests/App.test.jsx`

**Interfaces:**
- Consumes: all page components from Tasks 2–8.
- Produces:
  - `PageTransition` props: `{ children: React.ReactNode; className?: string }`.
  - `Button` props: `{ children, onClick?, type?: 'button'|'submit', variant?: 'primary'|'secondary'|'ghost', disabled?: boolean, className?: string, ...buttonProps }`.
  - `Card` props: `{ children, className?: string, as?: 'div'|'section'|'article' }`.
  - `ProgressIndicator` props: `{ current: number; total: number; label?: string }`.
  - `App` exports the final six-page flow.

- [ ] **Step 1: Write failing UI primitive tests**

Create `tests/ui.test.jsx` covering:

- `Button` renders children and fires `onClick`.
- `Button` is disabled when `disabled` is true.
- `Card` renders children and accepts an `as` element.
- `ProgressIndicator` displays `current / total` and an optional label.

- [ ] **Step 2: Implement reusable UI primitives**

Use Tailwind classes for rounded corners, shadows, spacing, focus rings, and the exact palette. Avoid hardcoded color classes that bypass tokens.

- [ ] **Step 3: Write failing `PageTransition` tests**

Create `tests/PageTransition.test.jsx` covering:

- renders children.
- applies a fade/slide entrance.
- uses reduced-motion-safe animation.

- [ ] **Step 4: Implement `PageTransition.jsx`**

Use Framer Motion `AnimatePresence` with mode `wait`. Keep duration around 350–500ms and movement under 20px. Use `useReducedMotion()` to remove transform movement while retaining a short opacity transition.

- [ ] **Step 5: Write failing App flow tests**

Create `tests/App.test.jsx` covering:

- starts on Page 01.
- does not render Page 02 before anniversary success.
- does not render Page 05 before the letter/memories flow.
- does not render Page 06 before YES.
- exposes a complete six-page flow through callbacks.
- never renders the date planner after NOT YET.

- [ ] **Step 6: Refactor `App.jsx` into the final controller**

Use a `PAGE_IDS` array or named constants for pages 0–5. Render exactly one page at a time inside `PageTransition`. Keep progression callbacks explicit:

```js
const goTo = (page) => setPage(page);
const handleAnniversarySuccess = () => goTo(1);
const handleWelcomeComplete = () => goTo(2);
const handleLetterNext = () => goTo(3);
const handleMemoriesNext = () => goTo(4);
const handleYes = () => goTo(5);
```

Do not let a child component directly mutate `page`.

- [ ] **Step 7: Run all tests and build**

Run: `npm test -- --run`
Expected: all tests PASS.

Run: `npm run build`
Expected: successful build.

- [ ] **Step 8: Commit**

```bash
git add .
git commit -m "feat: add page transitions and final app flow"
```

---

### Task 10: Responsive, accessibility, and reduced-motion polish

**Files:**
- Modify: all components under `src/components/` and all pages under `src/pages/`
- Test: `tests/accessibility.test.jsx`, `tests/responsive.test.jsx`

**Interfaces:**
- Consumes: complete working app from Task 9.
- Produces: no public API changes.

- [ ] **Step 1: Write failing accessibility tests**

Create `tests/accessibility.test.jsx` covering:

- all page controls have accessible names.
- all interactive elements are native buttons/inputs or have correct roles.
- focus order follows visual order on Page 01 and Page 06.
- `aria-pressed` reflects selected time/activity controls.
- no image has an empty `alt` attribute.
- error messages are associated with the keypad status region.

- [ ] **Step 2: Write failing responsive-layout tests**

Create `tests/responsive.test.jsx` covering:

- root page containers use `min-h-screen`.
- main content containers have `max-w-*` constraints on desktop.
- activity grid has mobile single-column and desktop multi-column classes.
- calendar controls remain inside a constrained width.
- no component uses fixed `width: 100vw` or `overflow-x` styles.

- [ ] **Step 3: Apply mobile-first layout fixes**

Check every page at narrow widths:

- keypad buttons remain at least 44px tall.
- sentence content remains centered and does not overflow.
- letter body uses `max-w-2xl` or narrower.
- scratch card has explicit aspect ratio and `touch-action: none`.
- planner steps stack vertically.
- all buttons have visible focus rings.

- [ ] **Step 4: Apply reduced-motion behavior**

For every Framer Motion animation, use `useReducedMotion()` and remove transform movement when reduced motion is enabled. Keep only short opacity transitions. Remove decorative floating hearts/sparkles animation when reduced motion is active.

- [ ] **Step 5: Run all tests and build**

Run: `npm test -- --run`
Expected: all tests PASS.

Run: `npm run build`
Expected: successful build.

- [ ] **Step 6: Commit**

```bash
git add .
git commit -m "fix: polish responsive accessibility and reduced motion"
```

---

### Task 11: Final integration verification and handoff

**Files:**
- Modify: `plan.md` only if implementation details change.
- Test: full test suite and manual browser checklist.

**Interfaces:**
- Consumes: complete implementation.
- Produces: verified release-ready application.

- [ ] **Step 1: Run automated verification**

Run:

```bash
npm test -- --run
npm run build
```

Expected: zero failing tests and a successful production build.

- [ ] **Step 2: Start the development server**

Run: `npm run dev`

Manually verify the complete flow in a browser at desktop and mobile widths.

- [ ] **Step 3: Verify Page 01**

- keypad renders.
- wrong 8-digit value shows gentle error.
- configured anniversary unlocks.
- unlock animation plays.
- no console errors.

- [ ] **Step 4: Verify Page 02**

- seven sentences appear one at a time.
- tap and Continue both advance.
- Back works.
- progress indicator updates.
- no automatic advancement.

- [ ] **Step 5: Verify Page 03**

- letter paragraphs render in order.
- signature renders.
- CTA advances to Page 04.

- [ ] **Step 6: Verify Page 04**

- collage is visible underneath the scratch layer.
- touch scratching works on mobile.
- mouse scratching works on desktop.
- reveal occurs at approximately 60%.
- fallback button works.
- navigation advances only after reveal.

- [ ] **Step 7: Verify Page 05**

- YES leads to Page 06.
- NOT YET shows respectful response.
- NOT YET never shows the date planner.
- both options are keyboard accessible.

- [ ] **Step 8: Verify Page 06**

- past dates are disabled.
- date selection works and can be cleared/changed.
- time selection works.
- activity selection works.
- custom activity works.
- selections persist when navigating backward.
- summary requires date, time, and activity.
- edit action returns to prior steps without data loss.
- confirmation displays the selected plan.
- copy action works or shows fallback state.

- [ ] **Step 9: Replace the placeholder collage**

Before delivery, replace `src/assets/images/memory-collage.jpg` with the actual personal photo collage. Keep the same import path and update alt text if needed.

- [ ] **Step 10: Final commit**

```bash
git add .
git commit -m "chore: verify and finalize little story experience"
```



