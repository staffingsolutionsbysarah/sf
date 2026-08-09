# Staffing Solutions by Sarah — Full-Site Storyboard V2

Date: 2026-07-24  
Status: Art direction and route architecture locked by Ja; exact copy, media,
timing, and integrations remain subject to implementation review  
Interactive authority: React/Vite at `http://127.0.0.1:5173/`  
Implementation authority: `CHECKPOINT.md`

## 1. What this package is

This package reframes the approved page architecture as one spatial working world.
Physical scrolling may control progress, but the visible stage does not behave like a
document moving vertically. The visual experience slides laterally, pushes through
thresholds, tracks along evidence, eases back to reveal consequence, and settles before
functional interaction.

The package covers:

1. Home
2. Employers
3. Candidates
4. Job Board
5. Job Detail and Loxo handoff
6. Process and Services
7. About Sarah
8. Contact and Book a Call
9. Privacy, Accessibility, 404, and no-role states
10. Shared footer and unresolved destination states
11. Desktop and native portrait/mobile concept framing

It does not authorize code changes, final media, video generation, 3D, GSAP, Scroll
World production, forms, backend work, analytics, deployment, staging, commits, or
pushes.

## 2. Decision boundary

### Locked or approved framing

- React/Vite remains the only active site base.
- The exact SVG mark is protected. It may be placed, never redrawn or restyled.
- One search capsule becomes the persistent navigation.
- The approved intro resolves the brand, confirms `Match found.`, docks, then reveals
  the Working World.
- Home uses the story thesis `The right person changes the whole system.`
- Home progresses through arrival, two routes, process, markets, Sarah, placement, the
  SS mark being built, and two next actions.
- The final mark is an architectural object with concealed reflected light. No visible
  strip light, neon, spin, explosion, or free-floating logo effect.
- First-release routes are Home, Employers, Candidates, Jobs, Job Detail/Loxo, About
  Sarah, Book a Call, Contact, and utility/legal states.
- Employers includes five search services and the complete six-step process.
- RPO means embedded recruitment support that extends an internal HR or talent team.
- Jobs remains current and authoritative through Loxo. The site does not invent or
  cache stale job content.
- Sarah uses approved real photography or footage only.
- Green is a slight operational signal, not the brand field.
- Motion reads as spatial travel rather than visible vertical section movement.

### Locked art direction with implementation-level review remaining

- Spatial composition and route-specific motion signatures are the approved build
  direction.
- The order of route beats and required functional surfaces is locked.
- Exact storyboard copy remains working copy until reviewed in the live build.
- Exact photography, video, camera timing, easing, and final media remain subject
  to implementation review.
- The exact size and placement of the SS mark is refined during the motion proof;
  the SVG itself remains protected.
- Portrait/mobile compositions must be produced deliberately rather than cropped.
- Reduced-motion poster selections remain a production choice.

### Explicitly rejected

- `Tell Sarah what the business needs next.`
- `Let me support you`, `Let us support you`, and similar service-language filler.
- Plain beige-and-green pages.
- Green buttons, rooms, section backgrounds, broad glow, and repeating green accents.
- Vertical stacked-section motion.
- Generic recruitment cards as the main story.
- Abstract HR circles, nodes, blobs, gears, chains, puzzle pieces, or scanning people.
- Stock smiles, staged handshakes, hard-hat montage, or synthetic founder imagery.
- Apple imitation, neon technology theatre, blue holograms, or product worship.

## 3. Master art direction

### Creative axes

- Tone: precise, confident, human.
- Aesthetic: editorial restraint with cinematic working-world scale.
- Audience relationship: trusted companion with expert authority.
- Sensory ambition: resonant.

### Visual thesis

Industrial precision supplies the grammar: tolerance, sequence, inspection, material
truth, cause, effect, and accountable handoff. It does not limit the business to
manufacturing or trades. Construction, engineering, logistics, leadership, finance,
accounting, and professional operations receive credible environments of their own.

### Palette and materials

The current board imagery is darker and greener than the final target. Production
must shift the default experience toward luminous warm mineral, bone, glass,
daylight grey, soft taupe, and brushed metal. Graphite/deep-field scenes are
selective contrast and threshold moments, not the dominant atmosphere.

