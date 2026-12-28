# Chromatic Studio — Portfolio visual direction

## Purpose
Visual direction for Bernardita's Product Designer portfolio. The site should feel editorial, contemporary, thoughtful and digitally fluent: a balance of strategic product thinking, human-centered design and visual confidence.

## Art direction
- Editorial Tech + Contemporary Minimalism.
- Warm off-white canvas, charcoal typography, generous whitespace and a clear grid.
- Use saturated accents intentionally rather than making every section colorful.
- The work and case-study imagery should remain the visual focus.
- Avoid generic SaaS-template styling, excessive gradients, glassmorphism and decorative animation.

## Color tokens

| Token | Hex | Role |
|---|---|---|
| `--color-charcoal` | `#20232D` | Primary text, navigation, dark panels |
| `--color-periwinkle` | `#8295F4` | Digital accent, secondary CTA, interactive highlights |
| `--color-vermilion` | `#E34F35` | Primary CTA and key emphasis |
| `--color-ice-blue` | `#DCE3F8` | Cool project surfaces and section backgrounds |
| `--color-coral` | `#F19A83` | Warm secondary accent, hover details |
| `--color-blush` | `#EAD4CC` | Warm project surfaces |
| `--color-sand` | `#CFC5B9` | Neutral surfaces and subtle separators |
| `--color-concrete` | `#B9B8B3` | Borders, dividers, muted UI details |
| `--color-canvas` | `#F5F0E9` | Main page background |

## Suggested semantic tokens
```css
:root {
  --color-charcoal: #20232D;
  --color-periwinkle: #8295F4;
  --color-vermilion: #E34F35;
  --color-ice-blue: #DCE3F8;
  --color-coral: #F19A83;
  --color-blush: #EAD4CC;
  --color-sand: #CFC5B9;
  --color-concrete: #B9B8B3;
  --color-canvas: #F5F0E9;

  --color-text-primary: var(--color-charcoal);
  --color-text-secondary: #596070;
  --color-background: var(--color-canvas);
  --color-surface-cool: var(--color-ice-blue);
  --color-surface-warm: var(--color-blush);
  --color-border: var(--color-concrete);
  --color-action-primary: var(--color-vermilion);
  --color-action-secondary: var(--color-periwinkle);
}
```

## Usage proportions
Treat these as a visual starting point, not rigid constraints:
- 35% warm canvas / light neutral backgrounds.
- 20% charcoal / dark structural areas and typography.
- 15% periwinkle.
- 10% vermilion.
- 10% ice blue.
- 10% blush and other warm supporting neutrals.

The overall page should still read as mostly light and editorial. Periwinkle and vermilion should not compete in the same component. Prefer one accent per interaction or visual block.

## UI application
- Main background: `#F5F0E9`.
- Main typography: `#20232D`.
- Secondary copy: `#596070`.
- Primary CTA: vermilion background with white text, after checking contrast at actual font size.
- Secondary CTA: periwinkle background with charcoal text.
- Cool project card: ice blue background.
- Warm project card: blush background.
- Dark editorial panel: charcoal background with ice-blue copy and periwinkle eyebrow labels.
- Borders and dividers: sand or concrete, used subtly.

## Typography direction
Use a clean sans-serif family for most of the interface (e.g. Manrope for headings and Inter for body/UI). An editorial serif may be introduced sparingly for one expressive accent, but do not use more than two families without a clear reason.

## Layout and interaction
- Minimal top navigation: BF® / Work / About / Contact.
- Hero with concise positioning statement and two clear actions.
- Selected-work section with large, image-led project cards.
- About/approach section can use a charcoal panel.
- Use restrained motion: subtle reveal, hover and image transitions.
- Responsive layout, keyboard focus states and reduced-motion support are required.

## Accessibility notes
Do not assume all palette combinations are accessible. Check WCAG contrast for every text/background pairing. In particular, test small white text on vermilion and charcoal text on periwinkle in the actual UI. Use charcoal or another verified dark foreground when white does not pass. Never communicate state through color alone.

## Content principle
Do not invent metrics, outcomes, testimonials or project details. Each case study should explain the challenge, the designer's role, the reasoning behind key decisions, the solution and evidence of impact or learning.

## Reference image
Use `chromatic-studio-portfolio-visual.png` as a visual reference for the overall color direction and homepage composition. It is a concept board, not a pixel-perfect specification.
