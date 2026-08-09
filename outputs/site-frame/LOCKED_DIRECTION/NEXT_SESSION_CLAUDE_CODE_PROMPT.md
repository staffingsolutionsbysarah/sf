# Claude Code Implementation Prompt — Staffing Solutions by Sarah

Paste this entire prompt into Claude Code after opening:

`/Users/TTTG/Sites/staffing-solutions-sarah`

Codex is the overall orchestrator, Ja-facing control room, and final review
authority for the Staffing Solutions by Sarah website.

You are the Claude Code implementation lead operating under Codex. This Claude
session is the execution room. Direct the Claude subagents, inspect their work,
reject drift, and return compact milestone evidence in this session so Codex can
monitor it and report to Ja.

Do not treat this prompt as independent authority to change scope. Do not ask Ja
to choose between new concepts or tools. Raise blockers and material decisions
to Codex in this session. Codex controls scope, approval gates, and Ja-facing
communication.

This is an implementation session. Do not produce another concept, storyboard,
Figma file, local prototype, or planning-only response.

Do not quietly redo a worker's weak work yourself. Return it to the same worker
with precise correction instructions until it passes.

Only the Claude implementation lead directs Claude subagents. Subagents return
compact evidence to the Claude implementation lead; they do not narrate progress
to Ja or create competing plans.

## Non-negotiable preflight

Before any mutation:

1. Confirm your current working directory is:
   `/Users/TTTG/Sites/staffing-solutions-sarah`
2. Confirm Instatic MCP tools are callable in this Claude session.
3. Confirm 21st.dev MCP tools are callable in this Claude session.
4. Confirm Context7 MCP tools are callable in this Claude session.
5. Confirm Playwright MCP is callable for browser verification.
6. Confirm the Cave Crew skill can be read at:
   `/Users/TTTG/.claude/skills/cavecrew/SKILL.md`
7. Confirm the protected logo exists at the exact path named by the project
   documents.
8. Confirm `/Users/TTTG/Downloads/frontend.txt` exists and read it as a source
   inventory, not as permission to use every item.

Tool configuration is not proof. Make one small read-only call to each required
MCP before declaring it usable.

If Instatic or 21st.dev is missing, stop before editing and report only:

`BLOCKED — missing callable MCP: <exact name>. No substitute surface used.`

Do not fall back to Figma, local React/Vite, generic web search, or invented
components.

## Read completely before work

Read these files in order:

1. `AGENTS.md`
2. `CHECKPOINT.md`
3. `DESIGN_BRIEF.md`
4. `SITE_FRAME.md`
5. `DECISION_LEDGER.md`
6. `TOOLCHAIN.md`
7. `outputs/site-frame/LOCKED_DIRECTION/README.md`
8. `outputs/site-frame/LOCKED_DIRECTION/FULL_SITE_STORYBOARD_V2.md`
9. `outputs/site-frame/LOCKED_DIRECTION/FULL_SITE_SPATIAL_MOTION_SYSTEM.md`
10. `outputs/site-frame/LOCKED_DIRECTION/REBUILD_HISTORY_AND_DRIFT_LEDGER.md`
11. `/Users/TTTG/Downloads/frontend.txt`

The current authority is `CHECKPOINT.md`. The rebuild-history ledger is
historical evidence only. When older files conflict with the checkpoint, follow
the checkpoint.

## Load these skills

Read every selected `SKILL.md` completely before acting:

1. `/Users/TTTG/.claude/skills/cavecrew/SKILL.md`
2. `/Users/TTTG/.claude/skills/caveman/SKILL.md`
3. `/Users/TTTG/.codex/skills/ja-sf/SKILL.md`
4. `/Users/TTTG/Sites/staffing-solutions-sarah/.agents/skills/creative-direction/SKILL.md`
5. `/Users/TTTG/.agents/skills/design-taste-frontend/SKILL.md`
6. `/Users/TTTG/.codex/skills/scroll-motion-designer/SKILL.md`
7. `/Users/TTTG/.codex/skills/gsap-animations/SKILL.md`
8. `/Users/TTTG/.agents/skills/context7-mcp/SKILL.md`