| Role | Value | Use |
|---|---|---|
| Deep field | `#151918` | Thresholds, cinematic depth, finales |
| Warm graphite | `#292F2F` | Structure, navigation contrast |
| Mineral grey | `#777974` | Machinery, stone, technical surfaces |
| Smoked taupe | `#8A8175` | Editorial and human rooms |
| Warm bone | `#ECE7DE` | Daylight relief and reading surfaces |
| Brushed metal | `#A68F62` | Sparse precision detail |
| Light | `#F2EEE7` | Type and concealed illumination |
| Signal green | `#3D7A65` | One live point, focus edge, or reflected line |

Green must not read as the site's overall colour approach. Outside the protected
logo, use at most one small live-state signal in a normal composition. No green
backgrounds, large green buttons, green rooms, broad glow, or green atmospheric
lighting. The protected logo may appear at resolved endings, but its scale stays
controlled and its light remains neutral/warm.

### Persistent interface

- Navigation remains the one glass capsule inherited from the intro.
- It does not scale, jump, or become a second navbar.
- The route rail is a 1px line with one small green live point.
- One copy block occupies a quiet left, right, or lower-left plate.
- Camera travel owns the centre.
- Job facts, booking, contact, legal, and accessibility content outrank cinematic
  composition.

## 4. Motion language

| Code | Move | Narrative use |
|---|---|---|
| T1 | Threshold push | Enter a route, process stage, selected job, or final action |
| T2 | Lateral room slide | Compare paths, services, sectors, or perspectives |
| T3 | Inspection track | Follow evidence, process, shortlist, or operational flow |
| T4 | Evidence push-in | Make one role fact, work detail, or decision specific |
| T5 | Context pull-out | Reveal the wider consequence of a vacancy or choice |
| T6 | Controlled half-orbit | Examine one subject; maximum once per route |
| T7 | Restrained crane | Reveal scale inside a shot; never route transport |
| T8 | Foreground occlusion handoff | Hide a seam while preserving velocity and light |
| T9 | Protected mark aperture | Resolved ending or selected route threshold |

Every cinematic leg starts from the previous final composition, continues its velocity
and light, then spends the final 0.8–1 second settling into the next handoff vector.
Expressive motion stays inside a leg. No seam reverses direction.

## 5. Master route architecture

```text
Approved intro
  → Home master journey
      ↘ Employers → Start a Search / Book / Email
      ↘ Candidates → Jobs → Job Detail → Loxo
      ↘ About Sarah → Book / LinkedIn
      ↘ Contact → Book / Email / Jobs / LinkedIn
      ↘ Privacy / Accessibility / 404 / No role
```

Home is the largest connected cinematic experience. Employers and Candidates use
shorter route-specific journeys. Jobs, booking, contact, legal, and recovery states
release to functional surfaces.

## 6. Home storyboard

### H0 — Existing intro

- Composition: opaque warm field and the approved narrowing search reel.
- Motion: time-based query resolve; capsule docks once.
- Copy: existing approved search phrases, brand resolve, `Match found.`
- Exit: capsule becomes the persistent nav; the first working-world frame appears.
- Status: locked implementation.
- Board treatment: the approved `Match found.` frame is visually integrated as Frame
  `00` in `HOME_STORYBOARD_V2.png`; Home therefore reads as one nine-frame journey.

### H1 — Working World arrival

- Composition: one real professional stands at a threshold between a physical operating
  room and an editorial/professional operations room.
- Camera: hold, then T1 threshold push past the subject.
- Headline proposal: `The right person changes the whole system.`
- Support proposal: `Human value enters before machinery, markets, or process.`
- Actions: `Find Work`, `Find Talent`.
- Exit: a foreground frame crosses the lens and preserves forward motion.

### H2 — Two routes

- Composition: employer need occupies one room; candidate capability occupies the
  adjacent room. One appears at a time.
- Camera: T2 lateral room slide.
- Headline proposal: `One system. Two high-stakes decisions.`
- Exit: both routes align to the same evidence rail.

### H3 — Process

