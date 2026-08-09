import { Database } from 'bun:sqlite'
import { GlobalWindow } from 'happy-dom'
import { importHtml } from '../src/core/htmlImport/walkAndMap.ts'
import {
  indexStyleRulesByName,
  linkImportedClassNames,
} from '../src/admin/pages/site/store/slices/site/importLinking.ts'
import {
  resolveSiteDependencyLock,
} from '../server/publish/runtime/dependencyResolver.ts'
import {
  ensureRuntimeDependencyCache,
} from '../server/publish/runtime/dependencyCache.ts'
import '../src/modules/base/index.ts'

type Row = Record<string, any>
type MediaContract = {
  back: string
  action?: string
  front?: string
  backAlt?: string
  position?: string
}

const db = new Database('.tmp/dev.db')
const now = Date.now()

if (!globalThis.DOMParser) {
  ;(globalThis as any).DOMParser = new GlobalWindow({
    url: 'http://localhost/',
  }).DOMParser
}

const uploads = '/uploads/sf-assets/'
const asset = (name: string) => `${uploads}${name}`

const media = {
  home: {
    back: asset('home-working-world.webp'),
    action: asset('cross-sector-working-world.webp'),
    front: asset('process-evidence.webp'),
  },
  employer: {
    back: asset('employer-operating-capacity.webp'),
    action: asset('employer-evidence-review.webp'),
    front: asset('cross-sector-threshold.webp'),
  },
  candidate: {
    back: asset('cross-sector-working-world.webp'),
    action: asset('capability-inspection.webp'),
    front: asset('candidate-capability.webp'),
  },
  process: {
    back: asset('process-evidence.webp'),
    action: asset('capability-inspection.webp'),
    front: asset('home-working-world.webp'),
  },
  markets: {
    back: asset('cross-sector-working-world.webp'),
    action: asset('employer-operating-capacity.webp'),
    front: asset('cross-sector-threshold.webp'),
  },
  judgment: {
    back: asset('employer-evidence-review.webp'),
    action: asset('capability-inspection.webp'),
    front: asset('process-evidence.webp'),
  },
  sarah: {
    back: asset('sarah-fell.jpg'),
    backAlt: 'Sarah Fell',
  },
  logo: asset('logo.svg'),
} satisfies Record<string, MediaContract | string>

const escapeHtml = (value: string) => value
  .replaceAll('&', '&amp;')
  .replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;')
  .replaceAll('"', '&quot;')

const picture = (visual: MediaContract, priority = false) => {
  const loading = priority ? 'eager' : 'lazy'
  const fetchPriority = priority ? ' fetchpriority="high"' : ''
  const backAlt = visual.backAlt ? escapeHtml(visual.backAlt) : ''
  const meaningful = Boolean(visual.backAlt)
  return [
    `<img class="sfs-depth sfs-depth--back" src="${visual.back}" alt="${backAlt}" loading="${loading}" decoding="async"${fetchPriority}${meaningful ? '' : ' aria-hidden="true"'}>`,
    visual.action
      ? `<img class="sfs-depth sfs-depth--action" src="${visual.action}" alt="" loading="lazy" decoding="async" aria-hidden="true">`
      : '',
    visual.front
      ? `<img class="sfs-depth sfs-depth--front" src="${visual.front}" alt="" loading="lazy" decoding="async" aria-hidden="true">`
      : '',
  ].join('')
}

const actions = (items: Array<[string, string]>) => {
  if (!items.length) return ''
  return `<nav class="sfs-actions" aria-label="Next steps">${items
    .map(([href, label]) => `<a href="${href}">${label}</a>`)
    .join('')}</nav>`
}

const scene = ({
  label = '',
  title,
  body,
  visual,
  priority = false,
  extras = '',
  actionItems = [],
  variant = '',
  level = 2,
}: {
  label?: string
  title: string
  body: string
  visual?: MediaContract
  priority?: boolean
  extras?: string
  actionItems?: Array<[string, string]>
  variant?: string
  level?: 1 | 2
}) => `<article class="sfs-scene${variant ? ` sfs-scene--${variant}` : ''}" data-sfs-scene>
  ${visual ? `<div class="sfs-scene__media">${picture(visual, priority)}<b class="sfs-light-field" aria-hidden="true"></b></div>` : ''}
  ${variant === 'mark' ? `<div class="sfs-mark-aperture" aria-hidden="true"><span></span><img src="${media.logo}" alt=""></div>` : ''}
  <div class="sfs-copy">
    ${label ? `<p class="sfs-label">${label}</p>` : ''}
    <h${level}>${title}</h${level}>
    <span>${body}</span>
    ${extras}
    ${actions(actionItems)}
  </div>
  <b class="sfs-occluder" aria-hidden="true"></b>
</article>`

const serviceRail = `<div class="sfs-service-rail" aria-label="Search models">
  <span>Permanent Recruitment</span>
  <span>Temporary and Contract Staffing</span>
  <span>Retained Search</span>
  <span>RPO</span>
  <span>Supervisor and Leadership Search</span>
</div>`

const processRail = `<ol class="sfs-process-rail">
  <li><strong>Deep Dive</strong><span>Work and consequence</span></li>
  <li><strong>Active Search</strong><span>Direct market work</span></li>
  <li><strong>Qualified Shortlist</strong><span>Relevant evidence</span></li>
  <li><strong>Interview Support</strong><span>Decision context</span></li>
  <li><strong>Offer and Onboarding</strong><span>Clear handoff</span></li>
  <li><strong>Retention Follow-Up</strong><span>2, 4, and 8 weeks</span></li>
</ol>`

const cinematic = (
  className: string,
  label: string,
  scenes: string[],
) => `<section class="${className}" aria-label="${label}">
  <div class="sfs-stage">${scenes.join('')}</div>
</section>`

const home = cinematic('sfs-home-scroll', 'Staffing Solutions by Sarah', [
  scene({
    label: 'Working world',
    title: 'The right person changes the whole system.',
    body: 'Recruitment shaped around real work, sound judgment, and fit.',
    visual: media.home,
    priority: true,
    actionItems: [
      ['/employers', 'Find talent'],
      ['/candidates', 'Find work'],
    ],
    level: 1,
  }),
  scene({
    title: 'Two sides of one decision.',
    body: 'Operating pressure and professional direction belong in the same search.',
    visual: media.employer,
  }),
  scene({
    title: 'Understand. Search. Shortlist. Place.',
    body: 'Context first, then evidence, decision, and accountable continuity.',
    visual: media.process,
  }),
  scene({
    label: 'Connected markets',
    title: 'Different work. One standard of fit.',
    body: 'Manufacturing, trades, construction, engineering, operations, supply chain, leadership, finance, and professional support.',
    visual: media.markets,
  }),
  scene({
    title: 'Judgment stays close to the work.',
    body: 'Real conversation keeps the role, the person, and the consequence connected.',
    visual: media.judgment,
  }),
  scene({
    title: 'A decision should hold after day one.',
    body: 'Placement is not a handoff to a generic system. Continuity remains accountable.',
    visual: media.candidate,
  }),
  scene({
    label: 'Resolved',
    title: 'Fit restores motion.',
    body: 'The search closes only when the work, evidence, and person align.',
    variant: 'mark',
  }),
  scene({
    title: 'Choose your route.',
    body: 'Move into the employer or candidate side of the same working world.',
    visual: media.markets,
    actionItems: [
      ['/employers', 'Employers'],
      ['/candidates', 'Candidates'],
    ],
  }),
])

const employers = cinematic('sfs-route-scroll', 'For employers', [
  scene({
    label: 'For employers',
    title: 'Build the business.',
    body: 'We will find the people it depends on.',
    visual: media.employer,
    priority: true,
    level: 1,
  }),
  scene({
    title: 'A vacancy rarely stays contained.',
    body: 'Capacity, schedule, quality, and leadership all feel the effect.',
    visual: media.home,
  }),
  scene({
    title: 'Define the role inside the work.',
    body: 'Environment, must-haves, compensation, timing, and fit become precise before outreach.',
    visual: media.process,
  }),
  scene({
    label: 'Search models',
    title: 'Use the right search structure.',
    body: 'The service follows the operating need instead of forcing every role through one model.',
    visual: media.judgment,
    extras: serviceRail,
  }),
  scene({
    title: 'Evidence makes the shortlist useful.',
    body: 'Direct search and relevant context replace volume and résumé walls.',
    visual: media.candidate,
  }),
  scene({
    title: 'Start with the role that changes the outcome.',
    body: 'The complete six-part search line stays visible from first context through follow-up.',
    visual: media.markets,
    extras: processRail,
    actionItems: [['/process', 'View process']],
  }),
])