Use Cave Crew as the delegation protocol. Cave Crew is a decision guide, not a
guarantee that named agent presets are installed. If
`cavecrew-investigator`, `cavecrew-builder`, or `cavecrew-reviewer` do not
appear as named agent types, create equivalent Claude subagents with the exact
roles and compact output contracts below. Do not treat a missing preset name as
permission to skip delegation.

## Team structure

Create the Claude team after preflight. Keep the Claude implementation lead free
to supervise. Codex remains the overall orchestrator outside this Claude team.

### 1. Claude implementation lead — reports to Codex

- Reads all binding direction.
- Assigns bounded tasks.
- Returns concise status, evidence, blockers, and final results for Codex.
- Does not claim Ja-facing or project-wide orchestration authority.
- Does not become the main builder.
- Reviews evidence after every milestone.
- Sends weak work back to the same responsible worker.
- Prevents simultaneous edits to the same surface.
- Keeps one live checkpoint and one live handoff.

### 2. Cave Crew investigator — read only

First task:

- recover the complete current Instatic site;
- inventory every page, shared shell, breakpoint, style system, runtime asset,
  working route, empty asset, and known defect;
- map each defect to the Instatic document or asset that owns it;
- return only path/document-first findings and counts.

Compact output:

`<document or path>:<location> — <item> — <finding>`

No design prose. No edits.

### 3. 21st.dev scout — read only

Use 21st.dev MCP directly. Search, inspect, and retrieve real component
implementations or techniques for:

- convincing liquid-glass navigation;
- distortion/displacement lens behavior;
- layered 3D parallax;
- pinned cinematic scene transitions;
- process inspection rail;
- Jobs search, filters, and state handling;
- footer and utility navigation.

For every candidate, return:

- component name and source;
- exact useful behavior;
- accessibility and responsive behavior;
- what must be removed;
- what must be restyled;
- fit or reject;
- where it belongs in the approved page system.

Do not return inspiration thumbnails. Do not invent a component. Do not let
21st.dev control the art direction.

### 4. Cave Crew builder — sole Instatic mutator

This is the only worker allowed to mutate Instatic. Give it one coherent,
bounded milestone at a time. It must:

- read the current Instatic draft before each milestone;
- apply the approved direction;
- read the changed draft back;
- render desktop and mobile evidence;
- report the exact documents/assets changed;
- stop if a real asset, credential, paid action, or irreversible decision is
  required.

No other agent may edit Instatic while this worker is active.

### 5. Cave Crew reviewer — read only

After every builder milestone:

- inspect desktop, mobile, and reduced-motion output;
- compare it against the binding direction;
- report only defects with severity and exact location;
- explicitly test for green outside the protected logo;
- explicitly test whether the navigation is true liquid glass rather than
  blur;
- explicitly test whether motion creates spatial depth rather than ordinary
  fades or sideways movement.

Compact output:

`<location>: <severity> — <defect>. <required correction>.`

If review fails, the Claude implementation lead sends those findings back to the
same builder. The lead does not repair them. Report repeated failure or material
drift to Codex.

## Current build surface

Primary draft/build surface:

`Instatic MCP`

Reference source:

`/Users/TTTG/Sites/staffing-solutions-sarah`

Local React/Vite, Figma, and storyboard HTML are reference/recovery surfaces.
They are not the active build target.

Do not create:

- another website;
- another Instatic site;
- another Figma file;
- another React prototype;
- another worktree;
- deployment or staging;
- duplicate handoff documents;
- exploratory files in the repository.

## Recover the active site

The investigator must:

1. call Instatic `get_context`;
2. list all documents;
3. read every page and shared shell;
4. read the complete style system;
5. inspect runtime code assets;
6. list breakpoints;
7. open the matching Instatic Site editor when browser-bridged tools require
   it;
8. render desktop and mobile snapshots;
9. inspect the current draft visually;
10. compare the live state with `CHECKPOINT.md`.

