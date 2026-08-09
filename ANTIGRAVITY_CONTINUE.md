# Antigravity Continuation — Staffing Solutions by Sarah

Source Codex task:

`codex://threads/019f9d9a-b390-7183-ae18-f1908d77d319`

## Start Here

Open this folder in Antigravity IDE:

`/Users/TTTG/Sites/staffing-solutions-sarah`

Read in this order before doing any work:

1. `AGENTS.md`
2. `CHECKPOINT.md`
3. `DESIGN_BRIEF.md`
4. `README.md`
5. `SITE_FRAME.md`
6. `outputs/site-frame/LOCKED_DIRECTION/README.md`
7. `outputs/site-frame/LOCKED_DIRECTION/FULL_SITE_STORYBOARD_V2.md`
8. `outputs/site-frame/LOCKED_DIRECTION/FULL_SITE_SPATIAL_MOTION_SYSTEM.md`
9. `outputs/site-frame/LOCKED_DIRECTION/REBUILD_HISTORY_AND_DRIFT_LEDGER.md`

When older files conflict, follow `CHECKPOINT.md` and `DESIGN_BRIEF.md`.

## Current State From Codex

The exact pickup point is the private Instatic draft on M1, plus the local
React/Vite reference build.

Private Instatic preview:

`http://m1.local:3180/`

Editable Instatic admin:

`http://m1.local:3001/admin/site?page=index`

Remote SSH:

```bash
ssh -i ~/.ssh/id_ed25519_m1 ja-ai@100.121.104.40
```

Remote Instatic paths verified from this Mac:

- `/Users/ja-ai/instatic/.tmp/private-qa/index.html`
- `/Users/ja-ai/instatic/.tmp/dev.db`
- `/Users/ja-ai/instatic/scripts/apply-instatic-creative-reset.ts`
- `/Users/ja-ai/instatic/scripts/build-instatic-private-qa.ts`

The private preview is live and returns HTTP 200. The admin URL is live and
returns HTTP 200, but currently presents the Instatic login screen. Sign-in may
be required before direct admin edits.

The local React/Vite reference build is also running:

`http://127.0.0.1:5174/`

The dev server is currently running from:

`/Users/TTTG/Sites/staffing-solutions-sarah`

Recent local work includes:

- private Instatic draft work completed on M1 and not published;
- white / ink / vermilion reset, then latest correction that colour does not
  have to be near-monochrome;
- allowed controlled industrial colour: blue-steel, cobalt shadow,
  oxidized red-orange, cold silver, and small sage depth;
- still no beige and no green UI;
- no green outside the exact protected logo SVG;
- industry-first spatial direction for manufacturing, skilled trades, construction, engineering, operations, supply chain, leadership, accounting/finance, and professional support;
- CNC / spindle / robotic-weld hero visual in the private preview;
- GSAP and ScrollTrigger bundled into the Instatic draft;
- hero parallax and pinned horizontal industry rail;
- all 12 routes runtime-built with zero reported errors in the prior handoff;
- private/public publish was not authorized.

## Current Authority

Primary active direction:

- `CHECKPOINT.md`
- `DESIGN_BRIEF.md`
- `AGENTS.md`

Important correction:

Some older storyboard and prompt files still mention beige, green UI, or a
small green signal. Treat that as stale.

The latest user correction after the private Instatic draft was:

`No beige. No green UI. Not no colour.`

Use controlled industrial colour only when it creates environment and motion,
not template blocks.

The binding base remains:

- true white: `#FFFFFF`
- ink: `#111414`
- charcoal: `#202424`
- quiet line: `#D9DEDE`
- vermilion signal: `#F04D2E`
- controlled industrial colour may include blue-steel, cobalt shadow,
  oxidized red-orange, cold silver, and small sage depth
- protected logo green only inside the exact SVG

## What To Do Next

Continue from the private M1 Instatic preview and the local React/Vite reference
after reading the authority files.

Priority sequence:

1. Verify `http://m1.local:3180/` and `http://m1.local:3001/admin/site?page=index`.
2. If admin editing is needed, confirm the Instatic login/session is active.
3. Verify the current local app at `http://127.0.0.1:5174/`.
4. Check desktop, tablet, mobile, reduced motion, and console.
5. Confirm no green appears outside the protected logo.
6. Confirm no beige page identity remains.
7. Improve the current result beyond the too-restrained palette with controlled
   industrial colour and stronger manufacturing/skilled-trades relevance.
8. Preserve and extend GSAP/parallax only where it supports the approved
   direction.

## Hard Boundaries

Do not:

- publish;
- deploy;
- commit;
- push;
- create a new site;
- overwrite the existing worktree;
- invent jobs, metrics, integrations, Sarah biography, contact endpoints, or form behavior;
- use green as a UI signal;
- replace the protected logo.

Ask Ja before any irreversible action or public-facing action.

## Useful Commands

```bash
cd /Users/TTTG/Sites/staffing-solutions-sarah
npm run dev -- --host 127.0.0.1 --port 5174
npm run build
```

The dev server was already running when this file was created.

## Verified During Setup

- `http://m1.local:3180/` returned HTTP 200.
- `http://m1.local:3001/admin/site?page=index` returned HTTP 200.
- SSH to `ja-ai@100.121.104.40` worked with `~/.ssh/id_ed25519_m1`.
- M1 was serving preview with `python -m http.server 3180 --directory .tmp/private-qa`.
- M1 Instatic admin Vite process was running on port 5173 behind the admin host.
- The private preview HTML contains the expected `sfi-*` industrial motion layer
  and CNC/spindle styling.