- Composition: four evidence stations live on one physical line.
- Camera: T3 low inspection track with foreground parallax.
- Copy: `Understand. Search. Shortlist. Place.`
- Exit: the placement handoff becomes the next foreground threshold.

### H4 — Markets

- Composition: adjoining credible rooms carry manufacturing/trades, construction,
  engineering, logistics, leadership, finance/accounting, and professional operations.
- Camera: connected T1 pushes with one restrained T7 scale reveal.
- Headline proposal: `Built for work across industries.`
- Constraint: no sector tile grid or montage of icons.

### H5 — Direct involvement

- Composition: a real recruiting conversation in a quieter material-rich room.
- Camera: slow documentary lateral move; no synthetic Sarah.
- Headline proposal: `Accountability stays close to the search.`
- Production source: approved real Sarah media or a non-founder recruiting detail.

### H6 — Placement

- Composition: one capable professional enters a stalled operating system; rhythm
  returns around the person.
- Camera: T4 evidence push, then forward settle.
- Headline proposal: `The right person restores motion.`
- Constraint: no triumphant montage or unsupported metric.

### H7 — Mark built

- Composition: the operating process reveals that it has fabricated/protected the exact
  SS insignia as an architectural object.
- Camera: one T6 half-orbit, then level.
- Copy proposal: `The outcome becomes the mark.`
- Constraint: protected SVG only. No altered `S`, invented insignia, or logo spin.

### H8 — Next move

- Composition: concealed backlight behind the mark opens two human-scale route
  thresholds.
- Camera: controlled pull-out inside the shot, settle, hold.
- Actions: `Find Work`, `Find Talent`.
- Constraint: no visible LED strip and no dominant green atmosphere.

## 7. Employers storyboard

### Route promise

The employer continues building the business while the search protects time, makes the
role specific, reduces uncertainty, and proves who should enter the operation.

Working hero copy:

- Headline: `Build the business.`
- Support: `We’ll find the people it depends on.`
- Long support where needed:
  `Direct, recruiter-led search for the technical, operational, leadership, finance,
  and professional roles behind your business.`
- Primary action: `Start a Search`

### E1 — Operating context

- Real mixed operating environment, not a green hero panel.
- Camera: slow lateral establish.
- One critical position becomes visibly unoccupied.

### E2 — Consequence

- The empty position affects capacity, schedule, quality, or decision flow.
- Camera: T5 context pull-out.
- Copy: `A vacancy rarely stays contained.`

### E3 — Define the role

- Work, environment, must-haves, compensation, timing, and fit become specific on real
  annotated surfaces.
- Camera: T4 evidence push-in.
- Copy: `Start with the work.`

### E4 — Select the search model

Adjacent working bays represent:

1. Permanent Recruitment
2. Temporary and Contract Staffing
3. Retained Search
4. RPO — Recruitment Process Outsourcing
5. Supervisor and Leadership Search

Camera: T2 lateral room slide. One bay is active at a time. RPO language:
`Embedded recruitment support that extends an internal HR or talent team.`

### E5 — Search and evidence

- Targeted market work resolves into three or four evidence-led profiles.
- Camera: T3 inspection track.
- Copy: `Direct search. Qualified evidence.`
- Constraint: no resume wall, profile carousel, or human ranking imagery.

### E6 — Complete process

One continuous evidence line carries:

1. Deep Dive
2. Active Search
3. Qualified Shortlist
4. Interview Support
5. Offer and Onboarding
6. Retention Follow-Up at 2, 4, and 8 weeks

Camera: T3 track with short lingers at shortlist and follow-up.

### E7 — Restored capacity

- The selected person enters; operating rhythm returns.
- Camera: forward push then wider stable hold.
- Copy: `The right person returns capacity.`

### E8 — Intake

- Quiet architectural destination.
- Camera: completely settled.
- Closing proposal: `Start with the role that changes the outcome.`
- Real actions: `Start a Search`, `Book a Call`, `Email Sarah`.
- No `Tell Sarah...` language.

## 8. Candidates storyboard

### C1 — Person first

- A real professional appears in truthful work before any job inventory.
- Camera: settled human-scale push-in.
- Headline proposal: `Your capability comes first.`