const candidates = cinematic('sfs-route-scroll', 'For candidates', [
  scene({
    label: 'For candidates',
    title: 'Your capability comes first.',
    body: 'The starting point is the work you can do and the environment where it matters.',
    visual: media.candidate,
    priority: true,
    level: 1,
  }),
  scene({
    title: 'A title is not the whole story.',
    body: 'Experience, environment, location, compensation, and direction shape the next move.',
    visual: media.process,
  }),
  scene({
    title: 'Relevant paths need clear reasons.',
    body: 'Credible routes come into focus while irrelevant ones recede.',
    visual: media.markets,
  }),
  scene({
    label: 'Human guidance',
    title: 'The decision stays yours.',
    body: 'Recruiter support supplies context. It does not scan, rank, or catalogue people.',
    visual: media.judgment,
  }),
  scene({
    title: 'Open roles stay factual.',
    body: 'No opportunity appears until the live source is verified.',
    visual: media.home,
    actionItems: [['/jobs', 'Jobs status']],
  }),
])

const process = cinematic('sfs-route-scroll', 'Process and services', [
  scene({
    label: 'Process',
    title: 'Start inside the work.',
    body: 'Deep Dive defines the environment and consequence before search begins.',
    visual: media.process,
    priority: true,
    level: 1,
  }),
  scene({
    title: 'Move through the actual market.',
    body: 'Active Search creates relevant evidence through direct work.',
    visual: media.markets,
  }),
  scene({
    title: 'Make comparison useful.',
    body: 'A Qualified Shortlist is a reasoned decision surface, not volume.',
    visual: media.candidate,
  }),
  scene({
    title: 'Keep interview context connected.',
    body: 'Interview Support helps both sides make a clearer decision.',
    visual: media.judgment,
  }),
  scene({
    title: 'Make the handoff hold.',
    body: 'Offer and Onboarding keep the accepted decision connected to the work.',
    visual: media.employer,
  }),
  scene({
    label: 'Continuity',
    title: 'Follow through after acceptance.',
    body: 'Retention Follow-Up stays connected at 2, 4, and 8 weeks.',
    visual: media.home,
  }),
])

const about = cinematic('sfs-route-scroll', 'About Sarah', [
  scene({
    label: 'About Sarah',
    title: 'The work stays human.',
    body: 'Direct involvement and clear conversation keep context close to every decision.',
    visual: media.sarah,
    priority: true,
    level: 1,
  }),
  scene({
    title: 'One standard across different work.',
    body: 'Industrial precision informs the method without forcing every sector into factory imagery.',
    visual: media.markets,
  }),
  scene({
    title: 'Accountability continues after placement.',
    body: 'No unsupported biography or performance claim is used to replace real judgment.',
    visual: media.judgment,
    actionItems: [['/process', 'How the process works']],
  }),
])

const utilityPage = ({
  label,
  title,
  body,
  content = '',
  actionItems = [],
}: {
  label: string
  title: string
  body: string
  content?: string
  actionItems?: Array<[string, string]>
}) => `<section class="sfs-utility">
  <div class="sfs-utility__inner">
    <p class="sfs-label">${label}</p>
    <h1>${title}</h1>
    <p class="sfs-utility__lede">${body}</p>
    ${content}
    ${actions(actionItems)}
  </div>
</section>`

const jobs = utilityPage({
  label: 'Jobs',
  title: 'No roles are being shown yet.',
  body: 'The live jobs source has not been verified. This page will not invent, cache, or stage opportunities.',
  content: `<div class="sfs-empty-state">
    <strong>What will appear here</strong>
    <p>Verified jobs, sourced compensation when available, filters, job details, and a clear external handoff.</p>
    <span>Current state: source unavailable</span>
  </div>`,
  actionItems: [
    ['/candidates', 'Candidate approach'],
    ['/', 'Home'],
  ],
})

const contact = utilityPage({
  label: 'Contact',
  title: 'Start with the real question.',
  body: 'Contact destinations are still being verified. No form is collecting information and no message is being submitted.',
  content: `<div class="sfs-choice-list" aria-label="Future contact paths">
    <div><strong>Hire</strong><span>Employer search and operating need</span></div>
    <div><strong>Work</strong><span>Candidate direction and open roles</span></div>
    <div><strong>Another question</strong><span>General recruitment context</span></div>
    <div><strong>Professional connection</strong><span>Verified LinkedIn destination pending</span></div>
  </div>`,
  actionItems: [
    ['/employers', 'Employers'],
    ['/candidates', 'Candidates'],
  ],
})

const book = utilityPage({
  label: 'Book a call',
  title: 'The booking link is being verified.',
  body: 'No calendar, meeting length, or email fallback is shown until the real destination is confirmed.',
  content: `<div class="sfs-empty-state">
    <strong>Nothing is being booked from this page.</strong>
    <p>The final page will use the verified scheduling destination and a direct fallback if the embed cannot load.</p>
  </div>`,
  actionItems: [['/contact', 'Contact status']],
})

const privacy = utilityPage({
  label: 'Privacy',
  title: 'Privacy content is under review.',
  body: 'An approved policy is not connected yet. This interim page makes no claim about collection, storage, retention, or third-party processing.',
  content: `<div class="sfs-reading-block">
    <h2>Current website state</h2>
    <p>The Jobs source, contact form, booking integration, analytics, and external destinations are not active in this private draft.</p>
  </div>`,
  actionItems: [['/', 'Home']],
})

const accessibility = utilityPage({
  label: 'Accessibility',
  title: 'Access does not depend on motion.',
  body: 'The site keeps complete content and navigation in normal document order when motion or transparency is reduced.',
  content: `<div class="sfs-reading-block">
    <h2>Implemented in this draft</h2>
    <ul>
      <li>Keyboard navigation and a skip link</li>
      <li>Visible authored focus states</li>
      <li>Reduced-motion static route layouts</li>
      <li>Reduced-transparency solid navigation</li>
      <li>Meaningful or intentionally empty image alternatives</li>
    </ul>
    <p>The final accessibility statement still requires approved business and contact details.</p>
  </div>`,
  actionItems: [['/', 'Home']],
})

const notFound = utilityPage({
  label: 'Not found',
  title: 'This route stops here.',
  body: 'Choose a working route back into the site.',
  actionItems: [
    ['/', 'Home'],
    ['/jobs', 'Jobs'],
    ['/contact', 'Contact'],
  ],
})

const html: Record<string, string> = {
  index: home,
  employers,
  candidates,
  process,
  about,
  jobs,
  contact,
  'book-a-call': book,
  privacy,
  accessibility,
  'not-found': notFound,
}

