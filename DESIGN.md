---
name: Versalo
description: An editorial storefront with bold navy type, sky blue surfaces and tactile product photography.
colors:
  ink: "#091735"
  ink-hover: "#233d72"
  sky: "#c0eaff"
  orange: "#ff7324"
  paper: "#fff"
  demo: "#dbf2ff"
  focus: "#cb4300"
  error: "#a8210d"
typography:
  display:
    fontFamily: "Figtree Variable, sans-serif"
    fontSize: "8.45cqw"
    fontWeight: 900
    lineHeight: 1
    letterSpacing: "-0.051em"
  headline:
    fontFamily: "Figtree Variable, sans-serif"
    fontSize: "min(4vw, 54px)"
    fontWeight: 850
    lineHeight: 1.04
    letterSpacing: "-0.04em"
  title:
    fontFamily: "Figtree Variable, sans-serif"
    fontSize: "clamp(24px, 2vw, 28px)"
    fontWeight: 820
    lineHeight: 1.1
    letterSpacing: "-0.032em"
  body:
    fontFamily: "Figtree Variable, sans-serif"
    fontSize: "clamp(17px, 1.3vw, 18px)"
    fontWeight: 500
    lineHeight: 1.42
  label:
    fontFamily: "Figtree Variable, sans-serif"
    fontSize: "17px"
    fontWeight: 700
rounded:
  action: "0.44em"
  field: "9px"
  panel: "26px"
  illustration: "18px"
spacing:
  form-gap: "18px"
  panel-inset: "clamp(28px, 3.3vw, 48px)"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.action}"
    padding: "0.68em 1.15em"
  button-primary-hover:
    backgroundColor: "{colors.ink-hover}"
  input:
    textColor: "{colors.ink}"
    rounded: "{rounded.field}"
    padding: "13px"
---
# Design System: Versalo

## Overview

**Creative North Star: "The Editorial Storefront"**

Generously spaced lettering shares a sky blue background with a single product photograph. The folded V and heavy wordmark anchor the page. A white product tag connects the image to a working translation example.

Three benefit illustrations follow the same bag from its translated name through a strap detail to a French cart button. A tilted orange price tag hangs beside a white signup slip. A navy footer groups the brand, page links and common questions.

**Key Characteristics:**

- Tight, left-aligned headlines and open body copy.
- Vivid orange fabric against cool blue surfaces.
- A fixed product photograph and price while the language changes.

## Colors

Navy ink carries text, primary actions, selected languages and the footer backdrop. Sky blue connects the photograph and offer. White supports reading and data entry. Pale blue distinguishes the demo cart. Burnt orange marks keyboard focus and dark red marks invalid input.

## Typography

Use Figtree Variable throughout. Display type and the plan price share the heaviest weight. Step down through section headings and titles to medium body copy. Keep supporting paragraphs within 36ch on desktop. At 760px and below, display type uses 18cqw with a 0.946 line height.

## Layout

Center the content within 1320px. The three benefit columns use a fluid gap from 20px to 36px. The pricing section pairs two equal columns within 1120px. On smaller screens the price comes first. At 1000px and below the product tag widens to 42%. At 760px and below, use 5% hero gutters, place the full-width tag over the photograph’s lower edge, stack both grids and keep the language picker and signup action beside the wordmark.

## Elevation & Depth

**The Product Tag Rule.** Reserve the diffuse shadow (`0 1cqw 2.3cqw #0d244538`) for the white tag overlapping the product. Use solid color changes and horizontal rules elsewhere.

## Shapes

Round the signup slip and place a perforated rule with semicircular cutouts beneath its title. Give fields and primary buttons tighter corners. Use a pill outline for the header action and rounded strokes for directional arrows.

## Components

- **Actions.** Pair white text with a right arrow on ink. Lighten the fill on hover. Keyboard focus uses a 3px outline with a 3px offset.
- **Translation example.** Invert the selected language button. Wipe the name and description into place over 280ms only when motion is allowed. Keep the tabular price steady.
- **Signup.** Put each label above its input. Pair a red field border with an adjacent explanation. Replace the form with a heading and status message on success.

## Do's and Don'ts

- **Do** keep the product texture legible against the blue backdrop.
- **Do** check language changes and form errors at 390px.
- **Don't** add a separate cart caption to the translation example.
- **Don't** animate the entire tag when only its copy changes.