### C2 — Priorities and pathways

- Experience, environment, location, compensation, and next move open adjacent paths.
- Camera: T2 lateral slide.
- Copy proposal: `Work that respects what you bring.`

### C3 — Credible fit

- Irrelevant rooms recede. One or two relevant opportunities align.
- Camera: T5 context pull-out inside the shot, then T4 selective push.
- Copy: `Relevant paths. Clear reasons.`
- Constraint: never depict scanning, grading, or cataloguing a person.

### C4 — Human guide

- Direct recruiter contact appears as conversation and useful context.
- Camera: quiet documentary shift.
- Production source: approved real Sarah media only.
- Board treatment: an explicit approved-source aperture appears before Jobs. No
  synthetic founder is used.

### C5 — Jobs threshold

- The current Job Board appears intact.
- Camera: short T1 push, then still.
- Actions: `View Open Roles`, `Contact Sarah`.
- Board treatment: this is visually separate from the functional live-results frame.

## 9. Job Board and Job Detail

### Job Board

- Source: live, factual Loxo-fed data.
- Motion: nearly static; only search, filter, focus, selection, empty, and restore states.
- Result facts: title, location, type, compensation only when sourced, and `View Role`.
- Premium signal: proportion, typography, state clarity, and one thin route line.
- No background video and no invented listing content.

### Empty or no-result state

- Copy proposal: `No current match in this view.`
- Actions: `View All Roles`, `Contact Sarah`.
- A zero-result state is not a dead end.

### Job Detail

- Verified facts expand from the selected result.
- Camera: short T4 evidence push-in.
- Copy remains factual and avoids duplicating stale descriptions.
- Primary action: `Continue to Loxo`.
- Disclosure: external authoritative destination opens in a new tab when that is the
  approved behaviour.

### Return

- Filters, result state, and scroll position restore.
- No entrance animation replays.

## 10. Process and Services

The full process is one moving inspection line, not six equal website cards.

- Intake: role, operation, person, and constraint meet on one surface.
- Active search: targeted channels extend through credible market rooms.
- Shortlist: evidence aligns with explicit rationale.
- Interview: structured feedback shares one decision plane.
- Offer/onboarding: negotiation and start align.
- Follow-up: 2, 4, and 8-week checkpoints appear as restrained markers.

Services are adjacent working bays connected to this same line. The active service
explains when and why it is used; it does not become a card collection.

## 11. About Sarah

### A1 — Working relationship

- Real Sarah in a professional exchange or approved still.
- Camera: slow documentary lateral move.
- Headline proposal: `Direct involvement. Clear accountability.`
- No synthetic founder likeness.

### A2 — Experience

- A restrained evidence track may show a maximum of three verified milestones.
- No inflated achievements or invented metrics.

### A3 — Range

- The environment widens from industrial credibility to construction, logistics,
  leadership, finance/accounting, and professional support.
- Camera: restrained T7 reveal plus lateral shift.

### A4 — Partnership

- Top Tier Talent Group may broaden capacity without erasing direct accountability.
- Working copy territory: `Broader capacity. Accountability remains.`
- Exact partnership wording requires factual review before publication.

### A5 — Conversation

- Camera settles before action.
- Actions: `Book a Call`, `LinkedIn`.
- Real LinkedIn destination remains an implementation gate.

## 12. Contact and Book a Call

### Contact route choice

Four direct paths:

1. Hire
2. Work
3. Another question
4. Professional connection

Camera: one short lateral choice rail. No long cinematic sequence.
The fourth path routes to LinkedIn only after the real profile URL is confirmed.

### Booking

- Calendly becomes the functional centre.
- Camera settles completely before interaction.
- Show approved call purpose, duration, and preparation details only.
- Direct approved booking link remains visible if an embed fails.

### Email

- Email remains a real alternative.
- No fake address or dead form.

### Confirmation

- One small signal connection completes.
- The protected mark may reflect the resolved state.
- No celebratory animation.

## 13. Footer

Footer proposal:

- Employers
- Candidates
- Jobs
- About Sarah
- Book a Call
- Contact Sarah
- LinkedIn
- Privacy
- Accessibility
- Ontario-first, Canada-wide
- Copyright and approved legal business name