const shellHtml = `<a class="sfs-skip" href="#sfs-outlet">Skip to content</a>
<div class="sfs-intro" data-sfs-intro-layer aria-hidden="false">
  <div class="sfs-intro__field"></div>
  <button type="button" data-sfs-intro-skip>Skip intro</button>
</div>
<header class="sfs-shell" data-sfs-shell>
  <svg class="sfs-glass-defs" width="0" height="0" aria-hidden="true">
    <filter id="sfs-glass-distortion" x="-20%" y="-20%" width="140%" height="140%">
      <feTurbulence type="fractalNoise" baseFrequency=".012 .035" numOctaves="2" seed="7" result="noise"></feTurbulence>
      <feDisplacementMap in="SourceGraphic" in2="noise" scale="9" xChannelSelector="R" yChannelSelector="B"></feDisplacementMap>
    </filter>
  </svg>
  <span class="sfs-shell__lens" aria-hidden="true"></span>
  <span class="sfs-shell__reflection" aria-hidden="true"></span>
  <div class="sfs-shell__intro-state" aria-hidden="true">
    <span data-sfs-intro-query>Searching real work</span>
    <strong data-sfs-intro-match>Match found.</strong>
  </div>
  <div class="sfs-shell__nav-state">
    <a class="sfs-shell__brand" href="/" aria-label="Staffing Solutions by Sarah home">
      <img src="${media.logo}" alt="">
      <span>Staffing Solutions by Sarah</span>
    </a>
    <nav class="sfs-shell__desktop-nav" aria-label="Primary">
      <a href="/employers">Employers</a>
      <a href="/candidates">Candidates</a>
      <a href="/process">Process</a>
      <a href="/jobs">Jobs</a>
      <a href="/about">About</a>
      <a href="/contact">Contact</a>
      <a class="sfs-shell__cta" href="/book-a-call">Book a call</a>
    </nav>
    <button class="sfs-menu-button" type="button" aria-expanded="false" aria-controls="sfs-mobile-menu">
      <span>Menu</span><i aria-hidden="true"></i>
    </button>
  </div>
</header>
<div class="sfs-mobile-menu" id="sfs-mobile-menu" role="dialog" aria-modal="true" aria-label="Site navigation" hidden>
  <button class="sfs-menu-close" type="button">Close</button>
  <nav aria-label="Mobile">
    <a href="/">Home</a>
    <a href="/employers">Employers</a>
    <a href="/candidates">Candidates</a>
    <a href="/process">Process</a>
    <a href="/jobs">Jobs</a>
    <a href="/about">About Sarah</a>
    <a href="/contact">Contact</a>
    <a href="/book-a-call">Book a call</a>
  </nav>
</div>
<main id="sfs-outlet" tabindex="-1"></main>
<footer class="sfs-shell-footer">
  <div class="sfs-shell-footer__brand">
    <img src="${media.logo}" alt="">
    <strong>Staffing Solutions by Sarah</strong>
    <span>Recruitment for real work</span>
  </div>
  <nav aria-label="Footer">
    <a href="/employers">Employers</a>
    <a href="/candidates">Candidates</a>
    <a href="/jobs">Jobs</a>
    <a href="/process">Process</a>
    <a href="/about">About Sarah</a>
    <a href="/book-a-call">Book a call</a>
    <a href="/contact">Contact</a>
    <a href="/privacy">Privacy</a>
    <a href="/accessibility">Accessibility</a>
  </nav>
  <span class="sfs-shell-footer__pending">LinkedIn and legal details pending verification.</span>
</footer>`

