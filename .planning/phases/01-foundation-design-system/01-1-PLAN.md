---
wave: 1
depends_on: []
files_modified: ["index.html", "src/index.css", "src/App.tsx", "src/App.css"]
requirements_addressed: ["LND-04"]
autonomous: true
---

# Plan 01-01: Foundation and Design System

## Goal
Set up the fundamental layout structure and color constraints for the "quiet room" aesthetic using standard CSS variables and minimal structure.

## Verification

### Must Haves
- The project implements CSS variables for the mandated color palette (`Lavender`, `Violet`, `Yellow`, `Cyan`).
- The Inter and Playfair Display fonts are loaded into the document and used in baseline styles.
- A foundational CSS structure exists focusing on large white-space and a central column design without Tailwind elements.

### Verifiable Outcome
1. `src/index.css` defines the variables `:root { --color-lavender: ... }`.
2. `index.html` imports the required fonts from Google Fonts.
3. The page renders with a central constrained layout column.

## Tasks

### Task 1: Integrate Fonts and Update Entry HTML
<read_first>
- index.html
- .planning/PROJECT.md
</read_first>

<action>
Update `index.html` in the root directory to load the typography selected in CONTEXT.md (Inter and Playfair Display).
1. Add `<link rel="preconnect" href="https://fonts.googleapis.com">`
2. Add `<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>`
3. Add `<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500&family=Playfair+Display:ital,wght@0,400;0,600;1,400&display=swap" rel="stylesheet">`
4. Update the `<title>` tag to "The Scene Within".
</action>

<acceptance_criteria>
- `index.html` contains `https://fonts.googleapis.com/css2?family=Inter`
- `index.html` contains `https://fonts.googleapis.com/css2?family=Playfair+Display`
- `index.html` contains `<title>The Scene Within</title>`
</acceptance_criteria>

### Task 2: Implement Design System CSS Variables and Base Layout
<read_first>
- src/index.css
- .planning/phases/01-foundation-design-system/01-CONTEXT.md
</read_first>

<action>
Overwrite `src/index.css` (remove default Vite boilerplate completely) with the following structure:
1. CSS Reset (margin/padding zero, box-sizing border-box).
2. Root Variables matching the "quiet room" constraints:
   ```css
   :root {
     --color-bg: #FCFBFF; /* Slight lavender off-white base */
     --color-text: #1a1a2e; /* Dark violent-toned gray for text */
     --color-lavender: #E6E6FA; /* Lavender */
     --color-violet: #8A2BE2; /* Violet */
     --color-dark-violet: #4B0082; /* Darker violet for borders/contrast */
     --color-yellow: #FFFFE0; /* Light pastel yellow */
     --color-cyan: #E0FFFF; /* Light pastel cyan */
     --font-ui: 'Inter', sans-serif;
     --font-heading: 'Playfair Display', serif;
     --spacing-sm: 8px;
     --spacing-md: 16px;
     --spacing-lg: 32px;
     --spacing-xl: 64px;
     --max-width: 800px;
   }
   ```
3. Set base `body` styles combining background color, text color, line-height (e.g., 1.6), and `var(--font-ui)`.
4. Apply `var(--font-heading)` to `h1, h2, h3, h4, h5, h6` and adjust font weights to match an editorial vibe (e.g., normal rendering, no bold fonts). Color to `var(--color-dark-violet)`.
5. Define a `.layout-container` class that acts as the constrained column layout: `max-width: var(--max-width); margin: 0 auto; padding: var(--spacing-lg);`.
</action>

<acceptance_criteria>
- `src/index.css` contains `--color-lavender:`
- `src/index.css` contains `--color-violet:`
- `src/index.css` contains `--color-yellow:`
- `src/index.css` contains `--color-cyan:`
- `src/index.css` contains `font-family: var(--font-heading)`
- `src/index.css` contains `.layout-container` definition with `max-width` and `margin: 0 auto`
- The default VITE centered code (`place-items: center` inside `#root` or `body`) is removed from `index.css`.
</acceptance_criteria>

### Task 3: Setup App.tsx Boilerplate
<read_first>
- src/App.tsx
- src/App.css
</read_first>

<action>
1. Overwrite `src/App.tsx` to remove the default Vite counter and React logos boilerplate.
2. Structure the App return to be a simple functional component that returns `<main className="layout-container"><header><h1>The Scene Within</h1><p>Quiet Room Foundation is active.</p></header></main>`.
3. Delete `src/App.css` to rely entirely on `src/index.css` for structural layout to keep things clean. Remove `import './App.css'` from `src/App.tsx`.
</action>

<acceptance_criteria>
- `src/App.tsx` does not contain `useState` or Vite logo imports.
- `src/App.tsx` contains `className="layout-container"`.
</acceptance_criteria>
