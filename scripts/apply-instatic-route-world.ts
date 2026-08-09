import { Database } from 'bun:sqlite'
import { resolveSiteDependencyLock } from '../server/publish/runtime/dependencyResolver.ts'
import { ensureRuntimeDependencyCache } from '../server/publish/runtime/dependencyCache.ts'

type RecordLike = Record<string, unknown>

const db = new Database('.tmp/dev.db')
const now = Date.now()

const css = String.raw`
:root {
  --sfdx-white: #fcfcfb;
  --sfdx-silver: #d7dcda;
  --sfdx-ink: #111514;
  --sfdx-charcoal: #202524;
  --sfdx-red: #cf3d2e;
  --sfdx-sage: #293730;
}

html, body { background: var(--sfdx-white) !important; color: var(--sfdx-ink) !important; }
body { overflow-x: clip; }
.sf-site-footer, footer, .sf-footer { background: var(--sfdx-ink) !important; color: #fff !important; }
.sf-site-footer a, footer a, .sf-footer a { color: inherit !important; }

.sfdx-hero { isolation: isolate; background: var(--sfdx-white) !important; }
.sfdx-hero::before { content: ''; position: absolute; inset: 0; z-index: -2; pointer-events: none; background: linear-gradient(90deg, transparent 0 8%, rgb(41 55 48 / .08) 8.08% 8.18%, transparent 8.26% 91%, rgb(17 21 20 / .1) 91.08% 91.16%, transparent 91.24%); }
.sfdx-hero .sf-stage { position: relative; overflow: hidden; border: 1px solid rgb(17 21 20 / .22); background: var(--sfdx-charcoal) !important; box-shadow: 18px 22px 0 rgb(41 55 48 / .07), 0 28px 64px rgb(17 21 20 / .16) !important; }
.sfdx-hero .sf-stage > :not(.sfdx-media):not(.sfdx-industrial-frame):not(.sfdx-stage-note) { position: relative; z-index: 3; }
.sfdx-media { position: absolute; inset: 0; z-index: 0; overflow: hidden; }
.sfdx-media::after { content: ''; position: absolute; inset: 0; background: linear-gradient(90deg, rgb(17 21 20 / .78), rgb(17 21 20 / .26) 52%, rgb(17 21 20 / .12)), linear-gradient(0deg, rgb(17 21 20 / .58), transparent 48%); }
.sfdx-media img { width: 100%; height: 100%; object-fit: cover; object-position: 50% 50%; transform: scale(1.06); will-change: transform; }
.sfdx-industrial-frame { position: absolute; inset: 0; z-index: 1; pointer-events: none; }
.sfdx-industrial-frame::before { content: ''; position: absolute; inset: 7% 5%; border: 1px solid rgb(255 255 255 / .26); clip-path: polygon(0 0, 74% 0, 100% 26%, 100% 100%, 25% 100%, 0 78%); }
.sfdx-industrial-frame::after { content: ''; position: absolute; width: 150%; height: 1px; left: -22%; top: 62%; background: var(--sfdx-red); transform: rotate(-13deg); box-shadow: 0 0 22px rgb(207 61 46 / .5); }
.sfdx-stage-note { position: absolute; z-index: 4; right: clamp(20px, 4vw, 56px); bottom: clamp(20px, 4vw, 50px); max-width: 22ch; color: rgb(255 255 255 / .78); font: 500 10px/1.55 var(--font-sf-label), monospace; letter-spacing: .15em; text-transform: uppercase; }
.sfdx-stage-note b { display: block; margin-bottom: 7px; color: var(--sfdx-red); font-weight: 500; }

.sfdx-route-scene { position: relative; overflow: hidden; padding: clamp(76px, 12vw, 172px) max(24px, calc((100vw - 1240px) / 2)); background: var(--sfdx-white); color: var(--sfdx-ink); }
.sfdx-route-scene::before { content: ''; position: absolute; inset: 0; pointer-events: none; background: linear-gradient(90deg, rgb(41 55 48 / .08) 1px, transparent 1px) 0 0 / min(15vw, 180px) 100%, linear-gradient(0deg, transparent 0 83%, rgb(17 21 20 / .1) 83.08% 83.18%, transparent 83.26%); mask-image: linear-gradient(to bottom, transparent, #000 12%, #000 90%, transparent); }
.sfdx-route-scene__grid { position: relative; display: grid; grid-template-columns: minmax(0, 1.1fr) minmax(260px, .9fr); gap: clamp(36px, 8vw, 120px); align-items: end; }
.sfdx-route-scene__kicker { margin: 0 0 18px; color: var(--sfdx-red); font: 500 10px/1.3 var(--font-sf-label), monospace; letter-spacing: .17em; text-transform: uppercase; }
.sfdx-route-scene h2 { max-width: 9ch; margin: 0; font: 500 clamp(46px, 7vw, 104px)/.92 var(--font-sf-display), sans-serif; letter-spacing: -.07em; }
.sfdx-route-scene__body { max-width: 30ch; margin: 0; font-size: clamp(17px, 1.7vw, 22px); line-height: 1.42; }
.sfdx-route-scene__line { position: absolute; left: 0; right: 0; bottom: 17%; height: 1px; background: var(--sfdx-red); transform-origin: left center; }

.sfdx-operating-field { position: relative; overflow: hidden; padding: clamp(64px, 8vw, 120px) 0; background: var(--sfdx-ink); color: #fff; }
.sfdx-operating-field::before { content: ''; position: absolute; inset: 0; pointer-events: none; background: linear-gradient(122deg, rgb(41 55 48 / .6), transparent 42%), linear-gradient(90deg, transparent 49.9%, rgb(255 255 255 / .15) 50%, transparent 50.1%); }
.sfdx-operating-field__head, .sfdx-operating-field__track { position: relative; width: min(1240px, calc(100% - 48px)); margin-inline: auto; }
.sfdx-operating-field__head { display: flex; align-items: end; justify-content: space-between; gap: 32px; margin-bottom: 52px; }
.sfdx-operating-field h2 { max-width: 9ch; margin: 0; font: 500 clamp(42px, 6vw, 88px)/.94 var(--font-sf-display), sans-serif; letter-spacing: -.065em; }
.sfdx-operating-field__track { display: flex; gap: 16px; will-change: transform; }
.sfdx-sector { position: relative; flex: 0 0 min(33vw, 405px); min-height: 370px; display: flex; align-items: end; padding: 24px; overflow: hidden; border: 1px solid rgb(255 255 255 / .26); background: linear-gradient(145deg, rgb(255 255 255 / .08), rgb(41 55 48 / .22)); }
.sfdx-sector::before { content: ''; position: absolute; width: 80%; aspect-ratio: 1; top: -22%; right: -14%; border: 1px solid rgb(255 255 255 / .24); transform: rotate(34deg); }
.sfdx-sector span { position: relative; max-width: 8ch; font: 500 clamp(30px, 3vw, 48px)/.94 var(--font-sf-display), sans-serif; letter-spacing: -.055em; }
.sfdx-sector em { position: absolute; top: 19px; left: 20px; color: var(--sfdx-red); font: 500 10px/1 var(--font-sf-label), monospace; letter-spacing: .14em; font-style: normal; }

.sfdx-quiet-route { background: var(--sfdx-ink); color: #fff; }
.sfdx-quiet-route::before { background: linear-gradient(115deg, rgb(41 55 48 / .7), transparent 44%), linear-gradient(90deg, transparent 49.9%, rgb(255 255 255 / .12) 50%, transparent 50.1%); }
.sfdx-quiet-route h2 { color: #fff; }
.sfdx-quiet-route .sfdx-route-scene__body { color: rgb(255 255 255 / .74); }

.sfdx-decision-rig, .sfdx-fit-plates, .sfdx-stage-line, .sfdx-recovery { position: relative; padding: clamp(72px, 10vw, 148px) max(24px, calc((100vw - 1240px) / 2)); overflow: hidden; }
.sfdx-decision-rig { background: #f0f3f1; }
.sfdx-decision-rig::before, .sfdx-fit-plates::before, .sfdx-stage-line::before, .sfdx-recovery::before { content: ''; position: absolute; inset: 0; pointer-events: none; background: linear-gradient(136deg, transparent 0 48%, rgb(41 55 48 / .12) 48.06% 48.18%, transparent 48.26%); }
.sfdx-decision-rig__head, .sfdx-fit-plates__head, .sfdx-stage-line__head, .sfdx-recovery__inner { position: relative; }
.sfdx-decision-rig h2, .sfdx-fit-plates h2, .sfdx-stage-line h2, .sfdx-recovery h2 { max-width: 9ch; margin: 0 0 52px; font: 500 clamp(42px, 6vw, 84px)/.94 var(--font-sf-display), sans-serif; letter-spacing: -.065em; }
.sfdx-decision-rig__steps { position: relative; display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 0; border-left: 1px solid rgb(17 21 20 / .24); }
.sfdx-decision-rig__steps div { min-height: 220px; display: flex; align-items: end; padding: 20px; border-right: 1px solid rgb(17 21 20 / .24); border-bottom: 1px solid rgb(17 21 20 / .24); background: linear-gradient(180deg, transparent, rgb(255 255 255 / .55)); }
.sfdx-decision-rig__steps em { align-self: start; position: absolute; color: var(--sfdx-red); font: 500 10px/1 var(--font-sf-label), monospace; font-style: normal; letter-spacing: .12em; }
.sfdx-decision-rig__steps span { margin-top: 45px; font: 500 clamp(19px, 2vw, 30px)/1 var(--font-sf-display), sans-serif; letter-spacing: -.045em; }
.sfdx-fit-plates { background: var(--sfdx-white); }
.sfdx-fit-plates__set { position: relative; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 0; }
.sfdx-fit-plate { min-height: 360px; padding: 28px; display: flex; flex-direction: column; justify-content: end; border: 1px solid rgb(17 21 20 / .2); background: rgb(252 252 251 / .76); backdrop-filter: blur(8px); }
.sfdx-fit-plate:nth-child(2) { transform: translateY(50px); background: var(--sfdx-ink); color: #fff; }
.sfdx-fit-plate:nth-child(3) { transform: translateY(100px); background: linear-gradient(145deg, rgb(41 55 48 / .27), #e9eeeb); }
.sfdx-fit-plate small { margin-bottom: auto; color: var(--sfdx-red); font: 500 10px/1 var(--font-sf-label), monospace; letter-spacing: .15em; text-transform: uppercase; }
.sfdx-fit-plate strong { max-width: 8ch; font: 500 clamp(30px, 4vw, 58px)/.92 var(--font-sf-display), sans-serif; letter-spacing: -.06em; }
.sfdx-stage-line { background: var(--sfdx-ink); color: #fff; }
.sfdx-stage-line::before { background: linear-gradient(90deg, transparent 49.9%, rgb(255 255 255 / .13) 50%, transparent 50.1%), linear-gradient(125deg, rgb(41 55 48 / .76), transparent 44%); }
.sfdx-stage-line__stages { position: relative; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); }
.sfdx-stage { min-height: 250px; padding: 24px; display: flex; flex-direction: column; justify-content: space-between; border: 1px solid rgb(255 255 255 / .22); }
.sfdx-stage small { color: var(--sfdx-red); font: 500 10px/1 var(--font-sf-label), monospace; letter-spacing: .15em; }
.sfdx-stage strong { max-width: 8ch; font: 500 clamp(27px, 3vw, 46px)/.94 var(--font-sf-display), sans-serif; letter-spacing: -.055em; }
.sfdx-recovery { background: var(--sfdx-white); min-height: 52vh; display: grid; place-items: center; }
.sfdx-recovery__inner { width: min(840px, 100%); border-left: 2px solid var(--sfdx-red); padding-left: clamp(24px, 5vw, 70px); }
.sfdx-recovery h2 { margin-bottom: 20px; }
.sfdx-recovery p { max-width: 34ch; margin: 0; font-size: 18px; line-height: 1.55; }

@media (max-width: 768px) {
  .sfdx-hero .sf-stage { min-height: 470px !important; }
  .sfdx-stage-note { left: 24px; right: auto; bottom: 25px; }
  .sfdx-route-scene { padding-inline: 20px; }
  .sfdx-route-scene__grid { grid-template-columns: 1fr; gap: 28px; }
  .sfdx-operating-field__head { display: block; width: min(100% - 40px, 1240px); }
  .sfdx-operating-field__track { width: min(100% - 40px, 1240px); overflow-x: auto; scroll-snap-type: x mandatory; padding-bottom: 8px; }
  .sfdx-sector { flex-basis: min(76vw, 320px); min-height: 310px; scroll-snap-align: start; }
  .sfdx-decision-rig, .sfdx-fit-plates, .sfdx-stage-line, .sfdx-recovery { padding-inline: 20px; }
  .sfdx-decision-rig__steps { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .sfdx-decision-rig__steps div { min-height: 160px; }
  .sfdx-fit-plates__set, .sfdx-stage-line__stages { grid-template-columns: 1fr; }
  .sfdx-fit-plate:nth-child(2), .sfdx-fit-plate:nth-child(3) { transform: none; }
  .sfdx-fit-plate { min-height: 250px; }
}
@media (prefers-reduced-motion: reduce) {
  .sfdx-media img, .sfdx-industrial-frame, .sfdx-route-scene__line, .sfdx-operating-field__track { transform: none !important; transition: none !important; animation: none !important; }
}
@media (prefers-reduced-transparency: reduce) {
  .sfdx-media::after { background: rgb(17 21 20 / .78); }
}
`

