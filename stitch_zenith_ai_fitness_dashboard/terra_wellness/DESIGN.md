---
name: Terra Wellness
colors:
  surface: '#fff8f5'
  surface-dim: '#dfd9d5'
  surface-bright: '#fff8f5'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#faf2ef'
  surface-container: '#f4ece9'
  surface-container-high: '#eee7e3'
  surface-container-highest: '#e8e1de'
  on-surface: '#1e1b19'
  on-surface-variant: '#55433d'
  inverse-surface: '#33302e'
  inverse-on-surface: '#f7efec'
  outline: '#88726c'
  outline-variant: '#dbc1b9'
  surface-tint: '#99462a'
  primary: '#99462a'
  on-primary: '#ffffff'
  primary-container: '#d97757'
  on-primary-container: '#541400'
  inverse-primary: '#ffb59e'
  secondary: '#655d54'
  on-secondary: '#ffffff'
  secondary-container: '#ede0d4'
  on-secondary-container: '#6c6359'
  tertiary: '#5f5e5b'
  on-tertiary: '#ffffff'
  tertiary-container: '#93928f'
  on-tertiary-container: '#2b2b29'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffdbd0'
  primary-fixed-dim: '#ffb59e'
  on-primary-fixed: '#390b00'
  on-primary-fixed-variant: '#7a2f15'
  secondary-fixed: '#ede0d4'
  secondary-fixed-dim: '#d0c5b9'
  on-secondary-fixed: '#201b13'
  on-secondary-fixed-variant: '#4d463d'
  tertiary-fixed: '#e5e2de'
  tertiary-fixed-dim: '#c8c6c2'
  on-tertiary-fixed: '#1c1c19'
  on-tertiary-fixed-variant: '#474744'
  background: '#fff8f5'
  on-background: '#1e1b19'
  surface-variant: '#e8e1de'
typography:
  display-lg:
    fontFamily: Playfair Display
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Playfair Display
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
  headline-lg-mobile:
    fontFamily: Playfair Display
    fontSize: 28px
    fontWeight: '600'
    lineHeight: 36px
  headline-md:
    fontFamily: Playfair Display
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  body-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
    letterSpacing: 0.05em
  caption:
    fontFamily: Plus Jakarta Sans
    fontSize: 12px
    fontWeight: '400'
    lineHeight: 16px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 8px
  container-margin-mobile: 20px
  container-margin-desktop: 64px
  gutter: 16px
  section-gap: 48px
---

## Brand & Style

This design system is built on the philosophy of "The Human Element." It moves away from the aggressive, performance-driven aesthetics of traditional fitness apps (neon, high-contrast dark modes, sharp angles) and toward a serene, editorial, and organic experience. 

The brand personality is grounded, sophisticated, and warm. It is designed for a premium audience that views fitness as a holistic lifestyle rather than a chore. The emotional response should be one of "calm focus"—a digital environment that feels like a high-end wellness sanctuary. 

The style utilizes a **Tactile / Minimalist** hybrid. It emphasizes high-quality typography, generous whitespace to allow content to breathe, and soft, organic layers that mimic natural materials like linen, stone, and clay.

## Colors

The palette is rooted in a "nude" and "earth" spectrum, designed to feel breathable and human-made.

- **Primary (Terracotta):** Used sparingly for calls to action, active states, and focus indicators. It provides a warm, energized accent against the neutrals.
- **Secondary (Taupe):** Used for secondary UI elements, iconography, and supporting text. It grounds the design in a natural, stony feel.
- **Tertiary (Cream/Bone):** The primary surface color for containers and cards, providing a soft contrast against the off-white background.
- **Neutral (Charcoal):** Reserved for primary typography and deep grounding elements. It is never true black, ensuring the contrast remains soft on the eyes.
- **Background (Parchment):** A warm, off-white base that prevents the clinical feel of pure #FFFFFF.

## Typography

The typography strategy employs an editorial pairing to convey luxury and accessibility.

- **Headlines:** Uses a sophisticated serif to create an authoritative yet graceful presence. Tracking is slightly tightened on larger display sizes to mimic high-end magazine layouts.
- **Body & UI:** Uses a soft, geometric sans-serif. The rounded terminals provide a friendly, human touch while maintaining high legibility for workout stats and instructions.
- **Labels:** Small caps and increased letter spacing are used for category labels and overlines to provide a structural, organized feel without relying on heavy borders.

## Layout & Spacing

This design system uses a **Fluid-Fixed Hybrid** grid. While the grid stretches, content is often contained within a maximum width to ensure an editorial, readable line length.

- **Whitespace:** Use generous margins between sections to evoke a sense of "breath."
- **Rhythm:** An 8px linear scale governs all padding and margins.
- **Mobile:** Elements should utilize a single-column stack with significant vertical padding (at least 24px) between distinct modules.
- **Desktop:** A 12-column grid with wide margins (64px+) to create a centered, focused experience.

## Elevation & Depth

Depth in this design system is achieved through **Organic Layering** rather than intense shadows.

- **Shadows:** Use extremely soft, long-diffusion shadows with a hint of the secondary taupe color in the shadow's tint. This mimics natural sunlight hitting a surface. (e.g., `0 10px 30px rgba(122, 113, 103, 0.08)`).
- **Tonal Layers:** Elevation is primarily communicated by placing white surfaces over the parchment background.
- **Soft Outlines:** For interactive elements like input fields, use a 1px solid border in a very pale taupe rather than a shadow, maintaining a clean, "paper-like" aesthetic.

## Shapes

The shape language is **Soft and Natural**. 

- **Containers:** Use a base radius of 0.5rem (8px) for standard cards. 
- **Large Elements:** Primary image containers or full-width sections should use `rounded-xl` (1.5rem/24px) to feel approachable and organic.
- **Avoid:** Complete circles (except for profile avatars) or sharp 0px corners, as they feel too technical or aggressive for this wellness-focused aesthetic.

## Components

- **Buttons:** Primary buttons are solid Terracotta with white text, featuring 8px rounded corners. Secondary buttons use a Taupe outline with a transparent background.
- **Cards:** Cards should have no border, utilizing the soft "Organic Layering" shadow and a pure white background against the parchment page.
- **Inputs:** Text fields should be subtly filled with a light cream color and a bottom-only border (or very soft all-around border) to mimic a high-end stationery feel.
- **Chips/Tags:** Use rounded-pill shapes with a light taupe fill and dark charcoal text for workout categories (e.g., "Yoga", "Mindfulness").
- **Progress Bars:** Use a thick, 8px height with a soft Taupe track and a Terracotta fill. The ends should be rounded to maintain the organic feel.
- **List Items:** Separate list items with a very thin (1px) light-cream divider, ensuring ample vertical padding (16px+) to prevent a cluttered appearance.