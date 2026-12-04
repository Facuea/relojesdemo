---
name: ORO — Fine Timepieces
description: A luxury watch presented as an assembly manual, where every piece has its place.
colors:
  ink: "#0b0b0c"
  graphite: "#17171a"
  ash: "#a9a8a4"
  paper: "#f4f4f2"
  gold: "#c8a45a"
  bronze: "#7d6227"
typography:
  display:
    fontFamily: "Archivo, sans-serif"
    fontSize: "clamp(2.4rem, 5.4vw, 5rem)"
    fontWeight: 700
    lineHeight: 0.95
    letterSpacing: "-0.03em"
    fontVariation: "'wdth' 125"
  headline:
    fontFamily: "Archivo, sans-serif"
    fontSize: "3.75rem"
    fontWeight: 600
    lineHeight: 1.02
    letterSpacing: "-0.02em"
    fontVariation: "'wdth' 125"
  title:
    fontFamily: "Archivo, sans-serif"
    fontSize: "1.875rem"
    fontWeight: 600
    lineHeight: 1.2
    fontVariation: "'wdth' 125"
  body:
    fontFamily: "Archivo, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Archivo, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
    lineHeight: 1.43
rounded:
  sm: "2px"
  md: "6px"
  lg: "8px"
spacing:
  xs: "8px"
  sm: "12px"
  md: "20px"
  lg: "40px"
  section: "80px"
  section-wide: "128px"
components:
  button-gold:
    backgroundColor: "{colors.gold}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: "0 24px"
    height: "48px"
  button-gold-hover:
    backgroundColor: "{colors.paper}"
  button-line:
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: "0 24px"
    height: "48px"
  button-line-hover:
    backgroundColor: "{colors.gold}"
    textColor: "{colors.ink}"
  button-ink:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.md}"
    padding: "0 24px"
    height: "48px"
  button-ink-hover:
    backgroundColor: "{colors.gold}"
    textColor: "{colors.ink}"
  filter-chip:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "0 16px"
    height: "44px"
  filter-chip-selected:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  field:
    rounded: "{rounded.md}"
    padding: "12px 16px"
    typography: "{typography.body}"
  part-callout:
    rounded: "{rounded.md}"
    padding: "12px"
  watch-card:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "20px"
---

# Design System: ORO — Fine Timepieces

## Overview

**Creative North Star: "The Assembly Manual"**

The grammar of a brick build-instruction booklet, translated into a luxury palette of ink, gold, white and dark gray. A module grid sits behind the page, parts are boxed with their counts, steps carry big numerals, gold marks the piece being added, and a dashed outline marks what is pending or absent.

The system is precise and flat. Hierarchy comes from keyline frames, expanded type and the alternation of ink and paper fields. Macro photography carries the luxury; the interface recedes around it. It rejects the centred-watch, black-and-gold serif page.

**Key Characteristics:**
- 48px module grid drawn as hairlines on ink or paper.
- Keyline-framed boxes with small radii and no shadows.
- One family, Archivo, expanded to 125% for display.
- Solid means present; dashed means pending, available or absent.
- Parts are shown with a drawn icon, a quantity and a name.

## Colors

A near-monochrome of ink and paper with one metal, used in two strengths according to the ground.

### Primary
- **Case Gold** (gold): primary action, prices and years on ink, the new part in an assembly diagram, the current step, the selected thumbnail, hover and focus on dark ground.

### Secondary
- **Aged Bronze** (bronze): gold's stand-in on paper, for focus rings, seat outlines, guide arrows, measurements, the range control and the selected distributor.

### Neutral
- **Dial Ink** (ink): page ground, text on paper, heavy keylines.
- **Case-Back Graphite** (graphite): raised dark panels and photo wells.
- **Manual Paper** (paper): light sections, cards, text on ink. Secondary lines are paper or ink at reduced opacity.
- **Steel Ash** (ash): captions, spec keys and secondary text on ink.

### Named Rules
**The New Part Rule.** In a diagram, gold is the piece being added; placed pieces are paper and pending pieces are dashed outlines.

**The Bronze On Paper Rule.** On light ground, gold may fill a control behind ink text; thin gold lines and gold text switch to bronze.

## Typography

**Display Font:** Archivo at 125% width (with sans-serif)
**Body Font:** Archivo at normal width

**Character:** One variable family doing two jobs: wide and heavy like a stamped part number, normal width for reading.

### Hierarchy
- **Display** (700, clamp up to 5rem, 0.95): the hero statement.
- **Headline** (600, 2.25rem rising to 3.75rem at 768px, 1.02, balanced): section headings.
- **Title** (600, 1.25rem to 2.25rem): collection, step, watch and card names.
- **Quote** (300, 1.5rem to 2.25rem): quotations, expanded and light.
- **Step numeral** (800, 6rem, 1): the current assembly step.
- **Body** (400, 1rem, 1.125rem for leads): reading text, held to about 65ch or 28 to 36rem.
- **Label** (600, 0.875rem): buttons and field labels, sentence case.