const script = String.raw`
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const routeMeta = {
  '/': { label: 'Recruitment in real operating environments', title: 'Work is never just a title.', body: 'Search starts with the work itself: people, equipment, pace, leadership, and what has to hold together.', note: 'Manufacturing / skilled trades / operations', sectors: ['Manufacturing', 'Skilled trades', 'Construction', 'Operations'], media: '/uploads/sf-assets/home-industrial-vermilion.png', module: 'field' },
  '/employers': { label: 'For employers', title: 'Build teams that keep work moving.', body: 'Every search begins inside a real operating environment, not a generic hiring template.', note: 'Judgment before volume', module: 'rig' },
  '/candidates': { label: 'For candidates', title: 'Find work that fits more than a title.', body: 'Experience has context. The next role should account for environment, craft, and direction.', note: 'Context before category', module: 'plates' },
  '/process': { label: 'How search moves', title: 'Good placement is a series of decisions.', body: 'Deep Dive, Active Search, Qualified Shortlist, Interview Support, Offer and Onboarding, and Retention Follow-Up.', note: 'Continuity, not a finish line', module: 'stages' },
  '/jobs': { label: 'Open roles', title: 'Current openings, clearly shown.', body: 'Only confirmed opportunities belong here. When roles are unavailable, the route stays honest.', note: 'No invented listings', module: 'recovery', recovery: 'Current openings are unavailable.' },
  '/about': { label: 'About Sarah', title: 'Judgment has to stay close to the work.', body: 'A recruitment practice built around direct involvement, context, and clear conversation.', note: 'Verified detail only', module: 'field', sectors: ['Judgment', 'Context', 'Continuity', 'Fit'] },
  '/contact': { label: 'Contact', title: 'Start with the real question.', body: 'A direct conversation is more useful than a generic intake. Contact delivery appears only when connected.', note: 'No false submission state', module: 'recovery', recovery: 'Contact delivery is not configured yet.' },
  '/book-a-call': { label: 'Book a call', title: 'Make room for the right conversation.', body: 'Scheduling appears only when a real booking destination is connected.', note: 'No fake calendar', module: 'recovery', recovery: 'Booking is not available yet.' },
  '/privacy': { label: 'Privacy', title: 'Privacy details are being verified.', body: 'This utility route stays readable and factual while approved policy content is prepared.', note: 'Utility information', module: 'quiet' },
  '/accessibility': { label: 'Accessibility', title: 'Access does not depend on motion.', body: 'Every route keeps its content, navigation, and recovery paths available without animation.', note: 'Readable by default', module: 'quiet' },
  '/not-found': { label: 'Route not found', title: 'Find a clear way back.', body: 'This destination is unavailable. Return to a real route instead of a dead end.', note: 'Recovery path', module: 'recovery', recovery: 'This route is unavailable.' },
}

function currentRoute() {
  const path = window.location.pathname.replace(/\/$/, '') || '/'
  return routeMeta[path] || routeMeta['/not-found']
}

function makeScene(meta) {
  const hero = document.querySelector('.sf-hero')
  if (!hero || document.querySelector('[data-sfdx-world]')) return null
  hero.classList.add('sfdx-hero')
  const stage = hero.querySelector('.sf-stage')
  if (stage && meta.media) {
    const media = document.createElement('figure')
    media.className = 'sfdx-media'
    media.innerHTML = '<img src="' + meta.media + '" alt="CNC machining and robotic welding in a manufacturing environment">'
    const frame = document.createElement('div')
    frame.className = 'sfdx-industrial-frame'
    frame.setAttribute('aria-hidden', 'true')
    const note = document.createElement('p')
    note.className = 'sfdx-stage-note'
    note.innerHTML = '<b>Working context</b>' + meta.note
    stage.prepend(media)
    stage.append(frame, note)
  }
  const scene = document.createElement('section')
  scene.className = 'sfdx-route-scene' + (meta.sectors?.length ? '' : ' sfdx-quiet-route')
  scene.dataset.sfdxWorld = 'true'
  scene.innerHTML = '<div class="sfdx-route-scene__grid"><div><p class="sfdx-route-scene__kicker">' + meta.label + '</p><h2>' + meta.title + '</h2></div><p class="sfdx-route-scene__body">' + meta.body + '</p></div><i class="sfdx-route-scene__line" aria-hidden="true"></i>'
  hero.insertAdjacentElement('afterend', scene)
  let field = null
  if (meta.module === 'field' && meta.sectors?.length) {
    field = document.createElement('section')
    field.className = 'sfdx-operating-field'
    field.innerHTML = '<div class="sfdx-operating-field__head"><h2>Work has to line up.</h2></div><div class="sfdx-operating-field__track">' + meta.sectors.map((sector, i) => '<article class="sfdx-sector"><em>0' + (i + 1) + '</em><span>' + sector + '</span></article>').join('') + '</div>'
    scene.insertAdjacentElement('afterend', field)
  }
  let module = null
  if (meta.module === 'rig') {
    module = document.createElement('section')
    module.className = 'sfdx-decision-rig'
    const steps = ['Brief', 'Search', 'Shortlist', 'Interview', 'Onboarding', 'Follow-up']
    module.innerHTML = '<div class="sfdx-decision-rig__head"><h2>Search to decision.</h2></div><div class="sfdx-decision-rig__steps">' + steps.map((step, i) => '<div><em>0' + (i + 1) + '</em><span>' + step + '</span></div>').join('') + '</div>'
  } else if (meta.module === 'plates') {
    module = document.createElement('section')
    module.className = 'sfdx-fit-plates'
    module.innerHTML = '<div class="sfdx-fit-plates__head"><h2>Experience has context.</h2></div><div class="sfdx-fit-plates__set"><article class="sfdx-fit-plate"><small>01</small><strong>Craft</strong></article><article class="sfdx-fit-plate"><small>02</small><strong>Environment</strong></article><article class="sfdx-fit-plate"><small>03</small><strong>Next move</strong></article></div>'
  } else if (meta.module === 'stages') {
    module = document.createElement('section')
    module.className = 'sfdx-stage-line'
    const stages = ['Deep Dive', 'Active Search', 'Qualified Shortlist', 'Interview Support', 'Offer and Onboarding', 'Retention Follow-Up']
    module.innerHTML = '<div class="sfdx-stage-line__head"><h2>One connected decision line.</h2></div><div class="sfdx-stage-line__stages">' + stages.map((stage, i) => '<article class="sfdx-stage"><small>0' + (i + 1) + '</small><strong>' + stage + '</strong></article>').join('') + '</div>'
  } else if (meta.module === 'recovery') {
    module = document.createElement('section')
    module.className = 'sfdx-recovery'
    module.innerHTML = '<div class="sfdx-recovery__inner"><h2>' + meta.recovery + '</h2><p>Use a real route or direct conversation while this destination is being connected.</p></div>'
  }
  if (module) (field || scene).insertAdjacentElement('afterend', module)
  return { hero, stage, scene, field, module }
}

function initWorld() {
  window.__sfdxWorld?.revert?.()
  const world = makeScene(currentRoute())
  if (!world || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const ctx = gsap.context(() => {
    const image = world.stage?.querySelector('.sfdx-media img')
    if (image) {
      gsap.to(image, { xPercent: -5, yPercent: 5, scale: 1.13, ease: 'none', scrollTrigger: { trigger: world.hero, start: 'top top', end: 'bottom top', scrub: .7 } })
    }
    gsap.from(world.scene.querySelectorAll('h2, .sfdx-route-scene__body'), { y: 34, opacity: 0, stagger: .12, duration: .9, ease: 'power3.out', scrollTrigger: { trigger: world.scene, start: 'top 72%', once: true } })
    gsap.to(world.scene.querySelector('.sfdx-route-scene__line'), { scaleX: 1, ease: 'none', scrollTrigger: { trigger: world.scene, start: 'top 80%', end: 'bottom 30%', scrub: .7 } })
    if (world.field && window.innerWidth > 768) {
      const track = world.field.querySelector('.sfdx-operating-field__track')
      const distance = () => Math.max(0, track.scrollWidth - world.field.clientWidth + 40)
      gsap.to(track, { x: () => -distance(), ease: 'none', scrollTrigger: { trigger: world.field, start: 'top top', end: () => '+=' + Math.max(850, distance() + 520), pin: true, scrub: .85, invalidateOnRefresh: true, anticipatePin: 1 } })
    }
    if (world.module?.classList.contains('sfdx-fit-plates')) gsap.from(world.module.querySelectorAll('.sfdx-fit-plate'), { y: 40, opacity: 0, stagger: .14, duration: .8, ease: 'power3.out', scrollTrigger: { trigger: world.module, start: 'top 72%', once: true } })
    if (world.module?.classList.contains('sfdx-stage-line')) gsap.from(world.module.querySelectorAll('.sfdx-stage'), { y: 28, opacity: 0, stagger: .1, duration: .7, ease: 'power3.out', scrollTrigger: { trigger: world.module, start: 'top 74%', once: true } })
  }, document.body)
  window.__sfdxWorld = ctx
  ScrollTrigger.refresh()
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initWorld, { once: true })
else initWorld()
`

