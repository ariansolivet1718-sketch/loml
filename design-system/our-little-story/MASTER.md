# Design System Master File

> **LOGIC:** When building a specific page, first check `design-system/pages/[page-name].md`.
> If that file exists, its rules **override** this Master file.
> If not, strictly follow the rules below.

---

**Project:** Our Little Story
**Generated:** 2026-12-23 13:35:29
**Category:** Digital Products/Downloads

---

## Global Rules

### Project Specification Overrides

The project specification is the binding authority. Where this generated design system suggests colors, fonts, or page patterns that conflict with the specification, use the specification values below.

- **Aesthetic:** romantic, cute, minimalist, modern, Pinterest-inspired, iPhone-inspired interactions.
- **Layout:** full-screen sequential story experience, not a marketing landing page.
- **Palette:** Soft Blush `#F8DDE3`, Cream `#FFF9F5`, Dusty Rose `#D99AA8`, Mauve `#B77C91`, Warm Brown `#70545B`, White `#FFFFFF`.
- **Typography:** Playfair Display for headings; Inter or DM Sans for body; elegant serif/handwritten style only for decorative signature text.
- **Shape language:** rounded cards, subtle shadows, soft spacing, mobile-first.
- **Motion:** subtle, smooth, lightweight; 150–300ms transitions preferred; respect `prefers-reduced-motion`.

### Color Palette

| Role | Hex | CSS Variable |
|------|-----|--------------|
| Soft Blush | `#F8DDE3` | `--color-blush` |
| Cream | `#FFF9F5` | `--color-cream` |
| Dusty Rose | `#D99AA8` | `--color-rose` |
| Mauve | `#B77C91` | `--color-mauve` |
| Warm Brown | `#70545B` | `--color-warm` |
| White | `#FFFFFF` | `--color-white` |

**Color Notes:** Use blush/cream for backgrounds, rose/mauve for accents and selections, warm brown for readable text.

### Typography

- **Heading Font:** Playfair Display
- **Body Font:** Inter or DM Sans
- **Decorative Font:** elegant serif or handwritten-style font for signature/decorative text only
- **Mood:** romantic, intimate, sincere, modern

**CSS Import:**
```css
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700&family=Inter:wght@400;500;600;700&family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&display=swap');
```

### Spacing Variables

| Token | Value | Usage |
|-------|-------|-------|
| `--space-xs` | `4px` / `0.25rem` | Tight gaps |
| `--space-sm` | `8px` / `0.5rem` | Icon gaps, inline spacing |
| `--space-md` | `16px` / `1rem` | Standard padding |
| `--space-lg` | `24px` / `1.5rem` | Section padding |
| `--space-xl` | `32px` / `2rem` | Large gaps |
| `--space-2xl` | `48px` / `3rem` | Section margins |
| `--space-3xl` | `64px` / `4rem` | Hero padding |

### Shadow Depths

| Level | Value | Usage |
|-------|-------|-------|
| `--shadow-sm` | `0 1px 2px rgba(0,0,0,0.05)` | Subtle lift |
| `--shadow-md` | `0 4px 6px rgba(0,0,0,0.1)` | Cards, buttons |
| `--shadow-lg` | `0 10px 15px rgba(0,0,0,0.1)` | Modals, dropdowns |
| `--shadow-xl` | `0 20px 25px rgba(0,0,0,0.15)` | Hero images, featured cards |

---

## Component Specs

### Buttons

```css
/* Primary Button */
.btn-primary {
  background: #D99AA8;
  color: white;
  padding: 12px 24px;
  border-radius: 9999px;
  font-weight: 600;
  transition: all 200ms ease;
  cursor: pointer;
}

.btn-primary:hover {
  background: #B77C91;
  transform: translateY(-1px);
}

/* Secondary Button */
.btn-secondary {
  background: transparent;
  color: #70545B;
  border: 2px solid #D99AA8;
  padding: 12px 24px;
  border-radius: 9999px;
  font-weight: 600;
  transition: all 200ms ease;
  cursor: pointer;
}
```