const css = String.raw`
:root {
  --sfs-white: #ffffff;
  --sfs-paper: #f7f8f8;
  --sfs-ink: #111414;
  --sfs-charcoal: #202424;
  --sfs-line: #d9dede;
  --sfs-muted: #737979;
  --sfs-signal: #b31563;
  --sfs-signal-light: #f49bc5;
  --sfs-sage-shadow: rgb(54 70 64 / .12);
  --sfs-radius: 18px;
  --sfs-nav-height: 68px;
  color-scheme: light;
}

html {
  background: var(--sfs-ink);
  scroll-behavior: smooth;
}

body {
  margin: 0;
  background: var(--sfs-paper) !important;
  color: var(--sfs-ink) !important;
  overflow-x: clip;
}

body.sfs-menu-open {
  overflow: hidden;
}

.sfs-skip {
  position: fixed;
  z-index: 1000;
  top: 8px;
  left: 8px;
  display: flex;
  min-height: 44px;
  box-sizing: border-box;
  align-items: center;
  padding: 12px 16px;
  border-radius: 999px;
  background: var(--sfs-white);
  color: var(--sfs-ink);
  font: 700 12px/1 var(--font-sf-label), sans-serif;
  transform: translateY(-160%);
}

.sfs-skip:focus {
  transform: translateY(0);
}

html[data-sfs-intro="active"] .sfs-skip,
html[data-sfs-intro="docking"] .sfs-skip {
  display: none;
}

.sfs-intro {
  position: fixed;
  z-index: 90;
  inset: 0;
  display: none;
  overflow: hidden;
  background: var(--sfs-ink);
  color: var(--sfs-white);
}

html[data-sfs-intro="active"] .sfs-intro,
html[data-sfs-intro="docking"] .sfs-intro {
  display: block;
}

.sfs-intro__field {
  position: absolute;
  inset: -12%;
  background:
    linear-gradient(112deg, rgb(255 255 255 / .035), transparent 35%),
    radial-gradient(circle at 78% 24%, rgb(179 21 99 / .13), transparent 22%),
    var(--sfs-ink);
  transform: rotate(-2deg);
}

.sfs-intro [data-sfs-intro-skip] {
  position: absolute;
  right: clamp(18px, 4vw, 54px);
  bottom: clamp(18px, 4vw, 46px);
  min-width: 92px;
  min-height: 44px;
  border: 1px solid rgb(255 255 255 / .34);
  border-radius: 999px;
  background: transparent;
  color: var(--sfs-white);
  font: 700 11px/1 var(--font-sf-label), sans-serif;
  letter-spacing: .08em;
  text-transform: uppercase;
}

.sfs-shell {
  position: fixed;
  z-index: 100;
  top: 16px;
  left: 50%;
  width: min(1180px, calc(100% - 28px));
  min-height: var(--sfs-nav-height);
  border: 1px solid rgb(255 255 255 / .38);
  border-radius: 999px;
  background: rgb(255 255 255 / .12);
  box-shadow:
    0 18px 54px rgb(0 0 0 / .23),
    0 8px 24px var(--sfs-sage-shadow),
    inset 0 1px 0 rgb(255 255 255 / .68),
    inset 0 -1px 0 rgb(17 20 20 / .16);
  transform: translateX(-50%);
  isolation: isolate;
}

.sfs-shell::before,
.sfs-shell::after {
  content: "";
  position: absolute;
  pointer-events: none;
  border-radius: inherit;
}

.sfs-shell::before {
  inset: 1px;
  border: 1px solid rgb(255 255 255 / .22);
}

.sfs-shell::after {
  inset: -1px;
  border: 1px solid rgb(244 155 197 / .28);
  -webkit-mask: linear-gradient(105deg, #000, transparent 30%, #000 64%, transparent 88%);
  mask: linear-gradient(105deg, #000, transparent 30%, #000 64%, transparent 88%);
}

.sfs-glass-defs {
  position: absolute;
}

.sfs-shell__lens,
.sfs-shell__reflection {
  position: absolute;
  z-index: -2;
  inset: 0;
  overflow: hidden;
  border-radius: inherit;
  pointer-events: none;
}

.sfs-shell__lens {
  background:
    linear-gradient(122deg, rgb(255 255 255 / .42), rgb(255 255 255 / .12) 44%, rgb(179 21 99 / .09) 74%, rgb(255 255 255 / .24)),
    rgb(255 255 255 / .11);
  -webkit-backdrop-filter: blur(24px) saturate(1.42) contrast(1.04);
  backdrop-filter: blur(24px) saturate(1.42) contrast(1.04);
  filter: url("#sfs-glass-distortion");
}

.sfs-shell__reflection {
  z-index: -1;
  inset: 2px;
  background:
    radial-gradient(circle at 18% -24%, rgb(255 255 255 / .8), transparent 34%),
    linear-gradient(96deg, rgb(255 255 255 / .18), transparent 40%, rgb(255 255 255 / .12) 72%, transparent);
  opacity: .68;
}

.sfs-shell__nav-state {
  position: relative;
  z-index: 2;
  display: flex;
  min-height: var(--sfs-nav-height);
  align-items: center;
  justify-content: space-between;
  gap: 18px;
  padding: 0 9px 0 14px;
}

.sfs-shell__brand {
  display: flex;
  min-height: 44px;
  min-width: 0;
  align-items: center;
  gap: 10px;
  color: var(--sfs-white);
  text-decoration: none;
}

.sfs-shell__brand img {
  width: 42px;
  height: 42px;
  flex: 0 0 auto;
  object-fit: contain;
}

.sfs-shell__brand span {
  max-width: 178px;
  font: 650 12px/1.1 var(--font-sf-display), sans-serif;
  letter-spacing: -.01em;
}

.sfs-shell__desktop-nav {
  display: flex;
  align-items: center;
  gap: 1px;
  white-space: nowrap;
}

.sfs-shell__desktop-nav a,
.sfs-menu-button {
  min-height: 44px;
  padding: 0 11px;
  border-radius: 999px;
  color: var(--sfs-white);
  font: 700 9.5px/1 var(--font-sf-label), sans-serif;
  letter-spacing: .09em;
  text-decoration: none;
  text-transform: uppercase;
}

.sfs-shell__desktop-nav a {
  display: inline-flex;
  align-items: center;
}

.sfs-shell__desktop-nav a:hover,
.sfs-shell__desktop-nav a[aria-current="page"] {
  background: rgb(255 255 255 / .13);
}

.sfs-shell__desktop-nav .sfs-shell__cta {
  margin-left: 5px;
  padding-inline: 16px;
  background: var(--sfs-signal);
  color: var(--sfs-white);
}

.sfs-shell[data-tone="light"] {
  border-color: rgb(17 20 20 / .12);
  box-shadow:
    0 18px 48px rgb(17 20 20 / .16),
    0 8px 22px var(--sfs-sage-shadow),
    inset 0 1px 0 rgb(255 255 255 / .86);
}

.sfs-shell[data-tone="light"] .sfs-shell__brand,
.sfs-shell[data-tone="light"] .sfs-shell__desktop-nav a,
.sfs-shell[data-tone="light"] .sfs-menu-button {
  color: var(--sfs-ink);
}

.sfs-shell[data-tone="light"] .sfs-shell__desktop-nav .sfs-shell__cta {
  color: var(--sfs-white);
}

.sfs-shell__intro-state {
  position: relative;
  z-index: 3;
  display: none;
  min-height: inherit;
  align-items: center;
  justify-content: center;
  padding: 0 28px;
  color: var(--sfs-white);
  font-family: var(--font-sf-display), sans-serif;
}

.sfs-shell__intro-state span {
  font-size: clamp(17px, 2.1vw, 26px);
  letter-spacing: -.03em;
}

.sfs-shell__intro-state strong {
  display: none;
  font-size: clamp(18px, 2.2vw, 28px);
  font-weight: 620;
}

html[data-sfs-intro="active"] .sfs-shell {
  top: 50%;
  width: min(720px, calc(100% - 34px));
  min-height: 82px;
  transform: translate(-50%, -50%);
}

html[data-sfs-intro="active"] .sfs-shell__nav-state {
  display: none;
}

html[data-sfs-intro="active"] .sfs-shell__intro-state {
  display: flex;
}

html[data-sfs-intro="docking"] .sfs-shell__intro-state {
  display: none;
}

.sfs-menu-button {
  display: none;
  border: 1px solid rgb(255 255 255 / .28);
  background: transparent;
}

.sfs-menu-button i {
  position: relative;
  width: 16px;
  height: 1px;
  margin-left: 8px;
  background: currentColor;
}

.sfs-menu-button i::before,
.sfs-menu-button i::after {
  content: "";
  position: absolute;
  left: 0;
  width: 16px;
  height: 1px;
  background: currentColor;
}

.sfs-menu-button i::before {
  top: -5px;
}

.sfs-menu-button i::after {
  top: 5px;
}

.sfs-mobile-menu {
  position: fixed;
  z-index: 110;
  inset: 0;
  padding: 22px;
  background: rgb(17 20 20 / .98);
  color: var(--sfs-white);
}

.sfs-mobile-menu[hidden] {
  display: none;
}

.sfs-menu-close {
  display: block;
  min-width: 84px;
  min-height: 44px;
  margin-left: auto;
  border: 1px solid rgb(255 255 255 / .32);
  border-radius: 999px;
  background: transparent;
  color: var(--sfs-white);
  font: 700 11px/1 var(--font-sf-label), sans-serif;
  text-transform: uppercase;
}

.sfs-mobile-menu nav {
  display: grid;
  max-width: 680px;
  margin: 9vh auto 0;
}

.sfs-mobile-menu nav a {
  padding: 15px 0;
  border-bottom: 1px solid rgb(255 255 255 / .14);
  color: var(--sfs-white);
  font: 520 clamp(28px, 8vw, 58px)/1 var(--font-sf-display), sans-serif;
  letter-spacing: -.045em;
  text-decoration: none;
}

.sfs-home-scroll,
.sfs-route-scroll {
  position: relative;
  background: var(--sfs-ink);
}

.sfs-stage {
  position: relative;
  min-height: 100svh;
  overflow: hidden;
  background: var(--sfs-ink);
}

.sfs-scene {
  position: relative;
  display: grid;
  min-height: 100svh;
  overflow: hidden;
  isolation: isolate;
  color: var(--sfs-white);
  background: var(--sfs-ink);
  perspective: 1200px;
  transform-style: preserve-3d;
}

.sfs-scene__media {
  position: absolute;
  z-index: -2;
  inset: 0;
  overflow: hidden;
  transform-style: preserve-3d;
}

.sfs-scene__media::after {
  content: "";
  position: absolute;
  inset: 0;
  background:
    linear-gradient(90deg, rgb(17 20 20 / .9), rgb(17 20 20 / .56) 36%, rgb(17 20 20 / .12) 72%),
    linear-gradient(0deg, rgb(17 20 20 / .66), transparent 60%);
  pointer-events: none;
}

.sfs-depth {
  position: absolute;
  max-width: none;
  object-fit: cover;
  filter: contrast(1.03) saturate(1.08) brightness(.88);
  transform-origin: center;
  will-change: transform, opacity;
}

.sfs-depth--back {
  z-index: -3;
  inset: -6%;
  width: 112%;
  height: 112%;
  object-position: 58% 50%;
}

.sfs-depth--action {
  z-index: -2;
  inset: -5% -3% -5% 27%;
  width: 82%;
  height: 110%;
  object-position: 62% 50%;
  clip-path: polygon(13% 0, 100% 0, 100% 100%, 0 100%);
  opacity: .9;
  box-shadow: -44px 0 80px rgb(0 0 0 / .18);
}

.sfs-depth--front {
  z-index: -1;
  inset: -10% auto -10% -4%;
  width: 44%;
  height: 120%;
  object-position: 0 50%;
  clip-path: polygon(0 0, 62% 0, 40% 100%, 0 100%);
  filter: contrast(1.08) saturate(1.1) brightness(.74);
  opacity: .96;
}

.sfs-light-field {
  position: absolute;
  z-index: 0;
  inset: 0;
  background: radial-gradient(circle at 72% 22%, rgb(255 255 255 / .18), transparent 26%);
  mix-blend-mode: soft-light;
  pointer-events: none;
}

.sfs-copy {
  position: relative;
  z-index: 2;
  align-self: end;
  width: min(880px, 79vw);
  margin: 0 0 clamp(72px, 11vh, 132px) clamp(24px, 8vw, 144px);
  padding-left: clamp(18px, 3vw, 46px);
  border-left: 2px solid var(--sfs-signal);
  text-wrap: balance;
}

.sfs-label {
  margin: 0 0 18px;
  color: var(--sfs-signal-light);
  font: 700 10px/1.3 var(--font-sf-label), sans-serif;
  letter-spacing: .15em;
  text-transform: uppercase;
}

.sfs-copy h1,
.sfs-copy h2,
.sfs-utility h1 {
  max-width: 13ch;
  margin: 0;
  font: 540 clamp(48px, 5.2vw, 84px)/.95 var(--font-sf-display), sans-serif;
  letter-spacing: -.072em;
}

.sfs-copy h1 {
  max-width: 18ch;
}

.sfs-copy > span {
  display: block;
  max-width: 38ch;
  margin-top: 23px;
  color: rgb(255 255 255 / .82);
  font: 470 clamp(16px, 1.4vw, 21px)/1.5 var(--font-sf-body), sans-serif;
}

.sfs-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 28px;
}

.sfs-actions a {
  display: inline-flex;
  min-height: 46px;
  align-items: center;
  justify-content: center;
  padding: 0 18px;
  border: 1px solid rgb(255 255 255 / .58);
  border-radius: 999px;
  color: var(--sfs-white);
  font: 700 10px/1 var(--font-sf-label), sans-serif;
  letter-spacing: .1em;
  text-decoration: none;
  text-transform: uppercase;
}

.sfs-actions a:first-child {
  border-color: var(--sfs-signal);
  background: var(--sfs-signal);
}

.sfs-service-rail,
.sfs-process-rail {
  display: grid;
  max-width: 760px;
  gap: 0;
  margin: 28px 0 0;
  padding: 0;
  list-style: none;
}

.sfs-service-rail {
  grid-template-columns: repeat(5, minmax(0, 1fr));
}

.sfs-service-rail span,
.sfs-process-rail li {
  min-height: 70px;
  padding: 14px 12px;
  border-top: 1px solid rgb(255 255 255 / .28);
  color: rgb(255 255 255 / .82);
  font: 650 10px/1.35 var(--font-sf-label), sans-serif;
}

.sfs-process-rail {
  grid-template-columns: repeat(3, minmax(0, 1fr));
}

.sfs-process-rail li strong,
.sfs-process-rail li span {
  display: block;
}

.sfs-process-rail li span {
  margin-top: 5px;
  color: rgb(255 255 255 / .58);
  font-weight: 500;
}

.sfs-occluder {
  position: absolute;
  z-index: 4;
  top: -12%;
  right: 11%;
  width: clamp(56px, 7vw, 112px);
  height: 124%;
  border-inline: 1px solid rgb(255 255 255 / .24);
  background:
    linear-gradient(90deg, #0e1010, rgb(32 36 36 / .92), rgb(255 255 255 / .12), #0e1010);
  box-shadow: 1.6rem 0 3.5rem rgb(0 0 0 / .3);
  transform: translateX(170%) skewX(-3deg);
  will-change: transform;
}

.sfs-scene--mark {
  background:
    radial-gradient(circle at 50% 46%, rgb(255 255 255 / .09), transparent 22%),
    var(--sfs-ink);
}

.sfs-mark-aperture {
  position: absolute;
  z-index: 1;
  top: 50%;
  right: 10vw;
  width: min(42vw, 560px);
  aspect-ratio: 1.2;
  transform: translateY(-50%);
  perspective: 900px;
}

.sfs-mark-aperture span {
  position: absolute;
  inset: 9%;
  border: 1px solid rgb(255 255 255 / .15);
  background: linear-gradient(140deg, rgb(255 255 255 / .12), rgb(17 20 20 / .76));
  box-shadow:
    inset 34px 18px 54px rgb(255 255 255 / .06),
    inset -24px -28px 70px rgb(0 0 0 / .5),
    0 40px 80px rgb(0 0 0 / .28);
  transform: rotateY(-12deg) rotateX(5deg);
}

.sfs-mark-aperture img {
  position: absolute;
  z-index: 2;
  inset: 24%;
  width: 52%;
  height: 52%;
  object-fit: contain;
  filter: drop-shadow(0 18px 26px rgb(0 0 0 / .36));
}

.sfs-utility {
  min-height: 100svh;
  padding: clamp(132px, 18vh, 220px) 24px clamp(84px, 12vh, 130px);
  background:
    linear-gradient(120deg, rgb(255 255 255 / .72), transparent 42%),
    var(--sfs-paper);
  color: var(--sfs-ink);
}

.sfs-utility__inner {
  width: min(1080px, 100%);
  margin: 0 auto;
}

.sfs-utility .sfs-label {
  color: var(--sfs-signal);
}

.sfs-utility h1 {
  max-width: 13ch;
  font-size: clamp(52px, 7vw, 104px);
}

.sfs-utility__lede {
  max-width: 48ch;
  margin: 26px 0 0;
  color: #3f4545;
  font: 480 clamp(17px, 1.6vw, 22px)/1.55 var(--font-sf-body), sans-serif;
}

.sfs-utility .sfs-actions a {
  border-color: var(--sfs-ink);
  color: var(--sfs-ink);
}

.sfs-utility .sfs-actions a:first-child {
  border-color: var(--sfs-signal);
  color: var(--sfs-white);
}

.sfs-empty-state,
.sfs-reading-block,
.sfs-choice-list {
  width: min(780px, 100%);
  margin-top: 54px;
  border-top: 1px solid #bfc5c5;
}

.sfs-empty-state,
.sfs-reading-block {
  padding-top: 24px;
}

.sfs-empty-state strong,
.sfs-reading-block h2 {
  display: block;
  margin: 0;
  font: 650 clamp(19px, 2.1vw, 28px)/1.2 var(--font-sf-display), sans-serif;
}

.sfs-empty-state p,
.sfs-reading-block p,
.sfs-reading-block li {
  max-width: 60ch;
  color: #4c5353;
  font: 480 16px/1.65 var(--font-sf-body), sans-serif;
}

.sfs-empty-state > span {
  display: inline-block;
  margin-top: 12px;
  color: var(--sfs-signal);
  font: 700 11px/1 var(--font-sf-label), sans-serif;
  letter-spacing: .08em;
  text-transform: uppercase;
}

.sfs-choice-list > div {
  display: grid;
  grid-template-columns: minmax(120px, .45fr) 1fr;
  gap: 22px;
  padding: 20px 0;
  border-bottom: 1px solid #d0d4d4;
}

.sfs-choice-list strong {
  font: 650 17px/1.2 var(--font-sf-display), sans-serif;
}

.sfs-choice-list span {
  color: #555d5d;
  font: 480 15px/1.45 var(--font-sf-body), sans-serif;
}

.sfs-shell-footer {
  display: grid;
  grid-template-columns: minmax(220px, .8fr) 1.6fr minmax(180px, .7fr);
  gap: 44px;
  min-height: 220px;
  align-items: start;
  padding: 54px max(24px, calc((100vw - 1240px) / 2));
  background: var(--sfs-ink);
  color: var(--sfs-white);
}

.sfs-shell-footer__brand {
  display: grid;
  grid-template-columns: 46px 1fr;
  column-gap: 12px;
  align-items: center;
}

.sfs-shell-footer__brand img {
  grid-row: 1 / 3;
  width: 46px;
  height: 58px;
  object-fit: contain;
}

.sfs-shell-footer__brand strong {
  font: 650 14px/1.2 var(--font-sf-display), sans-serif;
}

.sfs-shell-footer__brand span {
  color: rgb(255 255 255 / .58);
  font: 600 10px/1.2 var(--font-sf-label), sans-serif;
  letter-spacing: .08em;
  text-transform: uppercase;
}

.sfs-shell-footer nav {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px 24px;
}

.sfs-shell-footer nav a,
.sfs-shell-footer__pending {
  color: rgb(255 255 255 / .74);
  font: 650 10px/1.35 var(--font-sf-label), sans-serif;
  letter-spacing: .08em;
  text-decoration: none;
  text-transform: uppercase;
}

.sfs-shell-footer nav a {
  display: inline-flex;
  min-height: 44px;
  align-items: center;
}

.sfs-shell-footer__pending {
  color: rgb(255 255 255 / .46);
  text-transform: none;
}

a:focus-visible,
button:focus-visible {
  outline: 3px solid var(--sfs-signal-light);
  outline-offset: 3px;
}

@media (min-width: 1025px) {
  html[data-sfs-ready] .sfs-stage {
    position: sticky;
    top: 0;
    height: 100svh;
  }

  html[data-sfs-ready] .sfs-scene {
    position: absolute;
    inset: 0;
    visibility: hidden;
  }

  html[data-sfs-ready] .sfs-scene:first-child {
    visibility: visible;
  }
}

@media (max-width: 1080px) {
  .sfs-shell {
    width: calc(100% - 20px);
  }

  .sfs-shell__desktop-nav {
    display: none;
  }

  .sfs-menu-button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }
}

@media (min-width: 769px) and (max-width: 1024px) {
  .sfs-scene {
    min-height: 86svh;
  }

  .sfs-copy {
    width: min(650px, 74vw);
    margin-left: 7vw;
  }

  .sfs-depth--action {
    left: 35%;
  }

  .sfs-service-rail {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (max-width: 768px) {
  :root {
    --sfs-nav-height: 58px;
  }

  html {
    scroll-behavior: auto;
  }

  .sfs-shell {
    top: 10px;
  }

  .sfs-shell__nav-state {
    padding: 0 6px 0 10px;
  }

  .sfs-shell__brand img {
    width: 38px;
    height: 38px;
  }

  .sfs-shell__brand span {
    max-width: 132px;
    font-size: 10px;
  }

  html[data-sfs-intro="active"] .sfs-shell {
    width: calc(100% - 24px);
    min-height: 72px;
  }

  .sfs-scene {
    min-height: auto;
    padding-top: 72px;
  }

  .sfs-scene__media {
    position: relative;
    min-height: 54svh;
  }

  .sfs-depth--back {
    inset: 0;
    width: 100%;
    height: 100%;
    object-position: 62% 50%;
  }

  .sfs-depth--action,
  .sfs-depth--front,
  .sfs-occluder,
  .sfs-light-field {
    display: none;
  }

  .sfs-scene__media::after {
    background: linear-gradient(0deg, rgb(17 20 20 / .82), transparent 72%);
  }

  .sfs-copy {
    width: auto;
    margin: 0;
    padding: 34px 22px 64px;
    border-left: 0;
    background: var(--sfs-ink);
  }

  .sfs-copy h1,
  .sfs-copy h2,
  .sfs-utility h1 {
    max-width: 12ch;
    font-size: clamp(46px, 13vw, 68px);
    letter-spacing: -.06em;
  }

  .sfs-copy h1 {
    max-width: 12ch;
  }

  .sfs-service-rail,
  .sfs-process-rail {
    grid-template-columns: 1fr;
  }

  .sfs-service-rail span,
  .sfs-process-rail li {
    min-height: 0;
    padding-inline: 0;
  }

  .sfs-mark-aperture {
    position: relative;
    top: auto;
    right: auto;
    width: 88%;
    margin: 100px auto 0;
    transform: none;
  }

  .sfs-scene--mark .sfs-copy {
    padding-top: 24px;
  }

  .sfs-utility {
    padding: 120px 20px 76px;
  }

  .sfs-choice-list > div {
    grid-template-columns: 1fr;
    gap: 7px;
  }

  .sfs-shell-footer {
    grid-template-columns: 1fr;
    gap: 34px;
    min-height: 0;
    padding-block: 46px;
  }

  .sfs-shell-footer nav {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (prefers-reduced-motion: reduce) {
  html {
    scroll-behavior: auto;
  }

  .sfs-depth,
  .sfs-mark-aperture span,
  .sfs-mark-aperture img {
    animation: none !important;
    transform: none !important;
  }

  .sfs-occluder {
    display: none !important;
  }

  .sfs-home-scroll,
  .sfs-route-scroll,
  .sfs-stage,
  .sfs-scene {
    min-height: 0;
  }

  .sfs-scene {
    padding-top: 72px;
  }
}

@media (prefers-reduced-transparency: reduce) {
  .sfs-shell {
    border-color: var(--sfs-line);
    background: var(--sfs-paper);
    box-shadow: 0 12px 30px rgb(17 20 20 / .18);
  }

  .sfs-shell__lens,
  .sfs-shell__reflection,
  .sfs-shell::after {
    display: none;
  }

  .sfs-shell__brand,
  .sfs-shell__desktop-nav a,
  .sfs-menu-button {
    color: var(--sfs-ink);
  }

  .sfs-shell__desktop-nav .sfs-shell__cta {
    color: var(--sfs-white);
  }

  html[data-sfs-intro="active"] .sfs-shell,
  html[data-sfs-intro="docking"] .sfs-shell {
    background: var(--sfs-charcoal);
  }

  html[data-sfs-intro="active"] .sfs-shell__intro-state {
    color: var(--sfs-white);
  }
}
`