function record(value: unknown): RecordLike { return value && typeof value === 'object' && !Array.isArray(value) ? value as RecordLike : {} }
function addFile(files: RecordLike[], path: string, type: 'style' | 'script', content: string): string {
  const current = files.find((file) => file.path === path)
  if (current) { current.content = content; current.type = type; current.updatedAt = now; return String(current.id) }
  const id = `sfdx-${type}-${now}`
  files.push({ id, path, type, content, createdAt: now, updatedAt: now })
  return id
}

const siteRow = db.query('SELECT settings_json, seq FROM site WHERE id = ?').get('default') as { settings_json: string; seq: number } | null
if (!siteRow) throw new Error('Missing default site draft')
const stored = record(JSON.parse(siteRow.settings_json))
const site = record(stored.site)
const files = Array.isArray(site.files) ? site.files as RecordLike[] : []
const packageJson = record(site.packageJson)
const dependencies = record(packageJson.dependencies)
dependencies.gsap = '^3.13.0'
packageJson.dependencies = dependencies
packageJson.devDependencies = record(packageJson.devDependencies)
const dependencyLock = await resolveSiteDependencyLock({ dependencies: dependencies as Record<string, string>, devDependencies: packageJson.devDependencies as Record<string, string> })
await ensureRuntimeDependencyCache(dependencyLock)

