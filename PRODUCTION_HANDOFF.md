# Staffing Solutions by Sarah — Production Handoff

Current pause/resume state: see `CHECKPOINT.md`.

## Authority and scope

Current scope remains only:

1. Preloader
2. Preloader-to-navbar passage
3. First hero

Do not build later sections, forms, backend, analytics, deployment, or About
Sarah. Sarah belongs in a later About section and is not the hero subject.

Current mockup direction overrides the original three-frame gate: Precision Fit
was rejected, Working World was selected, and The Passage should be simplified
into motion inside that same world. Build only lightweight mockups until the flow
is approved. Do not begin final 3D animation or production frontend work.

## Locked creative system

Core idea: **industrial precision + human ambition**.

The site is a bright, warm architectural world. It must not become an all-dark
brown website.

- 55–65% bone, ivory, warm fog, and light stone
- 20–30% mineral grey, smoked taupe, and translucent glass
- 8–12% deep brown-grey and charcoal for recesses, frames, shadows, and text
- Dark sage at 2% maximum for tiny status glints, thin connections, and logo
- No green environmental light, blue glass, neon, aurora, gold-led styling, or
  generic gradient fields

Industry must be recognizable through refined spatial cues: fabrication
tolerances, structural frames, inspection light, control glass, material
handling, gantries, production thresholds, and engineering control planes.
Avoid gears, hard hats, handshakes, arrows, puzzle pieces, chains, literal
factory wallpaper, generic recruitment symbols, and abstract luxury blobs.

## Earlier 14-second production concept

This detailed sequence is retained as historical production thinking. The
current five-frame, 15-second lightweight storyboard in `CHECKPOINT.md`
overrides it until motion review resumes.

The preloader is an opaque first state and first scene. "Curtain" describes
occlusion behavior only; never render literal fabric, drapes, folds, or a stage
wipe. It does not disappear and restart the website. One search object, one
environment, one camera, and one material world continue into the navbar and
hero.

### 0.00–1.10 — Search object appears

- Full viewport opens in bright bone fog with warm studio light.
- `Searching for...` sits above the field, never inside it.
- Search icon appears; compact glass object expands horizontally.
- Thin inspection-light trace reveals the perimeter once.
- Motion: `easeOutCubic`; no bounce or neon beam.

### 1.10–5.30 — Hiring-manager intent

- Pick two controlled-random hiring-manager queries per visit.
- Type, pause, select/refine one meaningful term, then replace the query.
- Each confirmed term sends a warm inspection-light response through distant
  precision-fit structures.
- Camera advances slowly by 4–6%; it never stops or reverses.

Hiring-manager query pool:

- `CNC machinists for automotive plant`
- `licensed millwrights near me`
- `industrial electricians manufacturing`
- `tool and die makers`
- `maintenance technicians automotive`
- `automotive manufacturing talent`
- `skilled trades staffing firms Ontario`
- `production supervisors`
- `controls engineers`

### 5.30–9.70 — Job-seeker intent

- Pick two controlled-random job-seeker queries per visit.
- Use natural typing: two micro-pauses and no more than one correction.
- Candidate-side structures emerge opposite the employer-side structures.
- Faint intent trails remain in smoked glass, then converge toward centre.

Job-seeker query pool:

- `CNC machinist jobs automotive`
- `automotive industry jobs`
- `skilled trades jobs near me`
- `millwright careers`
- `industrial electrician jobs`
- `maintenance technician jobs`
- `manufacturing recruiters near me`
- `automotive production jobs`

Natural refinements may include:

- `cnc jobs` → `CNC machinist jobs automotive`
- `need a millwright` → `licensed millwright automotive plant`
- `staffing firms` → `skilled trades staffing firms Ontario`

### 9.70–11.70 — Precision fit

- Employer requirement and human capability align around one believable
  professional at human scale.
- Shared intent resolves to a role overlap such as
  `CNC machinist — automotive`.
- Two engineered structures adjust around the person; the person is never
  forced into a box.
- Lock uses `easeInOutQuart`, restrained glass refraction, and soft mechanical
  fit. No clank, hard snap, or cliché connection icon.

### 11.70–13.10 — Brand resolve

- Search text expands into `Staffing Solutions by Sarah`.
- Real logo appears without redraw, recolour, crop, or fabricated geometry.
- Search shell thickens into the protected liquid-glass casing.
- Architectural frames withdraw to open the passage.

### 13.10–14.00 — Navbar and hero continuation