const bootRuntime = String.raw`
(() => {
  const rawPath = location.pathname.replace(/^\/qa(?=\/|$)/, '').replace(/\/+$/, '') || '/'
  const replay = new URLSearchParams(location.search).get('replay-intro') === '1'
  let seen = false
  try { seen = sessionStorage.getItem('sfs-intro-seen') === '1' } catch {}
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
  document.documentElement.dataset.sfsIntro =
    rawPath === '/' && !reduce && (!seen || replay) ? 'active' : 'resolved'
})()
`

const runtime = String.raw`
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Flip } from 'gsap/Flip'

gsap.registerPlugin(ScrollTrigger, Flip)

const root = document.documentElement
const shell = document.querySelector('[data-sfs-shell]')
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)')
const isPrivateQa = location.pathname === '/qa' || location.pathname.startsWith('/qa/')
const qaPrefix = isPrivateQa ? '/qa' : ''
const pagePath = (isPrivateQa ? location.pathname.slice(3) : location.pathname).replace(/\/+$/, '') || '/'
let introTimeline
let introVisibilityHandler

function prepareInternalLinks() {
  if (!qaPrefix) return
  document.querySelectorAll('a[href^="/"]').forEach((link) => {
    const href = link.getAttribute('href')
    if (!href || href.startsWith('/qa/') || href === '/qa') return
    link.setAttribute('href', href === '/' ? '/qa/' : qaPrefix + href)
  })
}

function setActiveNavigation() {
  document.querySelectorAll('.sfs-shell a[href], .sfs-mobile-menu a[href]').forEach((link) => {
    const path = new URL(link.href, location.origin).pathname
    const href = (path === '/qa' || path.startsWith('/qa/') ? path.slice(3) : path).replace(/\/+$/, '') || '/'
    if (href === pagePath) link.setAttribute('aria-current', 'page')
    else link.removeAttribute('aria-current')
  })
}

function setNavigationTone() {
  if (!shell) return
  shell.dataset.tone = document.querySelector('.sfs-utility') ? 'light' : 'dark'
}

function initMobileMenu() {
  const menu = document.querySelector('#sfs-mobile-menu')
  const openButton = document.querySelector('.sfs-menu-button')
  const closeButton = document.querySelector('.sfs-menu-close')
  if (!menu || !openButton || !closeButton) return
  let returnFocus
  const focusables = () => [...menu.querySelectorAll('button, a[href]')].filter((element) => !element.hidden)
  const close = () => {
    menu.hidden = true
    document.body.classList.remove('sfs-menu-open')
    openButton.setAttribute('aria-expanded', 'false')
    returnFocus?.focus?.()
  }
  const open = () => {
    returnFocus = document.activeElement
    menu.hidden = false
    document.body.classList.add('sfs-menu-open')
    openButton.setAttribute('aria-expanded', 'true')
    closeButton.focus()
  }
  openButton.addEventListener('click', open)
  closeButton.addEventListener('click', close)
  menu.addEventListener('click', (event) => {
    if (event.target === menu || event.target.closest('a')) close()
  })
  menu.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      event.preventDefault()
      close()
      return
    }
    if (event.key !== 'Tab') return
    const items = focusables()
    const first = items[0]
    const last = items[items.length - 1]
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault()
      last.focus()
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault()
      first.focus()
    }
  })
}

function resolveIntro({ animate = true, remember = true } = {}) {
  if (!shell) return
  const layer = document.querySelector('[data-sfs-intro-layer]')
  const moveFocus = Boolean(layer?.contains(document.activeElement))
  const state = animate ? Flip.getState(shell) : null
  root.dataset.sfsIntro = animate ? 'docking' : 'resolved'
  shell.dataset.tone = 'dark'
  if (state) {
    Flip.from(state, {
      duration: .95,
      ease: 'expo.inOut',
      absolute: true,
      onComplete: () => {
        root.dataset.sfsIntro = 'resolved'
        layer?.setAttribute('hidden', '')
        layer?.setAttribute('aria-hidden', 'true')
        if (moveFocus) document.querySelector('.sfs-shell__brand')?.focus()
      },
    })
  } else {
    layer?.setAttribute('hidden', '')
    layer?.setAttribute('aria-hidden', 'true')
    if (moveFocus) document.querySelector('.sfs-shell__brand')?.focus()
  }
  if (remember) {
    try { sessionStorage.setItem('sfs-intro-seen', '1') } catch {}
  }
  introVisibilityHandler && document.removeEventListener('visibilitychange', introVisibilityHandler)
}

function initIntro() {
  if (!shell) return
  const layer = document.querySelector('[data-sfs-intro-layer]')
  const query = document.querySelector('[data-sfs-intro-query]')
  const match = document.querySelector('[data-sfs-intro-match]')
  const skip = document.querySelector('[data-sfs-intro-skip]')
  const replay = new URLSearchParams(location.search).get('replay-intro') === '1'
  let seen = false
  try { seen = sessionStorage.getItem('sfs-intro-seen') === '1' } catch {}
  if (pagePath !== '/' || reduceMotion.matches || (seen && !replay)) {
    root.dataset.sfsIntro = 'resolved'
    layer?.setAttribute('hidden', '')
    layer?.setAttribute('aria-hidden', 'true')
    return
  }

  root.dataset.sfsIntro = 'active'
  layer?.removeAttribute('hidden')
  layer?.setAttribute('aria-hidden', 'false')
  skip?.addEventListener('click', () => {
    introTimeline?.kill()
    resolveIntro({ animate: true })
  }, { once: true })

  const phrases = [
    'Searching manufacturing',
    'Searching skilled trades',
    'Searching construction',
    'Searching engineering',
    'Searching operations',
    'Searching supply chain',
    'Searching leadership',
    'Searching finance',
    'Searching professional support',
    'Staffing Solutions by Sarah',
  ]

  introTimeline = gsap.timeline({
    defaults: { ease: 'power2.inOut' },
    onComplete: () => resolveIntro({ animate: true }),
  })

  phrases.forEach((phrase, index) => {
    introTimeline
      .to(query, { yPercent: -28, autoAlpha: 0, duration: .16 }, index ? '+=.12' : '+=.3')
      .call(() => { query.textContent = phrase })
      .set(query, { yPercent: 28 })
      .to(query, { yPercent: 0, autoAlpha: 1, duration: .2 })
  })

  introTimeline
    .to(query, { autoAlpha: 0, duration: .18 }, '+=.18')
    .set(query, { display: 'none' })
    .set(match, { display: 'block', autoAlpha: 0, scale: .96 })
    .to(match, { autoAlpha: 1, scale: 1, duration: .34, ease: 'power2.out' })
    .to(match, { autoAlpha: 1, duration: .42 })

  introVisibilityHandler = () => {
    if (!introTimeline) return
    if (document.hidden) introTimeline.pause()
    else introTimeline.resume()
  }
  document.addEventListener('visibilitychange', introVisibilityHandler)
}

const MOTION = {
  scene: 1.15,
  handoff: .26,
  copy: .28,
  scrub: .85,
}

const waitForMedia = (scope) => Promise
  .all([...scope.querySelectorAll('img')].map((image) => image.decode?.().catch(() => undefined)))
  .then(() => ScrollTrigger.refresh(true))

function buildDesktop(scope, factor) {
  const stage = scope.querySelector('.sfs-stage')
  const scenes = gsap.utils.toArray(scope.querySelectorAll('[data-sfs-scene]'))
  if (!stage || scenes.length < 2) return

  const context = gsap.context(() => {
    gsap.set(scenes.slice(1), { autoAlpha: 0 })
    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: scope,
        start: 'top top',
        end: () => '+=' + innerHeight * scenes.length * factor,
        pin: stage,
        scrub: MOTION.scrub,
        anticipatePin: 1,
        invalidateOnRefresh: true,
      },
    })

    scenes.forEach((scene, index) => {
      const at = index * 1.2
      const previous = scenes[index - 1]
      const back = scene.querySelector('.sfs-depth--back')
      const action = scene.querySelector('.sfs-depth--action')
      const front = scene.querySelector('.sfs-depth--front')
      const copy = scene.querySelector('.sfs-copy')
      const occluder = scene.querySelector('.sfs-occluder')
      const mark = scene.querySelector('.sfs-mark-aperture')

      if (index) {
        const previousOccluder = previous?.querySelector('.sfs-occluder')
        if (previousOccluder) {
          timeline.to(previousOccluder, {
            xPercent: -280,
            duration: MOTION.handoff,
            ease: 'power1.inOut',
          }, at - .22)
        }
        timeline
          .to(previous, { autoAlpha: 0, duration: .09 }, at - .08)
          .to(scene, { autoAlpha: 1, duration: .09 }, at - .08)
      }

      if (back) {
        timeline.fromTo(back, {
          scale: 1.035,
          xPercent: 3,
          rotationY: 1.2,
        }, {
          scale: 1.115,
          xPercent: -5,
          rotationY: -1.3,
          duration: MOTION.scene,
          ease: 'none',
        }, at)
      }
      if (action) {
        timeline.fromTo(action, {
          scale: 1.01,
          xPercent: 3,
          rotationY: -2.2,
        }, {
          scale: 1.085,
          xPercent: -11,
          rotationY: 2.6,
          duration: MOTION.scene,
          ease: 'none',
        }, at)
      }
      if (front) {
        timeline.fromTo(front, {
          scale: 1.04,
          xPercent: -3,
          rotationY: -4,
        }, {
          scale: 1.16,
          xPercent: -28,
          rotationY: 5,
          duration: MOTION.scene,
          ease: 'none',
        }, at)
      }
      if (copy) {
        if (index === 0) {
          timeline.set(copy, {
            xPercent: 0,
            autoAlpha: 1,
          }, at)
        } else {
          timeline.fromTo(copy, {
            xPercent: 14,
            autoAlpha: 0,
          }, {
            xPercent: 0,
            autoAlpha: 1,
            duration: MOTION.copy,
            ease: 'power2.out',
          }, at + .11)
        }
      }
      if (mark) {
        timeline.fromTo(mark, {
          scale: .76,
          rotationY: -16,
          autoAlpha: 0,
        }, {
          scale: 1,
          rotationY: 0,
          autoAlpha: 1,
          duration: .74,
          ease: 'power3.out',
        }, at + .08)
      }
      if (occluder) {
        timeline.to(occluder, {
          xPercent: -170,
          duration: .38,
          ease: 'power1.inOut',
        }, at + .72)
      }
    })
  }, scope)

  waitForMedia(scope)
  return context
}

function buildTablet(scope) {
  const scenes = gsap.utils.toArray(scope.querySelectorAll('[data-sfs-scene]'))
  const context = gsap.context(() => {
    scenes.forEach((scene) => {
      const back = scene.querySelector('.sfs-depth--back')
      const action = scene.querySelector('.sfs-depth--action')
      const front = scene.querySelector('.sfs-depth--front')
      const trigger = {
        trigger: scene,
        start: 'top bottom',
        end: 'bottom top',
        scrub: .55,
        invalidateOnRefresh: true,
      }
      if (back) gsap.fromTo(back, { xPercent: 2 }, { xPercent: -2, ease: 'none', scrollTrigger: trigger })
      if (action) gsap.fromTo(action, { xPercent: 4 }, { xPercent: -5, ease: 'none', scrollTrigger: trigger })
      if (front) gsap.fromTo(front, { xPercent: -2 }, { xPercent: -10, ease: 'none', scrollTrigger: trigger })
    })
  }, scope)
  waitForMedia(scope)
  return context
}

function initMotion() {
  window.__sfProductionMotion?.revert?.()
  if (reduceMotion.matches) return
  const match = gsap.matchMedia()
  const contexts = []
  let resizeTimer
  const onResize = () => {
    clearTimeout(resizeTimer)
    resizeTimer = setTimeout(() => ScrollTrigger.refresh(true), 180)
  }

  match.add('(min-width: 1025px)', () => {
    root.dataset.sfsReady = 'true'
    document.querySelectorAll('.sfs-home-scroll').forEach((scope) => {
      contexts.push(buildDesktop(scope, 1.08))
    })
    document.querySelectorAll('.sfs-route-scroll').forEach((scope) => {
      contexts.push(buildDesktop(scope, .9))
    })
    return () => {
      contexts.splice(0).forEach((context) => context?.revert())
      root.removeAttribute('data-sfs-ready')
    }
  })

  match.add('(min-width: 769px) and (max-width: 1024px)', () => {
    document.querySelectorAll('.sfs-home-scroll, .sfs-route-scroll').forEach((scope) => {
      contexts.push(buildTablet(scope))
    })
    return () => contexts.splice(0).forEach((context) => context?.revert())
  })

  window.addEventListener('resize', onResize, { passive: true })
  window.__sfProductionMotion = {
    revert: () => {
      clearTimeout(resizeTimer)
      window.removeEventListener('resize', onResize)
      match.revert()
      root.removeAttribute('data-sfs-ready')
    },
  }
}

function init() {
  prepareInternalLinks()
  setActiveNavigation()
  setNavigationTone()
  initMobileMenu()
  initIntro()
  initMotion()
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init, { once: true })
} else {
  init()
}
`

