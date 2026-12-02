---
name: Advanced Sphinx
description: A seasonal house for rare rooms, printed as a members' book.
colors:
  paper: "#f3ead6"
  paper-deep: "#e6d9bd"
  paper-shade: "#d7c7a6"
  wine: "#3b0d14"
  wine-deep: "#2b090e"
  gold: "#c2a25a"
  gold-deep: "#6f4b27"
  ink: "#14110f"
  ink-soft: "#4f463d"
  rubric: "#7a1724"
typography:
  display:
    fontFamily: "Bodoni Moda, Didot, Times New Roman, serif"
    fontSize: "clamp(3.25rem, 5.2vw, 4.875rem)"
    fontWeight: 400
    lineHeight: 0.94
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Bodoni Moda, Didot, Times New Roman, serif"
    fontSize: "clamp(2.7rem, 5vw, 4.2rem)"
    fontWeight: 400
    lineHeight: 0.94
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Bodoni Moda, Didot, Times New Roman, serif"
    fontSize: "1.7rem"
    fontWeight: 400
    lineHeight: 1.1
    letterSpacing: "0em"
  body:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.625
    letterSpacing: "0em"
  label:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "0.6875rem"
    fontWeight: 500
    lineHeight: 1.5
    letterSpacing: "0.18em"
  mono:
    fontFamily: "Courier Prime, Courier New, monospace"
    fontSize: "0.6875rem"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "0.14em"
rounded:
  none: "0px"
spacing:
  "1": "4px"
  "2": "8px"
  "3": "12px"
  "4": "16px"
  "6": "24px"
  "8": "32px"
  "10": "40px"
  "14": "56px"
  section: "64px"
  section-lg: "96px"
components:
  button-primary:
    backgroundColor: "{colors.rubric}"
    textColor: "{colors.paper}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0 1.25rem"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.none}"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0 1.25rem"
    height: "44px"
  input:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.none}"
    padding: "0 0.75rem"
    height: "44px"
  nav-link:
    backgroundColor: "transparent"
    textColor: "{colors.paper}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0"
    height: "44px"
  programme-row:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "0.75rem 0.25rem"
    width: "100%"
  ticket-stub:
    backgroundColor: "{colors.paper-deep}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "0.75rem 1rem"
    width: "100%"
  membership-tier:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "1.5rem"
---

# Design System: Advanced Sphinx

## Overview

**Creative North Star: "The Season Book"**

Advanced Sphinx should read like a printed season book left open on a dark table: one object, two pages, a visible gutter, and a programme you can mark. The interface is editorial before it is commercial. Its job is to make a fictional house feel deliberate, legible, and worth entering, while keeping every fare and claim openly illustrative.

The material language is paper, ink, wine, and muted gold. Depth comes from the book itself, not from floating cards. Type does most of the work: large Bodoni Moda display lines for atmosphere, Archivo for plain explanation, and Courier Prime only where a ticket or request number would be typed.

Motion is restrained and material: the book settles into place once, the ribbon drops once. Interaction states are quick, legible, and quiet. The result should feel composed enough for a programme and honest enough for a demo.

**Key Characteristics:**

- One open-book hero with a central gutter and a perforated ticket stub.
- A season-programme information model, not a product grid.
- Public and members' rates shown together, with the public rate struck.
- Paper surfaces, square corners, hairline rules, and a single deep shadow.
- Display italic used as a deliberate editorial voice, never as decoration.

## Colors

The palette is wine-dark ground, warm paper, ink, and restrained gold. It should feel like a privately printed book, not a luxury checkout.

### Primary

