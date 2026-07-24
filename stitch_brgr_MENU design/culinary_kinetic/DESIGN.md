---
name: Culinary Kinetic
colors:
  surface: '#fcf9f8'
  surface-dim: '#dcd9d9'
  surface-bright: '#fcf9f8'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f6f3f2'
  surface-container: '#f0eded'
  surface-container-high: '#eae7e7'
  surface-container-highest: '#e5e2e1'
  on-surface: '#1c1b1b'
  on-surface-variant: '#404942'
  inverse-surface: '#313030'
  inverse-on-surface: '#f3f0ef'
  outline: '#707971'
  outline-variant: '#c0c9c0'
  surface-tint: '#306948'
  primary: '#00351c'
  on-primary: '#ffffff'
  primary-container: '#0f4d2e'
  on-primary-container: '#82bd95'
  inverse-primary: '#98d4ab'
  secondary: '#7d5700'
  on-secondary: '#ffffff'
  secondary-container: '#ffba31'
  on-secondary-container: '#6e4c00'
  tertiary: '#2b2d2d'
  on-tertiary: '#ffffff'
  tertiary-container: '#414343'
  on-tertiary-container: '#afb0b0'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#b3f1c6'
  primary-fixed-dim: '#98d4ab'
  on-primary-fixed: '#002110'
  on-primary-fixed-variant: '#145131'
  secondary-fixed: '#ffdeaa'
  secondary-fixed-dim: '#ffba31'
  on-secondary-fixed: '#271900'
  on-secondary-fixed-variant: '#5f4100'
  tertiary-fixed: '#e2e2e2'
  tertiary-fixed-dim: '#c6c6c7'
  on-tertiary-fixed: '#1a1c1c'
  on-tertiary-fixed-variant: '#454747'
  background: '#fcf9f8'
  on-background: '#1c1b1b'
  surface-variant: '#e5e2e1'
typography:
  display-lg:
    fontFamily: Lexend
    fontSize: 72px
    fontWeight: '700'
    lineHeight: 80px
    letterSpacing: -0.02em
  display-md:
    fontFamily: Lexend
    fontSize: 56px
    fontWeight: '700'
    lineHeight: 64px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Lexend
    fontSize: 40px
    fontWeight: '600'
    lineHeight: 48px
  headline-lg-mobile:
    fontFamily: Lexend
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
  headline-md:
    fontFamily: Lexend
    fontSize: 28px
    fontWeight: '600'
    lineHeight: 36px
  body-lg:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: '400'
    lineHeight: 30px
  body-md:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  label-lg:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '600'
    lineHeight: 20px
    letterSpacing: 0.05em
  price-display:
    fontFamily: Lexend
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 32px
rounded:
  sm: 0.5rem
  DEFAULT: 1rem
  md: 1.5rem
  lg: 2rem
  xl: 3rem
  full: 9999px
spacing:
  unit: 8px
  container-padding: 48px
  gutter: 24px
  stack-sm: 12px
  stack-md: 24px
  stack-lg: 48px
  touch-target-min: 56px
---

## Brand & Style
The design system is engineered for a premium kiosk experience that bridges the gap between high-end dining and fast-casual efficiency. The brand personality is confident, appetizing, and technologically seamless. 

The aesthetic is a fusion of **Minimalism** and **Glassmorphism**, emphasizing high-fidelity food photography as the primary interface element. The "Apple-level" polish is achieved through extreme attention to micro-interactions, subtle background blurs that maintain context during the ordering flow, and a "squishy" tactile feel that makes touch interactions delightful and intuitive for a diverse user base.

## Colors
This design system utilizes a high-contrast palette to drive appetizing appeal and clear wayfinding. 

- **Primary (Deep Forest Green):** Used for structural brand elements, headers, and successful state indicators. It provides a grounded, premium feel.
- **Accent (Warm Mustard Yellow):** Reserved strictly for primary actions (CTA), price points, and highlights. This color must always pass AA contrast against the primary green and dark charcoal.
- **Neutral (Dark Charcoal):** Used for primary typography and deep surface layers to ensure maximum legibility under varying kiosk lighting conditions.
- **Glass Layer:** A semi-transparent white with a heavy backdrop-filter (blur: 20px) is used for overlays, ensuring the food photography remains visible but blurred when the user is focused on customization menus.

## Typography
Typography is prioritized for "arm's length" readability common in kiosk environments. **Lexend** provides a friendly, rounded geometric feel that echoes the shape of the product (buns, patties) while maintaining a premium edge. **Inter** is used for technical details, ingredient lists, and instructional text to ensure clarity and high information density where needed.

Large-scale display sizes are used for the "Welcome" and "Order Finished" screens, while functional labels use slightly increased letter spacing for readability on touch screens.

## Layout & Spacing
The layout follows a **Fluid Grid** model optimized for large-format vertical touch displays (16:9 or 21:9). 

- **Safe Zones:** Content is inset by 48px from all edges to avoid physical bezel interference.
- **Visual Rhythm:** An 8px base unit governs all dimensions. Most components utilize 24px (3 units) or 48px (6 units) of internal padding to create a "breathable" premium feel.
- **Touch Targets:** No interactive element (button, checkbox, ingredient toggle) is smaller than 56px in height/width to accommodate all hand sizes. 
- **The "Hero" Focus:** The top 40% of the screen is typically reserved for high-fidelity imagery, with the ordering interface sliding up or overlaying via glassmorphism panels.

## Elevation & Depth
Depth is created through a combination of **Glassmorphism** and **Ambient Shadows**.

1.  **Base Layer:** Solid Primary Green or photography background.
2.  **Mid Layer (Cards):** Soft White or Glass panels with a 15% opacity drop shadow (Blur: 30px, Spread: 0, Offset-Y: 10px). These hold product information and modifiers.
3.  **Top Layer (Sticky Actions):** The "Checkout" bar or "Cart" summary sits on the highest elevation, using a more aggressive shadow to appear as if it is floating above the scrollable content.

Backdrop blurs (minimum 20px) are applied to all modal overlays to prevent visual noise from the background imagery from interfering with text legibility.

## Shapes
The shape language is extremely soft and approachable, utilizing "Pill-shaped" aesthetics for high-frequency touch points. 

- **Primary Buttons:** Fully rounded (pill) to suggest "pressability."
- **Product Cards:** Use a 32px (rounded-xl) corner radius to create a container that feels modern and safe.
- **Selection States:** When an item is selected, the stroke thickness is 4px in Mustard Yellow, following the same corner radius as the container.

## Components
- **Buttons:** Primary buttons are large, Mustard Yellow with Dark Charcoal text. Secondary buttons are outlined or Primary Green with white text.
- **Ingredient Chips:** Used for adding/removing toppings. Active chips are Mustard Yellow; inactive are light grey with a minus/plus icon.
- **Product Cards:** Feature a top-aligned photo with a subtle gradient overlay at the bottom to ensure the price and name (Lexend Bold) are legible.
- **Quantity Selector:** A horizontal pill-shaped component with large '-' and '+' touch targets (64px) and the number centered.
- **Navigation Tabs:** Located at the bottom or left-side, using large icons and Lexend Medium labels for categories (Burgers, Sides, Drinks).
- **Glass Overlays:** Used for "Nutrition Info" or "Allergen" popups, ensuring the main product remains partially visible behind the information.