# DESIGN.md — UI/UX Principles & Visual System

## Design Philosophy
Apple's core principle: **meaningful simplicity**. Every element earns its place. Remove anything that doesn't serve the user's primary goal: managing tasks.

## Forbidden Patterns
- Gradients (purple, blue, neon)
- Glassmorphism (blur, transparency effects)
- Bento grids or card abuse
- Excessive animation or decoration
- AI-aesthetic visual cues

## Governing Principles

### 1. One Screen, One Purpose
The entire application fits on a single screen. No modals, no sidebars, no tabs competing for attention.

### 2. Structure Over Decoration
Whitespace and typographic hierarchy communicate meaning. Borders and backgrounds are used with extreme restraint.

### 3. Content Is the Interface
Typography is the primary visual element. The UI is subordinate to the content.

### 4. Invisible Interactions
Hover states, focus rings, and transitions exist — but they never announce themselves. They are felt, not seen.

## Color Palette

All colors expressed as CSS custom properties (HSL format for Tailwind compatibility):

```css
:root {
  /* Surfaces */
  --color-bg: 0 0% 100%;          /* #ffffff — page background */
  --color-surface: 0 0% 100%;     /* #ffffff — component bg */
  --color-muted: 210 40% 98%;     /* #f8fafc — subtle bg */

  /* Text */
  --color-text-primary: 222 47% 11%;    /* #0f172a slate-900 */
  --color-text-secondary: 215 16% 47%;  /* #64748b slate-500 */
  --color-text-tertiary: 215 20% 65%;   /* #94a3b8 slate-400 */

  /* Border */
  --color-border: 214 32% 91%;    /* #e2e8f0 slate-200 */
  --color-border-subtle: 210 40% 96%; /* #f1f5f9 slate-100 */

  /* Accent — single accent color, monochrome */
  --color-accent: 222 47% 11%;    /* #0f172a — same as text-primary */
  --color-accent-fg: 0 0% 100%;   /* #ffffff */

  /* Destructive */
  --color-destructive: 0 72% 51%; /* #ef4444 red-500 */
}
```

## Typography

Font: **Inter** (via `next/font/google`)

| Role | Size | Weight | Color |
|------|------|--------|-------|
| App title | `text-3xl` (30px) | `font-semibold` (600) | `text-primary` |
| Body / todo title | `text-sm` (14px) | `font-normal` (400) | `text-primary` |
| Label / filter | `text-sm` (14px) | `font-medium` (500) | varies |
| Caption / meta | `text-xs` (12px) | `font-normal` (400) | `text-tertiary` |

Line height: `leading-normal` (1.5) for body text.

## Spacing Scale (Tailwind)

- `4px` (`p-1`) — tight groupings (icon padding)
- `8px` (`p-2`) — small gaps
- `12px` (`p-3`) — component internal padding
- `16px` (`p-4`) — standard horizontal padding
- `24px` (`p-6`) — section spacing
- `40px` (`py-10`) — generous vertical rhythm
- `80px` (`py-20`) — page-level top padding on desktop

Max content width: `max-w-lg` (512px) — centered.

## Breakpoints (Mobile-First)

| Name | Min-width | Notes |
|------|-----------|-------|
| (default) | 0px | Mobile: full-width, stacked |
| `sm` | 640px | Tablet: centered container appears |
| `md` | 768px | Increased vertical padding |

Minimum touch target: **44px × 44px** on all interactive elements.

## Component Visual Patterns

### Input
- White background, `border-slate-200`, `rounded-lg`
- Focus: `border-slate-900 ring-1 ring-slate-900`
- Height: `h-11` (44px — minimum touch target)

### Button (primary)
- `bg-slate-900 text-white rounded-lg`
- Disabled: `opacity-30`
- Focus: `ring-2 ring-slate-900 ring-offset-2`

### Button (ghost/text)
- No background. Color shifts on hover.
- `text-slate-400 hover:text-slate-900`

### Filter Pill (active)
- `bg-slate-900 text-white rounded-md`

### Filter Pill (inactive)
- `text-slate-500 hover:text-slate-700 hover:bg-slate-100 rounded-md`

### Todo Container
- `border border-slate-200 rounded-xl overflow-hidden`
- Items separated by `border-b border-slate-100`

### Checkbox
- Circle, `w-5 h-5 rounded-full border-2 border-slate-300`
- Checked: `bg-slate-900 border-slate-900` + white checkmark

## Animations

Micro-interactions only. All transitions: `duration-100` to `duration-150`.

| Interaction | Effect |
|-------------|--------|
| New todo appears | `fade-in-down` (opacity 0→1, translateY -8→0, 150ms) |
| Checkbox toggle | Scale pulse via CSS transition |
| Hover reveal (delete btn) | `opacity-0 → opacity-100`, 100ms |
| Filter switch | Background/color transition, 100ms |
| Strikethrough | CSS `line-through` with `transition-all` |

No Framer Motion. Pure CSS transitions and `@keyframes`.

## Accessibility

- Focus rings always visible (`focus-visible:ring-2`)
- All icon-only buttons have `aria-label`
- Dynamic counts use `aria-live="polite"` + `aria-atomic="true"`
- Color is never the sole differentiator
- Keyboard navigation works for all interactions
