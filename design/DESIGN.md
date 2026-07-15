---
name: Kinetic Industrialism
colors:
  surface: '#131313'
  surface-dim: '#131313'
  surface-bright: '#3a3939'
  surface-container-lowest: '#0e0e0e'
  surface-container-low: '#1c1b1b'
  surface-container: '#201f1f'
  surface-container-high: '#2a2a2a'
  surface-container-highest: '#353534'
  on-surface: '#e5e2e1'
  on-surface-variant: '#e9bcb5'
  inverse-surface: '#e5e2e1'
  inverse-on-surface: '#313030'
  outline: '#af8781'
  outline-variant: '#5e3f3a'
  surface-tint: '#ffb4a8'
  primary: '#ffb4a8'
  on-primary: '#680200'
  primary-container: '#e10600'
  on-primary-container: '#fff2f0'
  inverse-primary: '#c00500'
  secondary: '#c6c6c7'
  on-secondary: '#2f3131'
  secondary-container: '#454747'
  on-secondary-container: '#b4b5b5'
  tertiary: '#b4c5ff'
  on-tertiary: '#002a77'
  tertiary-container: '#0163ff'
  on-tertiary-container: '#f4f4ff'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#ffdad4'
  primary-fixed-dim: '#ffb4a8'
  on-primary-fixed: '#410100'
  on-primary-fixed-variant: '#930300'
  secondary-fixed: '#e2e2e2'
  secondary-fixed-dim: '#c6c6c7'
  on-secondary-fixed: '#1a1c1c'
  on-secondary-fixed-variant: '#454747'
  tertiary-fixed: '#dbe1ff'
  tertiary-fixed-dim: '#b4c5ff'
  on-tertiary-fixed: '#00174a'
  on-tertiary-fixed-variant: '#003ea7'
  background: '#131313'
  on-background: '#e5e2e1'
  surface-variant: '#353534'
  obsidian: '#0A0A0A'
  racing-red: '#E10600'
  pure-white: '#FFFFFF'
  graphite: '#1A1A1A'
typography:
  display-xl:
    fontFamily: Hanken Grotesk
    fontSize: 120px
    fontWeight: '800'
    lineHeight: 110px
    letterSpacing: -0.05em
  display-lg:
    fontFamily: Hanken Grotesk
    fontSize: 80px
    fontWeight: '800'
    lineHeight: 80px
    letterSpacing: -0.04em
  display-lg-mobile:
    fontFamily: Hanken Grotesk
    fontSize: 48px
    fontWeight: '800'
    lineHeight: 52px
    letterSpacing: -0.03em
  headline-bold:
    fontFamily: Hanken Grotesk
    fontSize: 56px
    fontWeight: '700'
    lineHeight: 60px
    letterSpacing: -0.02em
  headline-thin:
    fontFamily: Hanken Grotesk
    fontSize: 56px
    fontWeight: '100'
    lineHeight: 60px
    letterSpacing: -0.02em
  body-lg:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: '400'
    lineHeight: 32px
    letterSpacing: 0em
  body-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
    letterSpacing: 0em
  label-mono:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.1em
spacing:
  unit: 8px
  gutter: 32px
  margin-desktop: 80px
  margin-mobile: 24px
  section-gap: 160px
---

## Brand & Style

The design system embodies a high-performance software engineering aesthetic, blending the meticulous finish of premium consumer electronics with the aggressive, technical precision of Italian automotive engineering. The narrative is one of "Raw Sophistication"—where industrial efficiency meets cinematic storytelling.

The design style is a hybrid of **High-Contrast Minimalism** and **Technical Brutalism**. It utilizes expansive black voids to frame high-impact content, creating a sense of infinite depth. Visual interest is generated through extreme typographic scale, sharp geometric transitions, and a "physics-first" interaction model that makes the UI feel heavy, magnetic, and mechanical. 

Key attributes include:
- **Cinematic Pacing:** Using scroll-triggered reveals and pinned sections to control the narrative flow.
- **Aggressive Contrast:** Sharp cuts and diagonal clip-paths disrupt traditional horizontal layouts.
- **Industrial Precision:** Monochromatic foundations punctuated by a singular, high-intensity accent color.

