---
name: Modern Country Design System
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
  on-surface-variant: '#54433a'
  inverse-surface: '#313030'
  inverse-on-surface: '#f3f0ef'
  outline: '#877369'
  outline-variant: '#dac2b6'
  surface-tint: '#934b19'
  primary: '#6c2f00'
  on-primary: '#ffffff'
  primary-container: '#8b4513'
  on-primary-container: '#ffc29f'
  inverse-primary: '#ffb68c'
  secondary: '#7d5700'
  on-secondary: '#ffffff'
  secondary-container: '#fdbe49'
  on-secondary-container: '#704e00'
  tertiary: '#314355'
  on-tertiary: '#ffffff'
  tertiary-container: '#485a6d'
  on-tertiary-container: '#bed1e8'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffdbc9'
  primary-fixed-dim: '#ffb68c'
  on-primary-fixed: '#321200'
  on-primary-fixed-variant: '#753401'
  secondary-fixed: '#ffdeab'
  secondary-fixed-dim: '#fabc46'
  on-secondary-fixed: '#271900'
  on-secondary-fixed-variant: '#5f4100'
  tertiary-fixed: '#d1e4fb'
  tertiary-fixed-dim: '#b5c8df'
  on-tertiary-fixed: '#091d2e'
  on-tertiary-fixed-variant: '#36485b'
  background: '#fcf9f8'
  on-background: '#1c1b1b'
  surface-variant: '#e5e2e1'
typography:
  display-hero:
    fontFamily: Noto Serif
    fontSize: 64px
    fontWeight: '700'
    lineHeight: 72px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Noto Serif
    fontSize: 40px
    fontWeight: '600'
    lineHeight: 48px
  headline-md:
    fontFamily: Noto Serif
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-caps:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.1em
  button:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  unit: 4px
  container-max: 1280px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 64px
  section-gap: 120px
---

## Brand & Style

This design system embodies a "Modern Country" aesthetic—a fusion of heritage warmth and contemporary precision. It targets a discerning audience that values craftsmanship, longevity, and the tactile nature of high-quality materials. The emotional response is one of grounded luxury: reliable, authentic, and calm.

The design style is **Minimalist-Tactile**. We utilize heavy white space and a restricted color palette to ensure the interface feels fast and clean, while using specific color accents and typography to suggest the textures of leather, denim, and wood. Every element is high-contrast and intentional, moving away from digital "fuzziness" toward a crisp, editorial experience that mirrors a premium lifestyle magazine.

## Colors

The palette is rooted in the natural world. **Leather Brown** (#8B4513) serves as the primary action color, providing a rich, organic anchor for the brand. **Caramel** (#C68E17) is used for secondary accents and high-priority highlights. **Denim Blue** (#2C3E50) provides a sturdy, sophisticated contrast, used primarily for subtle decorative elements or specific product categories.

**Matte Black** (#1A1A1A) is used for all functional UI elements—text, icons, and borders—to ensure high readability and a modern edge. The background strategy utilizes **Off-White/Beige** (#F5F5DC) for large structural sections to soften the visual impact, while **Pure White** (#FFFFFF) is reserved for product cards and content containers to make high-quality imagery pop.

## Typography

The typography strategy relies on a sophisticated "High-Low" pairing. **Noto Serif** is used for hero titles and major section headings to evoke an elegant, traditional feel. It should be typeset with generous leading and occasional italicization for emphasis.

**Inter** handles all functional duties. It provides a clean, utilitarian contrast to the serif headings. All UI labels, navigation links, and micro-copy use Inter to maintain a fast, modern app-like feel. Use the `label-caps` style for category headers and small metadata to add an editorial, organized structure to the page.

## Layout & Spacing

The design system uses a **Fixed Grid** model for desktop to maintain an editorial, "lookbook" feel, centering the content within a 1280px container. On smaller screens, the layout transitions to a fluid model with generous margins.

Whitespace is treated as a core design element, not just a separator. Vertical rhythm is expansive; sections are separated by large gaps (120px) to allow the high-quality photography to breathe. Use a 12-column grid for product listings, typically spanning 3 columns per item on desktop (4 items per row) to ensure product images are large and detailed.

## Elevation & Depth

To maintain a "Modern Country" aesthetic, we avoid heavy drop shadows and synthetic blurs. Depth is achieved through **Tonal Layering** and **Fine Outlines**.

1.  **Level 0 (Base):** Off-white (#F5F5DC) for the main page background.
2.  **Level 1 (Surface):** Pure white (#FFFFFF) for product cards and menus, defined by a 1px Matte Black border at 10% opacity rather than a shadow.
3.  **Level 2 (Interaction):** When an element is hovered, apply a subtle, crisp shadow: `0px 4px 12px rgba(26, 26, 26, 0.08)`. This mimics the way a physical object sits slightly off a surface.

Depth is also communicated through "overlapping" elements—for example, a product image slightly breaking the boundary of its container or text overlapping a background image.

## Shapes

The shape language is primarily **Soft (0.25rem)**. This subtle rounding removes the clinical harshness of sharp corners while remaining far more professional and "premium" than bubbly, fully rounded shapes.

-   **Buttons & Inputs:** Use a 4px (0.25rem) radius.
-   **Product Cards:** Use a 4px (0.25rem) radius for the container, and ensure images within also follow this radius.
-   **Tags/Chips:** Use a 2px radius for a sharper, more "tagged" look.
-   **Iconography:** Use 20px icons with a 1.5px stroke weight. Icons should be linear and geometric to match the Inter typeface.

## Components

**Buttons**
Primary buttons are solid Matte Black with white Inter Medium text. Secondary buttons use a Matte Black 1.5px border with no fill. All buttons feature a 4px radius. Action links use Leather Brown with a persistent 1px underline.

**Input Fields**
Inputs are transparent with a 1px Matte Black border (20% opacity). On focus, the border becomes 100% Matte Black. Labels are always `label-caps` positioned above the field.

**Product Cards**
Cards are minimal. The image is the hero, followed by a Noto Serif product name and an Inter price. No borders on the card itself; use white space to define the boundaries. A subtle "Quick Add" button appears on hover.

**Chips & Filters**
Used for sizes or categories. Rectangular with a 2px radius. Selected state uses a Leather Brown background with white text; unselected uses a Beige background with Matte Black text.

**Navigation**
A clean, persistent top bar with Matte Black links in Inter. Use a thin Denim Blue line (2px) at the very top of the browser for a subtle brand signature.

**Imagery**
All photography should have a warm, natural temperature. Backgrounds in photos should be "real world" (linen textures, wooden tables, outdoor light) to reinforce the country aesthetic.