function obj(value: unknown): Row {
  return value && typeof value === 'object' && !Array.isArray(value)
    ? value as Row
    : {}
}

function upsert(
  files: Row[],
  path: string,
  type: 'style' | 'script',
  content: string,
) {
  const found = files.find((file) => file.path === path)
  if (found) {
    Object.assign(found, { type, content, updatedAt: now })
    return String(found.id)
  }
  const id = `sfs-${type}-${now}`
  files.push({ id, path, type, content, createdAt: now, updatedAt: now })
  return id
}

function rebuild(cellsJson: string, source: string, rules: Row) {
  const cells = obj(JSON.parse(cellsJson))
  const body = obj(cells.body)
  const old = obj(body.nodes)
  const rootNode = obj(old[String(body.rootNodeId)])
  const mainId = String((rootNode.children as string[])[0])
  const main = obj(old[mainId])
  if (!mainId || main.moduleId !== 'base.container') {
    throw new Error('Expected native main')
  }
  const fragment = importHtml(source)
  const indexed = indexStyleRulesByName(rules as any)
  for (const node of Object.values(fragment.nodes) as Row[]) {
    node.classIds = linkImportedClassNames(
      node.classIds as string[] | undefined,
      rules as any,
      indexed,
    )
  }
  main.children = fragment.rootIds
  const nodes: Row = {
    [String(body.rootNodeId)]: rootNode,
    [mainId]: main,
    ...fragment.nodes,
  }
  rootNode.children = [mainId]
  rootNode.parentId = null
  main.parentId = String(body.rootNodeId)
  for (const node of Object.values(nodes) as Row[]) {
    for (const child of (node.children as string[] || [])) {
      if (nodes[child]) nodes[child].parentId = node.id
    }
  }
  body.nodes = nodes
  cells.body = body
  return JSON.stringify(cells)
}