## Colors

The palette is strictly limited to three tones to maintain a high-tension, premium atmosphere. 

- **Obsidian (#0A0A0A):** The foundation. Used for all backgrounds to create a "darkroom" effect where content appears to float.
- **Racing Red (#E10600):** The statement color. Used exclusively for high-priority actions, critical status indicators, and subtle technical accents. It represents energy and precision.
- **Pure White (#FFFFFF):** The information layer. Reserved for typography and hairline structural elements (chrome).

Avoid any mid-tone grays or secondary hues. Use transparency (opacity) on white for secondary information rather than introducing new gray hex codes.

## Typography

Typography functions as a primary visual element, not just a vehicle for information. 

- **Weight Contrast:** Headlines should frequently mix `700/800` weights with `100` weights within the same sentence to emphasize specific keywords and create a technical, editorial feel.
- **Tight Tracking:** Display sizes use negative letter-spacing to create a dense, "heavy" visual block.
- **Technical Labels:** Small metadata and labels use a monospaced font to reinforce the engineering studio theme.
- **Scale:** Information hierarchy is extreme. If a headline is not massive, it should be significantly smaller (body size) to maintain the "Massive Whitespace" philosophy.

## Layout & Spacing

The layout is built on a **12-column Fixed Grid** for desktop, but relies heavily on "Safe Zones" and dramatic vertical spacing.

- **Verticality:** Use extreme padding between sections (`160px+`) to allow each statement to breathe.
- **Asymmetry:** Align content to the grid but use diagonal clip-paths on image containers and section transitions to create a sense of forward motion.
- **Pinned Scrolling:** Elements should often pin to the center of the viewport while background content or images transition behind them.
- **The "Bento" Break:** For technical specs, use a rigid grid of varying card sizes, but ensure the outer margins remain massive to avoid a cluttered look.

## Elevation & Depth

Depth is not conveyed through traditional shadows, but through **light and motion**.

- **Tonal Layers:** The background is the lowest level (`#0A0A0A`). Floating elements or cards use a slightly lighter `Graphite` surface or a hairline `Pure White` border (0.5px) to define edges.
- **3D Tilt:** Interactive cards should use a physics-based 3D tilt effect on hover, catching "virtual light" on the edges.
- **Optical Depth:** Backgrounds should occasionally feature high-blur gradients of `#E10600` (at 5-10% opacity) to create a sense of atmospheric depth behind the content.
- **Sharp Cuts:** Avoid all blurs for shadows. If a shadow is required for legibility, use a hard-edged, offset black shape.

## Shapes

The shape language is strictly **Sharp/Industrial**. 

- **Zero Radius:** All buttons, cards, and input fields must have 0px border radius. 
- **Beveled Edges:** Use 45-degree corner cuts (clip-paths) for decorative elements or specific CTA containers to mimic high-end machinery or stealth aesthetics.
- **Geometric Marks:** No icons. Use simple geometric primitives (triangles, squares, thin lines) to indicate direction or status.

## Components

### Buttons
- **Primary:** Sharp-edged, Racing Red background, White bold caps typography. Includes a "magnetic" hover effect where the button moves slightly toward the cursor.
- **Secondary:** Ghost style with a 1px White border. On hover, fills with White and flips text to Obsidian.

### 3D Tilt Cards
- Used for project highlights. Hard-edged containers with full-bleed photography. On hover, the card follows the mouse pitch and yaw, and the border-color brightens to Racing Red.

### Input Fields
- Underline-only style (1px White). Labels use `label-mono` and sit above the field. Focus state turns the underline to Racing Red.

### Lists
- Separated by hairline 0.5px White dividers. Hovering over a list item triggers a large-scale image preview that follows the cursor (magnetic reveal).

### Navigation
- A minimal, pinned top-bar. Links are small `label-mono`. The "Menu" toggle is a simple two-line geometric mark that expands into a full-screen Obsidian overlay with `display-xl` typography links.