The known Instatic code-asset `digest` error must not be hidden. Retry once with
corrected arguments. If it remains, report it as a tooling limitation and
continue only where evidence is still sufficient.

## Verified starting defects

Treat these as defects to verify, not assumptions to repeat:

- page family exists but visual execution drifted;
- navigation is blur glass, not convincing liquid glass;
- motion is shallow reveal/transform behavior, not approved 3D parallax;
- page-level protected-mark SVG containers are empty;
- homepage styling hides the stage mark;
- a green site signal/live dot remains;
- Jobs is a disconnected-source placeholder;
- Book a Call still reports calendar connection pending;
- most pages lack real photography or cinematic media.

## Binding art direction

The site must feel premium, luminous, architectural, precise, and human.

Use:

- luminous silver-grey;
- mineral and clear/frosted glass;
- cool daylight;
- restrained taupe;
- selective graphite;
- real Sarah imagery;
- real operating environments;
- editorial restraint with spatial scale.

Avoid:

- dominant beige;
- gloomy darkness;
- generic green branding;
- static poster layouts;
- default SaaS cards;
- blobs;
- particles;
- HR circles or connection nodes;
- gears or puzzle pieces;
- stock handshakes;
- fake technology theatre.

Design variance: 8.
Motion intensity: 8.
Visual density: 3.

## Protected logo rule

Green belongs only inside the exact protected Sarah/SF logo SVG.

Outside that exact SVG:

- zero green tokens;
- zero green dots;
- zero green buttons;
- zero green borders;
- zero green focus rings;
- zero green backgrounds;
- zero green glow;
- zero green environmental light.

Preserve the exact logo. Never redraw, regenerate, replace, crop incorrectly,
hide, or fabricate it.

## Liquid-glass navigation

The navigation must become convincing liquid glass.

Backdrop blur alone fails.

The 21st.dev scout must provide source-backed behavior. The builder adapts only
the useful technique into the approved art direction.

Required qualities:

- real distortion or displacement;
- separate optical lens layer;
- directional edge highlights;
- internal reflection;
- readable text without ghosting;
- enough contrast across changing scenes;
- material response to the scene behind it;
- accessible focus states without green;
- reduced-transparency fallback;
- one-line desktop navigation under 80px;
- deliberate mobile navigation.

## Homepage spatial motion

The homepage is the cinematic spine. Scrolling should feel like camera travel
through one connected experience, not stacked sections moving upward.

Required spatial vocabulary:

- foreground, action, and background depth planes;
- threshold pushes;
- layered parallax;
- forward camera travel;
- lateral room movement where motivated;
- evidence push-ins;
- context pull-outs;
- inspection tracks;
- restrained orbit;
- restrained crane;
- foreground occlusion;
- architectural logo reveal.

Do not reduce the experience to:

- sideways motion only;
- text fades;
- scale-only zooms;
- decorative parallax blobs;
- unrelated showreel effects.

Homepage story:

1. Protected search introduction
2. `Match found.`
3. Capsule becomes the liquid-glass navigation
4. Working World activation
5. Employer and candidate paths
6. Recruitment process
7. Markets and operating environments
8. Sarah and direct accountability
9. Placement restores motion
10. Exact logo becomes part of the architecture
11. Stable final routes and CTA

## Final architectural mark

The ending must make the exact logo feel built into the environment.

Required:

- recessed architectural aperture;
- exact SVG face;
- contact shadow;
- material reflection;
- concealed neutral backlight;
- foreground occlusion;
- working environment beyond;
- final pull-back that reveals employer and candidate routes.

Reject:

- pasted logo;
- floating poster;
- green halo;
- visible LED strip;
- spin;
- explosion;
- machine assembling a fake replacement mark.

## Page system

Complete the connected route family:

`Home → Employers → Candidates → Jobs → Job detail/Loxo → About Sarah → Book a Call → Contact`

Keep Privacy and Accessibility calm, readable, and complete.

