# Phase 2: Hero Section & Typography

## Task Breakdown

### Task 1: Component Boilerplates
- `[ ]` Scaffold `src/components/Header.tsx`
- `[ ]` Scaffold `src/components/Hero.tsx`
- `[ ]` Replace `src/App.tsx` content with these imported components.

### Task 2: Typography & CSS Refinement
- `[ ]` Update `src/index.css` with responsive fluid typography scales (clamp) for the massive Playfair Display header.
- `[ ]` Add global utility classes for buttons (primary, secondary), and pills.

### Task 3: Build Header Component
- `[ ]` Layout logo area: "The Scene Within" + subtext.
- `[ ]` Layout nav links: Focus, About, Services, Approach, Fees, FAQ, Book.
- `[ ]` Apply `Inter` font, very small caps for nav links.
- `[ ]` Flexbox spacing to push nav to right.

### Task 4: Build Hero Component
- `[ ]` Insert all exact copy strings captured in `02-CONTEXT.md`.
- `[ ]` Pre-headline in small lightweight caps with letter-spacing.
- `[ ]` Main Headline in `Playfair Display`, oversized (e.g., `font-size: clamp(3rem, 6vw, 5rem);`).
- `[ ]` Subheading in `Inter`, mid-tone grey.
- `[ ]` Layout pill shape: `[purple dot] Next availability: 3 slots this week • Replies within 24 hours`
- `[ ]` Layout CTA buttons `Book a session` (Solid violet) and `How I work` (Outline).
- `[ ]` Footnote disclaimer: `Non-clinical. No diagnosis. Not a substitute for therapy or emergency care.`

### Task 5: Testing & Review
- `[ ]` Review locally using Vite standard dev server. Ensure all spacings conform to `.layout-container` width (800px).