- Same search object lifts and docks into final navbar position.
- Do not unmount/remount the shell.
- Camera passes through the smoked-glass threshold into the Working World hero.
- No hard cut, fade to black, page reload, layout jump, or animation reset.
- Final hero headline remains undecided. Do not invent one.

## Randomness rules

- Random-looking, not uncontrolled random.
- Pick exactly two employer and two candidate queries per first visit.
- Timing, camera path, final alignment, logo resolve, and navbar dock never vary.
- Query pool stays inside CNC, skilled trades, manufacturing, automotive,
  maintenance, engineering, production, and staffing-firm language.

## Controls and performance

- First visit: 14.0 seconds
- Returning visit: 0.8–1.0 second brand resolve and dock
- `Skip intro` visible from 0.8 seconds
- Skip uses a 350ms controlled dock transition; never jumps to a different shell
- Reduced motion: static glass field, two text fades, brand resolve, 250ms dock;
  no camera travel, fog motion, or precision lock
- Hero assets load during the 5.30–11.70 second query sequence
- Pause continuous movement when page is hidden
- Search updates must not spam assistive technology
- Keyboard focus, WCAG AA contrast, and deliberate mobile layout required

## Supplied 21st.dev search component

The supplied `ExpandingSearchDock` is a mechanical reference only. Do not use it
unchanged.

Keep:

- Compact icon-to-field expansion
- Framer Motion orchestration concept
- Search geometry as the visible opening object

Replace:

- `AnimatePresence` swapping two different shells; use one persistent shell
- Click-to-expand behavior; first visit is timeline-driven
- Hardcoded `width: 320`; use responsive measured geometry
- Close/X reset; use separate `Skip intro`
- Animated `backdropFilter`; animate opacity/transform and keep blur stable
- User-controlled query state; drive display text from the master timeline
- Generic `bg-card`, `border-border`, and muted theme tokens

## 21st.dev mechanics shortlist

Do not retrieve paid component code until explicitly approved.

- `6208` Interactive Light — inspection-light behavior
- `17712` Fluted Glass — passage refraction
- `18254` Kinetic Grid — very restrained structural grid only
- `16314` Volumetric Studio — warm studio-light reference
- `17875` Scroll Image Tunnel — transition timing reference only
- `15025` Glassmorphism Navigation — shell-material reference only; protected
  navigation design remains authoritative
- `18473` Border Beam — one warm-white perimeter trace maximum; never looping

Reject warp tunnels, aurora, rainbow morphs, blue glass, neon/cyber grids,
generic dark shaders, particle clouds, SaaS hero layouts, and recruitment
templates.

## Historical Blender gate and current decision

The original gate requested these three frames:

1. **Precision Fit / preloader** — engineered employer and role structures align
   around one professional; search shell remains visible.
2. **The Passage / transition** — aligned threshold opens; camera begins moving
   through smoked glass toward the working world.
3. **Working World / hero** — one believable professional stands between refined
   skilled-work mass and engineering, operations, leadership, finance, and
   professional-support space. Bright warm atmosphere, human focal plane,
   restrained camera drift.

Use the captured Figma references:

- `outputs/figma-captures/01-working-world.jpg`
- `outputs/figma-captures/02-precision-fit.jpg`
- `outputs/figma-captures/03-human-editorial.jpg`
- `outputs/figma-captures/04-recommendation-map.jpg`

Decision: retain Precision Fit as rejected history, use The Passage only as a
motion reference, and use Working World as the visual basis for all current
mockups.

## Verified existing assets

- Real vector logo: `ss-logo-3d/logo.svg`
- Existing 3D logo export: `ss-logo-3d/logo-3d.glb`
- Existing logo render: `ss-logo-3d/blender_render.png`
- Early standalone preloader: `Assets/staffing_solutions_preloader.html`
- Video references: `Assets/*.mp4` — reference only until rights/use are confirmed

Do not use the two Pinterest-capture HTML files. Existing early preloader is not
the implementation base: it does not become the navbar or continue into the
hero, and its query logic does not match the approved dual-perspective sequence.

## Current Blender approval files

- `outputs/blender-approval/01-precision-fit.png`
- `outputs/blender-approval/02-the-passage.png`
- `outputs/blender-approval/03-working-world.png`
- Editable Blender sources sit beside the PNG files.
- The transition and hero import the protected `ss-logo-3d/logo.svg` directly.
- Approval status: Working World selected for lightweight mockups. Do not begin
  final frontend implementation yet.
