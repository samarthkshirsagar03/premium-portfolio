# Design Brief

## Direction

**Premium Portfolio** — Handcrafted luxury tech aesthetic combining editorial sophistication with bold, modern energy.

## Tone

Refined maximalism with purposeful restraint — nothing generic, every detail intentional. Gold + electric blue on deep charcoal creates visual tension and premium energy.

## Differentiation

Asymmetric grid layouts, scroll-triggered parallax sections, diagonal dividers, subtle cursor glow effects, and animated text entrances that feel bespoke, not templated.

## Color Palette

| Token       | OKLCH           | Role                                  |
| ----------- | --------------- | ------------------------------------- |
| background  | 0.14 0.015 50   | Deep charcoal — warm, not cool blacks |
| foreground  | 0.92 0.01 60    | Off-white with warmth                 |
| card        | 0.18 0.018 50   | Elevated surfaces with depth          |
| primary     | 0.72 0.17 70    | Warm gold — luxury, hierarchy         |
| accent      | 0.77 0.24 195   | Electric blue — energy, interactive   |
| muted       | 0.22 0.02 50    | Secondary cards, subtle elements      |
| border      | 0.28 0.02 50    | Dividers with warmth                  |

## Typography

- Display: Space Grotesk — Geometric, premium, strong personality for hero and section headings
- Body: DM Sans — Clean, modern, highly readable for paragraphs and UI labels
- Mono: Geist Mono — Technical, balanced for code blocks or meta text
- Scale: Hero `text-7xl md:text-9xl font-bold tracking-tighter`, H2 `text-4xl md:text-5xl font-bold`, Label `text-xs font-semibold uppercase tracking-widest`, Body `text-base text-foreground/85`

## Elevation & Depth

Surface hierarchy via layered backgrounds (background → card → popover) and warmth shifts. Minimal subtle shadows (elevated only for floating cards). Depth through parallax and z-index stacking, not aggressive shadows.

## Structural Zones

| Zone    | Background     | Border           | Notes                                        |
| ------- | -------------- | ---------------- | -------------------------------------------- |
| Header  | card/0.18 L    | border (0.28 L)  | Sticky nav with warm undertone               |
| Content | background     | —                | Alternating card/background for rhythm       |
| Section | muted (0.22 L) | —                | Every other section elevated via background  |
| Footer  | card (0.18 L)  | border-t         | Same treatment as header for balance         |

## Spacing & Rhythm

Large section gaps (6–8rem) with tight internal component spacing (0.75–1.5rem) create editorial breathing room. Asymmetric padding on cards reinforces handcrafted feel.

## Component Patterns

- Buttons: Gold primary on dark background, electric blue for secondary/hover. Medium radius (8px), transition-smooth.
- Cards: Warm card background with subtle border, no shadow. Hover lifts via transform, glow effect via cursor-glow utility.
- Badges: Accent color with inverse text, small pill shape (16px radius).
- Links: Inline accent highlight, hover underline with subtle animation.

## Motion

- Entrance: Fade-in + slide-up staggered on scroll (0.6s duration). Hero text animated line-by-line on load.
- Hover: transform scale(1.02) + cursor-glow opacity shift (0.2s).
- Decorative: Parallax float on certain hero elements (4s infinite). Smooth scroll to section triggers parallax depth.
- No bouncy easing — cubic-bezier(0.4, 0, 0.2, 1) for all transitions.

## Constraints

- Never use raw hex colors or `bg-[#...]` arbitrary values — token names only.
- Accent (electric blue) used sparingly — highlight interactive elements, CTAs, emphasis. Never fills entire sections.
- All animations tied to scroll or interaction — no auto-playing decorative animations.
- Radius capped at 8px baseline; no full pills unless explicitly design-approved.

## Signature Detail

Gold/warm undertone throughout (borders, text shadows, backgrounds) contrasts with electric blue accents, creating a distinctive color tension that reads as premium without being cold or corporate.