function rebuildShell(cellsJson: string, rules: Row) {
  const cells = obj(JSON.parse(cellsJson))
  const body = obj(cells.body)
  const old = obj(body.nodes)
  const bodyRoot = obj(old[String(body.rootNodeId)])
  const outlet = Object.values(old).find(
    (node: any) => node?.moduleId === 'base.outlet',
  ) as Row | undefined
  if (!outlet) throw new Error('Shared shell outlet missing')
  const fragment = importHtml(shellHtml)
  const indexed = indexStyleRulesByName(rules as any)
  for (const node of Object.values(fragment.nodes) as Row[]) {
    node.classIds = linkImportedClassNames(
      node.classIds as string[] | undefined,
      rules as any,
      indexed,
    )
  }
  const importedOutlet = Object.values(fragment.nodes).find(
    (node: any) => node?.moduleId === 'base.container'
      && node?.props?.htmlAttributes?.id === 'sfs-outlet',
  ) as Row | undefined
  if (!importedOutlet) throw new Error('Imported outlet placeholder missing')
  delete fragment.nodes[importedOutlet.id]
  const roots = fragment.rootIds.map(
    (id) => id === importedOutlet.id ? outlet.id : id,
  )
  outlet.parentId = String(bodyRoot.id)
  bodyRoot.children = roots
  bodyRoot.parentId = null
  const nodes: Row = {
    [String(body.rootNodeId)]: bodyRoot,
    ...fragment.nodes,
    [outlet.id]: outlet,
  }
  for (const id of roots) {
    if (nodes[id]) nodes[id].parentId = String(bodyRoot.id)
  }
  for (const node of Object.values(nodes) as Row[]) {
    for (const child of (node.children as string[] || [])) {
      if (nodes[child]) nodes[child].parentId = node.id
    }
  }
  body.nodes = nodes
  cells.body = body
  return JSON.stringify(cells)
}