### Named Rules
**The Expanded Means Object Rule.** Width 125% is for headings, names, quantities, prices and numerals, never for running text or controls' labels.

**The Aligned Figures Rule.** Prices, counts and specifications use tabular numerals where they change or stack.

## Layout

Sections pad 20px by 80px, becoming 40px by 128px at 768px, around a 1360px container; the navigation and hero use 1440px. The fixed header is 64px and anchors offset by that amount. Gaps between modules are 12px or 20px.

Grids collapse to one column on phones. The catalog goes one, two (640px), three (1024px) columns. Collections use a 7/5 split of twelve columns with the first spanning two rows. Two-part panels split at 1024px (768px for limited editions). The hero places the photo to the right at 68% width on large screens and above the text below that, closing with a strip of part call-outs (two columns, then four). Navigation links fold into a menu below 1024px.

## Elevation & Depth

No shadows. Depth is tonal (ink, graphite, paper) and structural (keylines). Photographs under text take an ink gradient. The sticky header is near-opaque ink (95%) with a hairline below.

### Named Rules
**The Keyline Rule.** A surface is separated by a border or a tone change, never by a shadow.

## Shapes

Barely eased rectangles: controls and call-outs 6px, cards and panels 8px, unit boxes 2px. No pills or circular buttons.

Keyline weight follows the ground: 1px translucent paper (15 to 30%) on ink; 2px ink on paper for cards, panels and step buttons, 1px translucent ink for chips. Dashed borders are reserved for disabled, empty, pending and available states.

## Components

### Buttons
Firm rectangular blocks, 48px minimum, 24px side padding, 600 at 0.875rem, optional 16 to 18px Lucide icon.
- **Gold:** the primary action; hover turns paper.
- **Line:** border in the current text color, so it works on either ground; hover fills gold.
- **Ink:** primary action on paper; hover fills gold.
- **Focus / Disabled:** 2px outline offset 4px (gold on ink, bronze on paper); disabled is dashed at 40% opacity. Color transitions take 300ms.

### Chips
Filter toggles, 44px tall, with the result count beside the label. Selected inverts to ink; an option with no results is dashed and disabled.

### Cards / Containers
- **Watch card:** 8px radius, 2px ink border at 80%, 4:5 photo with a boxed material tag, wide name, spec line, price pinned to the bottom. Hover turns the border bronze and scales the photo to 110% over 700ms.
- **Collection tile:** full-bleed photo under an ink gradient, text at the bottom, gold link line; hover turns the border gold.

### Inputs / Fields
Transparent, 1px border in the current color, 6px radius, 12px by 16px, visible label above. Focus uses the same outline as buttons. Status messages sit below the form in plain text.

### Navigation
Fixed ink bar with the expanded gold wordmark, a hairline divider and a two-line descriptor. Links are 0.875rem and turn gold on hover. Below 1024px a menu button opens a stacked list; Escape closes it.

### Part Call-out
The signature box: a 40px line icon on the left, and beside it a column with a wide tabular quantity such as "26×" (1.25rem, 700) over its name (0.875rem, 80% opacity). 12px padding and gap inside a 6px keyline, translucent paper on ink and ink on paper. The layout is fixed and the name wraps under the quantity.

### Part Icons
Six flat front views, each with its own silhouette: case, plate, wheel, balance, dial and crystal. 48-unit viewBox, 2.2 stroke in the current color, no fill. They are drawn separately from the diagram layers, which do not read at icon size.

### Assembly Viewer
Numbered step buttons (current gold, done ink, pending paper), an exploded SVG of stacked layers in shallow perspective (elliptical discs with thickness, each with its own detail, 2px ink outline) where the new part descends toward a dashed bronze seat with an arrow, a large step numeral, the step's part call-out and measurement. Pieces move over 700ms and stop under reduced motion.

### Unit Boxes
One 14px box per unit of a limited series: solid ash for allocated, dashed gold for available, with the count also written out.

**Seating motion.** Entering content drops 28px into place from 40% opacity over 0.9s with cubic-bezier(.16, 1, .3, 1), only when motion is allowed.

## Do's and Don'ts

### Do:
- **Do** frame information in keyline boxes on the module grid.
- **Do** use dashed outlines for pending, available, empty or disabled states, and pair them with text.
- **Do** switch to bronze for focus and thin accents on paper.
- **Do** alternate full ink and full paper sections.
- **Do** let large photography lead and keep controls square and quiet.

### Don't:
- **Don't** add drop shadows or glows.
- **Don't** use a serif or a second type family.
- **Don't** set gold text or hairlines on paper.
- **Don't** use dashed borders as decoration.
- **Don't** round controls into pills or circles.
- **Don't** fall back to a centred watch on black with gold serif type.