### Cards

```css
.card {
  background: #FFF9F5;
  border-radius: 24px;
  padding: 24px;
  box-shadow: 0 8px 24px rgba(112, 84, 91, 0.08);
  transition: all 200ms ease;
  cursor: pointer;
}

.card:hover {
  box-shadow: 0 12px 32px rgba(112, 84, 91, 0.12);
  transform: translateY(-2px);
}
```

### Inputs

```css
.input {
  padding: 12px 16px;
  border: 1px solid #F8DDE3;
  border-radius: 16px;
  font-size: 16px;
  transition: border-color 200ms ease;
}

.input:focus {
  border-color: #B77C91;
  outline: none;
  box-shadow: 0 0 0 3px rgba(183, 124, 145, 0.2);
}
```

### Modals

```css
.modal-overlay {
  background: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(4px);
}

.modal {
  background: white;
  border-radius: 16px;
  padding: 32px;
  box-shadow: var(--shadow-xl);
  max-width: 500px;
  width: 90%;
}
```

---

## Style Guidelines

**Style:** Vibrant & Block-based

**Keywords:** Bold, energetic, playful, block layout, geometric shapes, high color contrast, duotone, modern, energetic

**Best For:** Startups, creative agencies, gaming, social media, youth-focused, entertainment, consumer

**Key Effects:** Large sections (48px+ gaps), animated patterns, bold hover (color shift), scroll-snap, large type (32px+), 200-300ms

### Page Pattern

**Pattern Name:** Feature-Rich + Conversion

- **CTA Placement:** Above fold
- **Section Order:** Hero > Features > CTA

### React Interaction Guidelines

- Associate every input with a `<label htmlFor>`; placeholders are not labels.
- Use `aria-live="polite"` for dynamic status such as password errors, scratch progress, copied confirmation, and step changes.
- Keep focus visible on all interactive controls; when moving between planner steps, move focus to the new step heading.
- Prefer native buttons and inputs over clickable `div` elements.
- Respect `prefers-reduced-motion` globally and through Framer Motion `useReducedMotion()`.

### Motion and Touch Guidelines

- Animate only 1–2 key elements per view; do not animate every decorative element.
- Use ease-out for entrances and ease-in for exits; avoid linear UI transitions.
- Do not rely on hover for important actions; primary interactions must work by tap/click.
- Keep at least 8px between adjacent touch targets.
- Avoid infinite decorative animations; use continuous motion only for loading indicators.
- Ensure touch targets are comfortably sized on mobile, especially keypad and planner controls.

---

## Anti-Patterns (Do NOT Use)

- ❌ No preview
- ❌ Slow delivery

### Additional Forbidden Patterns

- ❌ **Emojis as icons** — Use SVG icons (Heroicons, Lucide, Simple Icons)
- ❌ **Missing cursor:pointer** — All clickable elements must have cursor:pointer
- ❌ **Layout-shifting hovers** — Avoid scale transforms that shift layout
- ❌ **Low contrast text** — Maintain 4.5:1 minimum contrast ratio
- ❌ **Instant state changes** — Always use transitions (150-300ms)
- ❌ **Invisible focus states** — Focus states must be visible for a11y

---

## Pre-Delivery Checklist

Before delivering any UI code, verify:

- [ ] No emojis used as icons (use SVG instead)
- [ ] All icons from consistent icon set (Heroicons/Lucide)
- [ ] `cursor-pointer` on all clickable elements
- [ ] Hover states with smooth transitions (150-300ms)
- [ ] Light mode: text contrast 4.5:1 minimum
- [ ] Focus states visible for keyboard navigation
- [ ] `prefers-reduced-motion` respected
- [ ] Responsive: 375px, 768px, 1024px, 1440px
- [ ] No content hidden behind fixed navbars
- [ ] No horizontal scroll on mobile