const siteRow = db
  .query('SELECT settings_json,seq FROM site WHERE id=?')
  .get('default') as { settings_json: string; seq: number } | null
if (!siteRow) throw new Error('Missing draft')

const stored = obj(JSON.parse(siteRow.settings_json))
const site = obj(stored.site)
const pkg = obj(site.packageJson)
const dependencies = obj(pkg.dependencies)
dependencies.gsap = '^3.13.0'
pkg.dependencies = dependencies
pkg.devDependencies = obj(pkg.devDependencies)
const lock = await resolveSiteDependencyLock({
  dependencies: dependencies as Record<string, string>,
  devDependencies: pkg.devDependencies as Record<string, string>,
})
await ensureRuntimeDependencyCache(lock)

const files = Array.isArray(site.files) ? site.files as Row[] : []
const styleId = upsert(
  files,
  'src/styles/sf-production-site.css',
  'style',
  css,
)
const scriptId = upsert(
  files,
  'src/scripts/sf-production-site.js',
  'script',
  runtime,
)
const bootScriptId = upsert(
  files,
  'src/scripts/sf-intro-boot.js',
  'script',
  bootRuntime,
)

const runtimeSettings = obj(site.runtime)
const styles = obj(runtimeSettings.styles)
const scripts = obj(runtimeSettings.scripts)

for (const file of files) {
  const path = String(file.path || '')
  if (
    path.startsWith('src/styles/sf-')
    && path !== 'src/styles/sf-production-site.css'
    && styles[String(file.id)]
  ) {
    styles[String(file.id)] = {
      ...obj(styles[String(file.id)]),
      enabled: false,
    }
  }
  if (
    path.startsWith('src/scripts/sf-')
    && path !== 'src/scripts/sf-production-site.js'
    && path !== 'src/scripts/sf-intro-boot.js'
    && scripts[String(file.id)]
  ) {
    scripts[String(file.id)] = {
      ...obj(scripts[String(file.id)]),
      enabled: false,
    }
  }
}

styles[styleId] = {
  enabled: true,
  runInCanvas: true,
  placement: 'head-end',
  scope: { type: 'all-pages' },
  priority: 400,
}
scripts[scriptId] = {
  enabled: true,
  runInCanvas: true,
  format: 'module',
  placement: 'body-end',
  timing: 'dom-ready',
  scope: { type: 'all-pages' },
  priority: 400,
}
scripts[bootScriptId] = {
  enabled: true,
  runInCanvas: true,
  format: 'classic',
  placement: 'head',
  timing: 'immediate',
  scope: { type: 'all-pages' },
  priority: 100,
}

runtimeSettings.styles = styles
runtimeSettings.scripts = scripts
runtimeSettings.dependencyLock = lock
site.files = files
site.runtime = runtimeSettings
site.packageJson = pkg
site.updatedAt = now
stored.site = site

const tokens = site.settings?.framework?.colors?.tokens
const correctedTokens: Record<string, string> = {
  'sf-bone': '#FFFFFF',
  'sf-fog': '#F7F8F8',
  'sf-mineral': '#D9DEDE',
  'sf-taupe': '#737979',
  'sf-graphite': '#202424',
  'sf-deep': '#111414',
  'sf-metal': '#BFC5C5',
  'sf-signal': '#B31563',
  'sf-sage': '#D9DEDE',
}
if (Array.isArray(tokens)) {
  for (const token of tokens) {
    const value = correctedTokens[String(token.slug)]
    if (value) {
      token.lightValue = value
      token.darkValue = value
      token.updatedAt = now
    }
  }
}

const pages = db
  .query('SELECT id,slug,cells_json FROM data_rows WHERE table_id=?')
  .all('pages') as Array<{ id: string; slug: string; cells_json: string }>
const targets = pages.filter((page) => html[page.slug])
const shell = pages.find((page) => page.slug === 'sf-shared-shell')
const maxSeq = Number(
  db.query('SELECT MAX(seq) AS seq FROM data_rows').get()?.seq,
) || 0
const nextSeq = Math.max(Number(siteRow.seq) || 0, maxSeq) + 1
const rebuilt = targets.map((page) => ({
  page,
  cells: rebuild(page.cells_json, html[page.slug], site.styleRules),
}))
const rebuiltShell = shell
  ? {
      page: shell,
      cells: rebuildShell(shell.cells_json, site.styleRules),
    }
  : null

db.transaction(() => {
  db.query(
    'UPDATE site SET settings_json=?,updated_at=?,seq=? WHERE id=?',
  ).run(JSON.stringify(stored), new Date().toISOString(), nextSeq, 'default')
  for (const item of [
    ...rebuilt,
    ...(rebuiltShell ? [rebuiltShell] : []),
  ]) {
    db.query(
      'UPDATE data_rows SET cells_json=?,updated_at=?,seq=? WHERE id=?',
    ).run(item.cells, new Date().toISOString(), nextSeq, item.page.id)
  }
})()

console.log(JSON.stringify({
  ok: true,
  seq: nextSeq,
  pages: targets.map((page) => page.slug),
  shell: Boolean(rebuiltShell),
  accent: '#B31563',
  style: 'src/styles/sf-production-site.css',
  script: 'src/scripts/sf-production-site.js',
}, null, 2))
