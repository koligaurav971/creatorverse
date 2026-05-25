# Creator Brand: Premium Platform

## Tone & Aesthetic
Futuristic, premium gaming-tech. Dark glassmorphism with neon purple, cyan, and blue accents. Apple minimalism meets Discord vibrancy, Framer-inspired smooth animations.

## Purpose & Users
Personal brand platform for creators. Premium showcase for projects, memberships, and community engagement. Users: creators, members, free/premium/VIP tiers.

## Differentiation
Neon glow effects on interactive elements. Glassmorphic depth with frosted glass cards. Vibrant accent usage on CTAs and hover states. Gaming-tech forward aesthetic.

## Color Palette (OKLCH)

| Token | Light L | Dark L | Intent |
|-------|---------|--------|--------|
| background | 0.99 | 0.08 | Deep black/navy for dark mode |
| foreground | 0.15 | 0.96 | High contrast text |
| primary | 0.35 | 0.72 0.24 285 | Neon purple (#a855f7) |
| accent | 0.35 | 0.70 0.28 262 | Neon purple accent for glow |
| card | 1.0 | 0.12 | Subtle glassmorphic card base |
| muted | 0.95 | 0.2 | Dimmed backgrounds |
| border | 0.9 | 0.2 | Subtle borders, accent-tinted |
| destructive | 0.55 0.22 25 | 0.65 0.19 22 | Error/warning red |
| chart-1 | 0.65 0.22 40 | 0.70 0.28 262 | Purple data accent |

## Typography
**Display**: Space Grotesk (gaming-tech forward, bold)  
**Body**: DM Sans (clean, readable, modern)  
**Mono**: GeistMono (code, technical content)  

Hierarchy: 32/28/24/20/16/14/12px weights 400/700.

## Structural Zones

| Zone | Background | Border | Intent |
|------|-----------|--------|--------|
| Hero | gradient overlay + blur | none | Full-width animated intro |
| Navigation | card/40 glassmorphic | accent/10 | Sticky header |
| Content sections | background | subtle | Light spacing |
| Cards/projects | card/40 glassmorphic | accent/20 glow | Elevated, interactive |
| Chat area | card/30 | accent/15 | Community messaging |
| Footer | background | border/40 | Dark, minimal |

## Elevation & Depth
Glassmorphism layers: card backgrounds at 40% opacity, subtle cyan/purple borders at 10-20% opacity. Shadows: elevated (0 20px 40px black/30%), glow effects on hover.

## Spacing & Rhythm
Base: 4px grid. Padding: 16/24/32/48px. Gaps: 16/24px. Consistent card spacing, rhythmic section breaks.

## Motion & Animation
**Transition**: all 300-500ms cubic-bezier(0.4, 0, 0.2, 1)  
**Keyframes**: float (3s infinite), glow (2s infinite), fade-in (0.6s)  
**Choreography**: Staggered card entrance, hover glow pulse, smooth scrolling parallax.

## Component Patterns
Glassmorphic cards with hover glow. Neon-accented CTAs with pulse animation. Badge variations for membership tiers. Animated status indicators for online/offline.

## Constraints & Rules
- No full-page gradients; use depth through layers
- Neon accents sparingly on interactive elements
- Glassmorphism only on cards/overlays; backgrounds remain flat dark
- All colors via CSS tokens; no arbitrary color values
- Rounded corners: 12-16px for consistency

## Signature Detail
Neon glow pulse on hover (purple: rgba(168, 85, 247, 0.3→0.6), cyan: rgba(0, 240, 255, 0.2→0.4)). Creates gaming-tech feel with smooth, premium execution.
