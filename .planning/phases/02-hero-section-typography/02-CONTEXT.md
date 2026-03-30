# Phase 2 Context: Hero Section & Typography

## Implementation Decisions

Based on user-provided screenshots reflecting the real client content, the Hero section will faithfully implement the exact copy and layout shown.

1.  **Layout**: Pure typographic hero section within the `.layout-container` width constraints. No full hero image to strictly adhere to the "quiet room" aesthetic.
2.  **Typography Formatting**:
    *   **Pre-title**: "A QUIET ROOM INSIDE A LOUD INDUSTRY" (Small caps, light, tracked out letter-spacing)
    *   **Main Headline**: "Reflective sessions for artists who want to hear themselves again." (`Playfair Display` serif, massive text, bold but soft color)
    *   **Subheadline**: "The Scene Within is a private, grounded space for models, actors, musicians, filmmakers, and creatives to explore identity, creative blocks, performance anxiety, and the emotional weight of visibility." (`Inter` sans-serif, legible reading size)
3.  **Interactive Elements**:
    *   **Availability Pill**: A rounded pill component with a purple pulsing(?) dot and text "Next availability: 3 slots this week • Replies within 24 hours".
    *   **Primary CTA Button**: Solid background (`--color-violet`), white text, rounded corners. Label: "Book a session".
    *   **Secondary CTA Button**: Outlined button, transparent background, dark text, rounded corners. Label: "How I work".
4.  **Footer Notes**:
    *   **Disclaimer**: Small footnote text under the buttons: "Non-clinical. No diagnosis. Not a substitute for therapy or emergency care."
5.  **Navigation (Header Prep)**:
    *   We will also need a preliminary header showing the logo (`The Scene Within`, with subtext `Entertainment Psychology • Reflective Sessions`) and the navigation links (`Focus`, `About`, `Services`, `Approach`, `Fees`, `FAQ`, `Book` button) as seen in the screenshot.

## Rationale
Using the client-approved copy ensures we are building the site exactly to their intent. The pure typographic design highlights the brand's aesthetic constraints (Lavender, Violet, Yellow, Cyan) and editorial vibe.

## Boundaries
- We are implementing the top navigation and the hero section *only* in this phase.
- Further sections (`Focus Areas`, `About`, `Services`, etc.) will be handled in Phase 3 (Service Information).
- Actual `Book` interaction will just scroll down or be a placeholder until Phase 4 (Booking Integration).