- **Rubric Red** (#7a1724): The action and selection color on paper. Used for selected programme titles, primary buttons, the ribbon, error text, and the italic word in the h1. On paper it carries the strongest semantic weight.

### Secondary

- **Muted Gold** (#c2a25a): The house's metallic note. Used for rules, small caps on dark surfaces, focus rings on dark, and the "Sphinx" wordmark. It is an accent, not a background wash.
- **Deep Gold** (#6f4b27): The reading gold for small text on paper. Used for folio labels, plate captions, ticket codes, and quiet metadata where #c2a25a would lose contrast.

### Neutral

- **Warm Paper** (#f3ead6): Primary light surface and the page of the book.
- **Paper Deep** (#e6d9bd): Secondary page, ticket stub, and tonal banding.
- **Paper Shade** (#d7c7a6): Supporting paper tone for subtle layering and hover.
- **House Wine** (#3b0d14): Mid-dark ground for bands and muted fills.
- **Deep Wine** (#2b090e): Page ground, header ground, and the dark field around the book.
- **Ink** (#14110f): Primary text on paper and the hover fill for primary actions.
- **Soft Ink** (#4f463d): Secondary text on paper. Never lighter than needed for contrast.

### Named Rules

**The Two-Rate Rule.** When a fare is shown, the public rate is struck and the members' rate is live, both in the same field of view. Never show one without the other.

**The Reading Gold Rule.** Gold on paper is always deep gold (#6f4b27), never the metallic gold (#c2a25a). Metallic gold is for dark grounds and rules.

## Typography

**Display Font:** Bodoni Moda (with Didot, Times New Roman)
**Body Font:** Archivo (with Helvetica Neue, Arial)
**Label/Mono Font:** Courier Prime for ticket and request metadata only

**Character:** Bodoni gives the book its engraved, operatic voice; Archivo keeps the explanation plain and contemporary; Courier appears only where the fiction needs a typewriter.

### Hierarchy

- **Display** (400, `clamp(3.25rem, 5.2vw, 4.875rem)`, 0.94): The h1 only. Tight, high-contrast, with italic reserved for "arriving".
- **Headline** (400, `clamp(2.7rem, 5vw, 4.2rem)`, 0.94): Section titles. Sentence case, balanced wrapping, no letterspacing tricks.
- **Title** (400, 1.1–1.7rem): Programme titles, tier names, form headings, and guest-book quotes.
- **Body** (400, 0.875rem, 1.625): Explanation, descriptions, and form copy. Measures stay roughly 38–66ch.
- **Label** (500, 0.6875rem, 0.14–0.18em, uppercase): Navigation, folios, metadata, buttons, and field labels. Never smaller than 11px for functional text.
- **Mono** (400, 0.6875rem, 0.14em): Ticket codes, request numbers, and confirmation metadata only.

### Named Rules

**The One Italic Rule.** Display italic is a voice, not a style. It is reserved for the word "arriving", the guest-book pull quote, and plate captions. The italic h1 is intentional and should not be "corrected" by a detector.

**The Printed Programme Rule.** Functional text never drops below 11px. If a label feels too large, shorten it rather than shrinking it.

## Layout

The page is a centred 1180px measure on a wine-deep ground. The hero is a two-page spread at `lg`, with a central gutter and a ribbon; below `lg` it becomes one continuous page. Sections use 64px vertical padding on mobile and 96px at `lg`, separated by hairline ink rules rather than card gaps.

The sticky header is 74px tall. Hash targets and the skip-link destination carry a 96px scroll margin so focus never lands under the header. Primary content columns are asymmetric: a narrow editorial column against a wider reading column, never a flat 50/50 split except inside the book itself.

The utility pages are separate printed artifacts in the same book: Contact is a two-page correspondence spread with a letter-line reply slip; Terms is a tipped-in legal leaf with a contents index and clause numbers; NotFound is a withdrawn programme entry with a 404 folio and stamp. They share the masthead, footer, paper/wine ground, folio labels, and hairline rules rather than generic card chrome.

### Named Rules

**The Open Book Rule.** The hero is one object, not a grid of cards. Keep the gutter, the page edges, and the ticket stub intact. Do not split it into detached panels.

**The Margin Rule.** Editorial labels sit in the margin of the reading flow, aligned to rules. They should feel printed onto the page, not attached as badges.

## Elevation & Depth

This system is flat by default. Paper is separated by hairlines, tonal shifts, and the book's own edges. Only the hero book and the contact form receive a deep ambient shadow; the mobile menu panel receives a directional edge shadow. There are no soft card shadows, no glass, and no blurred glows.

### Shadow Vocabulary

- **Book lift** (`0 36px 80px rgba(0,0,0,0.5)`): The hero spread only.
- **Form lift** (`0 28px 70px rgba(0,0,0,0.35)`): The contact request sheet.
- **Menu edge** (`-18px 0 50px rgba(0,0,0,0.35)`): The mobile drawer.

### Named Rules

**The Single Shadow Rule.** If a surface is not the book, the form, or the mobile drawer, it does not get a shadow. Use a border or a paper tone instead.

## Shapes

The form language is printed and rectangular: 0px radius everywhere, 1px hairline borders, dashed rules for perforation, and a clipped ribbon notch. Circles appear only as small status dots if needed; pills are not part of the system.

The ticket stub uses a dashed top or left rule to suggest perforation. The hero ribbon uses a `clip-path` notch. Nothing else is clipped or rounded.

### Named Rules

**The Square Page Rule.** Corners are square. Do not introduce rounded cards, pill buttons, or soft input fields.

## Components

### Buttons

- **Shape:** Square (0px), 44–48px minimum height.
- **Primary:** Rubric red with paper text; hover fills ink. Used for "Reserve seats", "Request access", and "Back to the programme".
- **Outline:** Transparent with an ink hairline; hover fills ink with paper text. Used for "Write another" and non-featured tier actions.
- **Focus:** 2px outline with 3px offset; gold on dark, rubric on paper.

### Cards / Containers

- **Corner Style:** Square (0px).
- **Background:** Paper, paper-deep, or wine-deep. No translucency except the mobile overlay.
- **Shadow Strategy:** Only the book, contact sheet, and mobile drawer.
- **Border:** 1px ink or gold hairline, often at 20–40% opacity.
- **Internal Padding:** 16–32px on mobile, 32–54px on desktop.

### Inputs / Fields

- **Style:** Transparent field on paper with a 1px ink/35 border, square corners, 44px minimum height, 12px horizontal padding.
- **Letter-line variant:** The Contact reply slip removes the side and top borders and horizontal padding, leaving a single 1px ink/35 baseline; labels sit in the margin. The message field shares the baseline treatment.
- **Focus:** Border shifts to rubric and a 2px rubric outline sits 2px outside.
- **Error:** Rubric text at 12px with `aria-describedby`; first invalid field receives focus.

### Navigation

- **Style:** Sticky wine-deep header, 74px tall, gold hairline below. Wordmark is Bodoni with gold "Sphinx".
- **Default / Hover:** Paper/70 small caps; hover turns gold and underlines at 4px offset.
- **Mobile:** Paper drawer from the right, focus-trapped, body scroll locked, focus returned to the menu button.

### Programme Row

A full-width selectable row with date, title, detail, and both rates. Selected state uses rubric text and a 5% rubric tint; hover uses paper-deep. The row is a button with `aria-pressed` and `aria-controls` pointing at the ticket stub.

### Ticket Stub

Paper-deep block with a dashed perforation, member rate, struck public rate, date, house, note, mono code, and primary reserve action. It is the live summary of the selected programme row.

### Membership Tier

Paper article in a bordered three-column table at `md`. The recommended tier uses a 5% rubric tint and a rubric outline badge. Prices are display-sized; "Billed annually · illustrative" stays plain and visible.

## Do's and Don'ts

### Do:

- **Do** keep the h1 as "The art of arriving" with _arriving_ in rubric italic.
- **Do** show the public rate struck and the members' rate live together.
- **Do** use 11px as the floor for functional text and 0.18em tracking for folios.
- **Do** keep the 74px header and 96px scroll margin so focused targets clear the header.
- **Do** use rubric focus outlines on paper and gold focus outlines on wine.
- **Do** label every fabricated quote, fare, and property as illustrative.

### Don't:

- **Don't** replace the engraved plate with stock photography or a remote 3D scene.
- **Don't** add rounded corners, pills, glassmorphism, or soft card shadows.
- **Don't** use pure white or pure black; paper and ink carry the contrast.
- **Don't** introduce a third accent hue; rubric and gold are the whole vocabulary.
- **Don't** show proof that does not exist: no fake review counts, member totals, or scarcity.
- **Don't** remove the intentional display italic because a detector flags it.