The footer uses a deep graphite reading surface, one restrained horizon line, and a
small protected mark. It does not restart the cinematic journey. Real URL, LinkedIn,
legal name, copyright, and policy destinations must be confirmed before build.

`FOOTER_STORYBOARD_V2.png` visually distinguishes:

- routes already present in the approved map;
- Jobs as a live Loxo source;
- Calendly, email, LinkedIn, legal, policy, and public-market destinations still to
  confirm;
- the unresolved legal business name and copyright year.

## 14. Utility and legal states

### Privacy and Accessibility

- Normal document flow.
- High-contrast light/mineral reading room.
- Persistent navigation.
- No scrubbed video or hidden copy.

### 404

- One route line stops before a threshold.
- Copy proposal: `No dead end.`
- Actions: `View Jobs`, `Go Home`, `Contact`.
- No joke or cinematic delay.

### No role found

- State remains calm and factual.
- Preserve the search and explain recovery actions.

## 15. Desktop-to-mobile recomposition

The mobile board uses five concept stills generated natively as tall portrait
compositions. It does not crop the desktop plates and it does not claim that production
motion, identity continuity, frame seams, or performance have been proven.

- One foreground threshold.
- One human/action plane.
- One destination.
- Copy occupies the upper or lower quiet third.
- Cinematic lateral shifts reduce to 8–16% of viewport width.
- Push depth reduces to approximately `1.00 → 1.08`.
- Jobs, Contact, Book, Privacy, Accessibility, and 404 release to functional vertical
  flow.
- Browser chrome, safe areas, focus, and keyboard order remain stable.
- Production 9:16 media still requires a separate approved camera chain, continuity
  review, seam QA, performance budget, and render approval.

## 16. Reduced-motion equivalent

- Each cinematic beat may use its corresponding storyboard still after that still is
  approved.
- Scroll scrub becomes direct state change or short opacity transition.
- The user is never trapped inside an inert pinned stage.
- Content remains in normal document order.
- Jobs, booking, contact, legal content, and focus behaviour remain fully functional.
- Navigation seeks to stable headings.

## 17. Board inventory

| Board | Purpose |
|---|---|
| `MASTER_SYSTEM_OVERVIEW_V2.png` | Whole route system, transition grammar, palette, constitution |
| `HOME_STORYBOARD_V2.png` | Nine-frame Home journey including locked intro Frame 00 |
| `EMPLOYERS_STORYBOARD_V2.png` | Eight-frame Employers replacement direction |
| `CANDIDATES_JOBS_STORYBOARD_V2.png` | Eight frames including Human Guide, Jobs threshold, board, detail, Loxo handoff |
| `ABOUT_PROCESS_STORYBOARD_V2.png` | Process, Services, About Sarah, partnership |
| `CONTACT_UTILITY_STORYBOARD_V2.png` | Contact, Book, confirmation, legal, 404 |
| `FOOTER_STORYBOARD_V2.png` | Graphite footer, protected mark, route structure, unresolved destinations |
| `MOBILE_RECOMPOSITION_STRIP_V2.png` | Five native-portrait concept stills; no production-motion claim |

Generated imagery is concept-only. Exact typography was added locally. The original
protected SVG was overlaid locally; generated logo-like shapes were not accepted as the
brand mark. Sarah frames use an explicit approved-source placeholder.
No founder-experience duration is claimed in this V2 package; any timeline statement
requires an approved source.

## 18. Approval gates before implementation

1. Approve or reject this art direction.
2. Approve exact route copy.
3. Approve real Sarah photography or footage.
4. Confirm publicly approved sectors and partnership wording.
5. Confirm Jobs/Loxo route behaviour and live source.
6. Confirm Calendly, email, LinkedIn, footer, legal name, privacy, and accessibility
   destinations.
7. Decide whether Contact has a real form and, if so, approve endpoint, fields, consent,
   notification owner, and retention.
8. Approve desktop media route, native portrait route, reduced-motion posters, and
   performance budget.
9. Approve production toolchain and render budget.
10. Only then plan implementation.