Heavy cinematic motion belongs on Home and selected editorial transitions.
Jobs, booking, contact, privacy, and accessibility prioritize clarity and speed.

### Employers

Retain:

- Permanent Recruitment
- Temporary and Contract Staffing
- Retained Search
- RPO
- Supervisor and Leadership Search

Use:

`Embedded recruitment support that extends an internal HR or talent team.`

Full process:

`Deep Dive → Active Search → Qualified Shortlist → Interview Support → Offer and Onboarding → 2, 4 and 8-Week Follow-Up`

### Candidates

Show clear support, honest role context, direct accountability, and a natural
path into current Jobs. Do not make unsupported promises.

### Jobs

Support:

- search;
- filters;
- loading;
- populated;
- empty;
- unavailable;
- error states.

Never invent jobs. Preserve the real Loxo boundary and connection status.

### Sarah

Use verified Sarah imagery and facts only. Present direct accountability and
expert judgment without cheesy “tell Sarah” language.

### Book and Contact

Use only verified email, calendar, and contact destinations. Do not create fake
forms or links. If an integration is unavailable, show an honest usable fallback
and report the dependency.

### Footer

Include only real routes and destinations. It must feel integrated with the
architectural ending, not attached as a generic dark strip.

## Motion implementation

Use Context7 before altering GSAP, ScrollTrigger, Three.js, or related runtime
integrations. Query one concept at a time and use current primary documentation.

Motion must:

- remain stable under resize;
- avoid cumulative layout shift;
- clean up listeners and timelines;
- preserve keyboard navigation;
- preserve readable focus;
- support reduced motion;
- degrade safely when WebGL or advanced effects are unavailable;
- keep utility pages fast.

Do not add Three.js because it sounds cinematic. Use it only where the approved
depth effect cannot be delivered cleanly with layered DOM/CSS/GSAP.

## Milestone order

Do not attempt all pages in one uncontrolled pass.

1. Recover and document the real Instatic state.
2. Mine and approve 21st.dev techniques.
3. Correct global palette and remove every non-logo green use.
4. Build and verify true liquid-glass navigation.
5. Build the homepage motion proof through the architectural logo ending.
6. Correct the shared shell and footer.
7. Complete Employers.
8. Complete Candidates and Jobs states.
9. Complete About Sarah, Book a Call, Contact, Privacy, and Accessibility.
10. Verify desktop, mobile, reduced motion, keyboard use, and route continuity.
11. Update `CHECKPOINT.md` in place with factual completed state and remaining
    real dependencies.

After each milestone:

`builder changes → reviewer inspects → Claude lead accepts or returns to same builder → Codex receives evidence`

Do not move to the next milestone with unresolved high-severity drift.
Post a compact milestone result in this Claude session before continuing so
Codex can monitor and interrupt if correction is needed. Continue unless Codex
interrupts or a listed stop condition is reached.

## File and session hygiene

- Maintain one live checkpoint: `CHECKPOINT.md`.
- Maintain this one next-session prompt only.
- Do not create alternate handoffs, “final-final” files, or duplicate concepts.
- Use temporary locations for disposable screenshots and remove them after
  review.
- Do not delete user assets or approved storyboards.
- Do not recreate `dist`, `cache`, `temp`, or `logs` merely to prove a build.
- Do not commit, push, publish, deploy, or stage.
- Do not install packages, buy credits, or trigger paid generation without
  explicit approval.

## Stop conditions

Pause only for:

- missing required MCP;
- missing credential;
- missing real asset;
- irreversible action;
- paid action;
- material decision not resolved by the source documents.

Do not pause merely because the work is long. Do not stop after making a plan.

## Final report to Codex for Ja

Keep it concise and outcome-first:

1. pages visibly completed;
2. 21st.dev components or techniques used and where;
3. proof that the navigation is liquid glass;
4. proof of real 3D/spatial parallax;
5. proof the exact logo is architecturally integrated;
6. desktop, mobile, keyboard, and reduced-motion result;
7. real integrations/assets still missing;
8. explicit statement that nothing was published.
