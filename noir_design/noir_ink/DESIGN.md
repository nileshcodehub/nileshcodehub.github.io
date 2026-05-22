---
name: Noir & Ink
colors:
  surface: '#f9f9f9'
  surface-dim: '#dadada'
  surface-bright: '#f9f9f9'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f3f3f3'
  surface-container: '#eeeeee'
  surface-container-high: '#e8e8e8'
  surface-container-highest: '#e2e2e2'
  on-surface: '#1b1b1b'
  on-surface-variant: '#444748'
  inverse-surface: '#303030'
  inverse-on-surface: '#f1f1f1'
  outline: '#747878'
  outline-variant: '#c4c7c8'
  surface-tint: '#5d5f5f'
  primary: '#5d5f5f'
  on-primary: '#ffffff'
  primary-container: '#ffffff'
  on-primary-container: '#747676'
  inverse-primary: '#c6c6c7'
  secondary: '#5e5e5f'
  on-secondary: '#ffffff'
  secondary-container: '#e0dfdf'
  on-secondary-container: '#626363'
  tertiary: '#5f5e5e'
  on-tertiary: '#ffffff'
  tertiary-container: '#ffffff'
  on-tertiary-container: '#767575'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e2e2e2'
  primary-fixed-dim: '#c6c6c7'
  on-primary-fixed: '#1a1c1c'
  on-primary-fixed-variant: '#454747'
  secondary-fixed: '#e3e2e2'
  secondary-fixed-dim: '#c7c6c6'
  on-secondary-fixed: '#1a1c1c'
  on-secondary-fixed-variant: '#464747'
  tertiary-fixed: '#e4e2e1'
  tertiary-fixed-dim: '#c8c6c6'
  on-tertiary-fixed: '#1b1c1c'
  on-tertiary-fixed-variant: '#474747'
  background: '#f9f9f9'
  on-background: '#1b1b1b'
  surface-variant: '#e2e2e2'
typography:
  headline-lg:
    fontFamily: Bodoni Moda
    fontSize: 64px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-lg-mobile:
    fontFamily: Bodoni Moda
    fontSize: 40px
    fontWeight: '700'
    lineHeight: '1.1'
  headline-md:
    fontFamily: Bodoni Moda
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.2'
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-mono:
    fontFamily: Space Mono
    fontSize: 12px
    fontWeight: '400'
    lineHeight: '1.4'
    letterSpacing: 0.1em
spacing:
  unit: 4px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 64px
  stack-sm: 12px
  stack-md: 32px
  stack-lg: 80px
---

## Brand & Style

The design system is rooted in the high-contrast world of 1950s film noir, reimagined through a lens of modern brutalism. It evokes a sense of mystery, authority, and timeless sophistication. This light-mode adaptation maintains the "ink-on-paper" feel of a high-end literary journal or a redacted government dossier.

The aesthetic rejects the softness of modern web trends in favor of stark, dramatic compositions and raw structural integrity. The UI should feel like a vintage film title card—deliberate, impactful, and unapologetically bold. Visual interest is generated not through color or transparency, but through the interplay of sharp geometry, crisp typography, and intentional negative space.

## Colors

This design system utilizes a strict monochromatic palette to maintain focus and dramatic tension. Shifting to a light mode emphasizes the "ink-on-paper" aesthetic.

- **Primary Background:** Pure White (#FFFFFF) is the foundation for all screens.
- **Primary Content:** Pure Black (#000000) is used for headings and high-priority interactions to ensure maximum legibility and authority against the white canvas.
- **Secondary Content:** Silver/Gray (#A0A0A0) is reserved for body text, meta-data, and inactive states, reducing visual noise.
- **Structural Accents:** Darker grays (#333333) are used for subtle borders and surface layering where pure white-on-white requires slight differentiation.

Avoid all mid-tone transitions; the goal is high-contrast "chiaroscuro" lighting.

## Typography

The typographic hierarchy is the primary driver of the design system's editorial feel.

- **Headlines:** Use **Bodoni Moda**. Its high contrast between thick and thin strokes provides the classic "fashion-magazine" and cinematic title aesthetic. It should always be set with tight leading.
- **Body Text:** Use **Inter** for sustained reading. It provides a clean, neutral anchor that doesn't compete with the dramatic headings.
- **Technical Labels & Data:** Use **Space Mono**. This monospaced font introduces a technical, "dossier" feel to metadata, buttons, and small labels. Always use uppercase with generous letter spacing for labels to maximize the retro-technical vibe.

## Layout & Spacing

The layout philosophy follows a rigid, modernist grid. Content is organized into clear blocks with aggressive white space to create breathing room.

- **Grid:** Use a 12-column fixed grid for desktop. Align all elements strictly to the grid lines. 
- **Rhythm:** Spacing follows a 4px base unit. Use larger "stack" increments (32px, 80px) to separate major sections, reinforcing the minimalist, brutalist structure.
- **Margins:** Desktop layouts should feature wide margins (64px+) to mimic the look of a framed film still or printed manuscript.
- **Borders:** Use 1px or 2px solid black borders to define containers. Do not use soft padding to imply structure; use hard lines.

## Elevation & Depth

In this design system, depth is not simulated with light-source shadows or blurs. Instead, it is expressed through:

1.  **Layering:** Surfaces are stacked using pure white backgrounds with black 1px outlines. 
2.  **Hard Shadows:** If an element needs to "float," use a hard, 100% opacity offset shadow (e.g., `4px 4px 0px #000000`). This mimics the look of cut-out paper or brutalist print design.
3.  **Negative Space:** Use the absence of content to imply focus. Higher-priority items are surrounded by more white space.
4.  **Inversion:** To highlight an active state or a "raised" element, invert the color scheme (Black background with White text).

## Shapes

The shape language is strictly sharp and architectural. 

All UI elements—buttons, cards, inputs, and containers—must have **0px corner radius**. Any use of rounded corners or "pills" would undermine the stark, noir aesthetic. Right angles reinforce the structural, brutalist influence and maintain a high-fashion, editorial edge.

## Components

- **Buttons:** Rectangular with 1px or 2px black borders. Primary buttons use a solid black fill with white text (inverted). Secondary buttons are transparent with black borders and black text. Use uppercase Space Mono for button labels.
- **Input Fields:** Bottom-border only or full 1px black border rectangles. Labels should be small, uppercase mono text placed above the field or "slashed" into the top border.
- **Cards:** Defined by 1px black borders. No shadows unless they are the 100% opacity "hard" offset type. Use high-contrast imagery (black and white photography with heavy grain) within cards.
- **Lists:** Separated by horizontal 1px lines. Avoid bullets; use Space Mono numerals (e.g., 01, 02) or simple dashes.
- **Chips/Tags:** Small rectangular boxes with black borders and mono text. No rounded corners.
- **Imagery:** All photography should be processed in high-contrast black and white with a visible film grain overlay. Deep shadows should be allowed to fall to pure black to contrast against the white UI.