const styleId = addFile(files, 'src/styles/sf-route-world.css', 'style', css)
const scriptId = addFile(files, 'src/scripts/sf-route-world.js', 'script', script)
const runtime = record(site.runtime)
const styles = record(runtime.styles)
const scripts = record(runtime.scripts)
for (const file of files) {
  if (file.path === 'src/styles/sf-creative-reset.css' && styles[String(file.id)]) styles[String(file.id)] = { ...record(styles[String(file.id)]), enabled: false }
  if (file.path === 'src/scripts/sf-industry-motion.js' && scripts[String(file.id)]) scripts[String(file.id)] = { ...record(scripts[String(file.id)]), enabled: false }
}
styles[styleId] = { enabled: true, runInCanvas: true, placement: 'head-end', scope: { type: 'all-pages' }, priority: 140 }
scripts[scriptId] = { enabled: true, runInCanvas: true, format: 'module', placement: 'body-end', timing: 'dom-ready', scope: { type: 'all-pages' }, priority: 140 }
runtime.styles = styles
runtime.scripts = scripts
runtime.dependencyLock = dependencyLock
site.files = files
site.packageJson = packageJson
site.runtime = runtime
site.updatedAt = now
stored.site = site

const nextSeq = Math.max(Number(siteRow.seq) || 0, Number(db.query('SELECT MAX(seq) AS seq FROM data_rows').get()?.seq) || 0) + 1
db.query('UPDATE site SET settings_json = ?, updated_at = ?, seq = ? WHERE id = ?').run(JSON.stringify(stored), new Date().toISOString(), nextSeq, 'default')
console.log(JSON.stringify({ ok: true, seq: nextSeq, styleId, scriptId, retired: ['sf-creative-reset.css', 'sf-industry-motion.js'] }, null, 2))
