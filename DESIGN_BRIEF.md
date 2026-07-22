# Staffing Solutions by Sarah

> **Latest approved direction:** Follow `PRODUCTION_HANDOFF.md` for the current
> preloader timing, search-query logic, palette balance, hero framing, and
> Blender approval gate. It overrides any conflicting early concept language
> below.

## Scope

Design and implement only two connected homepage states:

1. Preloader
2. Main hero

Do not build later homepage sections, secondary pages, forms, or production backend work.

## Design Read

Founder-led recruitment landing experience for Canadian manufacturing and skilled-trades employers and candidates. Premium, calm, architectural, dimensional, and human. Avoid generic recruitment-template visuals.

Design dials:

- DESIGN_VARIANCE: 8
- MOTION_INTENSITY: 7
- VISUAL_DENSITY: 4

## Visual Language

- Warm stone: `#D8D3CA`
- Light surface: `#ECE7DE`
- Warm graphite: `#292F2F`
- Primary dark text: `#222827`
- Light text: `#F2EEE7`
- Warm metallic detail: `#A68F62`
- Dark sage: `#4B635E`
- Brand green: `#3D7A65`

Green is restrained. Use it for the logo, selected nodes, active states, and small highlights. No green section backgrounds, neon glow, generic gradients, or glass-card dashboard styling.

Use `/Users/TTTG/Sites/Assets/visuals.png` as the primary composition reference. Treat `/Users/TTTG/Sites/Assets/staffing_solutions_preloader.html` as an early prototype only. Do not read, copy, publish, or import the two large Pinterest-capture HTML files.

## Preloader Experience

The full viewport opens in a warm architectural environment with studio lighting, natural shadow, depth, and a restrained connected-particle structure.

`Searching for...` sits outside and above the search box. It never appears inside the box.

Motion sequence:

1. Search icon appears.
2. Rounded search box grows horizontally from a compact state.
3. Near-match phrases animate inside the box.
4. Phrases initially feel random, then increasingly close to the brand.
5. Pacing accelerates as the search becomes more precise.
6. Search resolves exactly to `Staffing Solutions by Sarah`.
7. Brand logo appears beside the resolved name.
8. Logo and brand lockup move upward into their final navbar position.
9. Search object transforms into the persistent liquid-glass navbar.
10. Environment continues directly into the hero with no hard cut or page reload.

Suggested near-match montage:

- Staffing Support
- Talent Solutions
- Recruitment Support
- Workforce Solutions
- Talent Support
- Staffing Services
- Recruitment Solutions
- Staffing Solutions
- Staffing Solutions by Sarah

Do not present the near matches as errors. They should feel like an intelligent search narrowing toward the correct result.

Include an immediately visible `Skip intro` control. Returning-visitor and reduced-motion modes should resolve rapidly to the final brand state.

## Liquid-Glass Navbar

The transformed search object becomes one persistent physical glass object.

- Fixed while scrolling
- Same dimensions and spacing through all states
- Blur, inner refraction, thin highlights, and controlled transparency
- Light text over dark scenes
- Dark text over bright scenes
- Increased opacity over detailed photography or video
- Contrast changes must be driven by explicit section theme states, not unreliable live pixel sampling
- No oversized pill navigation and no generic glassmorphism cards

Desktop navigation:

- Brand lockup
- Candidates
- Employers
- About Sarah
- Process
- Jobs
- Contact
- One primary CTA

Navigation stays on one line and remains under 80px high.

## Main Hero

The hero is the resolved continuation of the preloader environment.

Left side:

- Working headline: `The Right People. Real Solutions.`
- Short support line focused on staffing and recruitment for employers and professionals
- Primary actions: `Find Work` and `Find Talent`

Right side:

- Dimensional connected-talent sculpture
- Nodes represent people, roles, and employers
- Slow weighted motion
- Restrained pointer response
- Natural studio lighting
- No neon glow

The full hero, headline, support line, and both actions must fit inside the initial desktop viewport.

## Motion and Accessibility

- Animate transforms and opacity only where practical
- No scroll event handlers tied to React state
- Reduced motion must stop continuous canvas/WebGL movement
- Pause animation when the page is hidden
- Search updates must not spam assistive technology
- Keyboard-visible skip control
- Strong focus states and WCAG AA contrast
- Mobile layout collapses deliberately to one column

## Deliverable

Produce one locally runnable high-fidelity interactive prototype for the preloader-to-hero transition. Include a short README with run instructions and known limitations.
