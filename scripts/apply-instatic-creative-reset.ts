import { Database } from 'bun:sqlite'
import { existsSync } from 'node:fs'
import { resolveSiteDependencyLock } from '../server/publish/runtime/dependencyResolver.ts'
import { ensureRuntimeDependencyCache } from '../server/publish/runtime/dependencyCache.ts'

type MutableRecord = Record<string, unknown>

const DB_PATH = '.tmp/dev.db'
const HOME_PAGE_ID = 'b-vIHpwa_YXjzoMejJ2f5'
const now = Date.now()

const css = String.raw`
:root {
  --sf-bone: #ffffff !important;
  --sf-fog: #f5f7f6 !important;
  --sf-mineral: #d9dede !important;
  --sf-taupe: #697170 !important;
  --sf-graphite: #202525 !important;
  --sf-deep: #111414 !important;
  --sf-metal: #c4cdca !important;
  --sf-signal: #f04d2e !important;
  --sfi-sage: #3d554b;
  --sfi-ink: #111414;
  --sfi-red: #f04d2e;
}

html, body { background: #fff !important; color: var(--sfi-ink) !important; }
body { overflow-x: clip; }
.sf-site-footer, footer, .sf-footer { background: var(--sfi-ink) !important; color: #fff !important; }
.sf-hero { position: relative; isolation: isolate; background: #fff !important; }
.sf-hero::before { content: ''; position: absolute; inset: 0; z-index: -1; pointer-events: none; background: linear-gradient(90deg, rgba(61,85,75,.08) 1px, transparent 1px) 0 0 / min(12vw, 180px) 100%, linear-gradient(180deg, transparent 0 82%, rgba(17,20,20,.08) 82% 82.15%, transparent 82.15%); mask-image: linear-gradient(to bottom, #000, transparent 88%); }
.sf-stage { overflow: hidden; border: 1px solid rgba(17,20,20,.18); background: linear-gradient(135deg, #f8faf9 0%, #fff 55%, #edf2ef 100%) !important; box-shadow: 20px 24px 0 rgba(61,85,75,.08), 0 26px 60px rgba(17,20,20,.08) !important; }
html.sf-js .sf-stage { opacity: 1 !important; filter: none !important; transform: none !important; }
.sf-stage > :not(.sfi-machine-world) { position: relative; z-index: 3; }
.sfi-machine-world { position: absolute; z-index: 1; inset: 0; pointer-events: none; transform-style: preserve-3d; }
.sfi-machine-world::before { content: ''; position: absolute; inset: 10% 8%; border: 1px solid rgba(61,85,75,.24); background: linear-gradient(120deg, rgba(255,255,255,.92), rgba(255,255,255,.2)); transform: perspective(1100px) rotateX(58deg) rotateZ(-25deg) translate3d(0,18%,0); transform-origin: 50% 100%; }
.sfi-machine-grid { position: absolute; inset: 0; opacity: .58; background-image: linear-gradient(rgba(61,85,75,.16) 1px, transparent 1px), linear-gradient(90deg, rgba(61,85,75,.16) 1px, transparent 1px); background-size: 42px 42px; mask-image: linear-gradient(to bottom, transparent, #000 20%, #000 76%, transparent); }
.sfi-cnc { position: absolute; width: min(62%, 500px); height: 58%; right: 7%; bottom: 8%; border: 1px solid rgba(17,20,20,.42); border-radius: 3px; background: linear-gradient(135deg, #25302f, #111414 72%); transform: perspective(1000px) rotateY(-14deg) rotateX(3deg); box-shadow: -18px 24px 0 rgba(61,85,75,.18), 0 34px 55px rgba(17,20,20,.24); }
.sfi-cnc::before { content: ''; position: absolute; left: 8%; top: 13%; width: 39%; height: 42%; border: 1px solid rgba(255,255,255,.42); background: radial-gradient(circle at 54% 46%, var(--sfi-red) 0 4%, #d2dcda 5% 10%, #263130 11% 25%, #080a0a 26% 100%); box-shadow: inset 0 0 0 9px #394442; }
.sfi-cnc::after { content: 'CNC / SET-UP / PRECISION'; position: absolute; right: 8%; top: 17%; color: rgba(255,255,255,.72); font: 500 9px/1.8 var(--font-sf-label), monospace; letter-spacing: .15em; white-space: pre; }
.sfi-spindle { position: absolute; z-index: 2; width: 34%; height: 14%; left: 17%; top: 11%; border-radius: 999px; background: linear-gradient(90deg, #ced9d6 0 10%, #596664 11% 34%, #17201f 35% 100%); transform: rotate(-7deg); box-shadow: 0 14px 20px rgba(17,20,20,.28); }
.sfi-spindle::after { content: ''; position: absolute; width: 18%; height: 250%; left: 68%; top: 75%; background: linear-gradient(90deg, #b7c4c0, #2a3432); clip-path: polygon(22% 0, 78% 0, 66% 84%, 50% 100%, 34% 84%); }
.sfi-arm { position: absolute; z-index: 3; left: 3%; bottom: 22%; width: 46%; height: 16%; background: linear-gradient(90deg, #dfe6e4, #7e8c88 42%, #27302f 44%); border-radius: 999px; transform: rotate(-29deg); transform-origin: 8% 50%; box-shadow: 0 14px 24px rgba(17,20,20,.18); }
.sfi-arm::before, .sfi-arm::after { content: ''; position: absolute; border-radius: 50%; background: #1b2221; border: 10px solid #bfcac7; width: 42px; height: 42px; top: 50%; transform: translateY(-50%); }
.sfi-arm::before { left: -9px; } .sfi-arm::after { right: -9px; }
.sfi-torch { position: absolute; z-index: 4; left: 43%; bottom: 37%; width: 76px; height: 4px; background: #18201f; transform: rotate(40deg); transform-origin: 0 50%; }
.sfi-torch::after { content: ''; position: absolute; right: -8px; top: -3px; width: 10px; height: 10px; border-radius: 50%; background: var(--sfi-red); box-shadow: 0 0 0 5px rgba(240,77,46,.16), 0 0 22px rgba(240,77,46,.68); }
.sfi-stage-label { position: absolute; z-index: 5; left: 7%; bottom: 8%; max-width: 250px; color: rgba(17,20,20,.64); font: 500 10px/1.7 var(--font-sf-label), monospace; letter-spacing: .13em; text-transform: uppercase; }
.sfi-stage-label b { color: var(--sfi-red); font-weight: 500; }
.sfi-worlds { position: relative; background: var(--sfi-ink); color: #fff; overflow: hidden; padding: clamp(72px, 10vw, 154px) 0; }
.sfi-worlds::before { content: ''; position: absolute; inset: 0; pointer-events: none; background: linear-gradient(90deg, transparent 49.92%, rgba(196,205,202,.16) 50%, transparent 50.08%), linear-gradient(135deg, rgba(61,85,75,.45), transparent 48%); opacity: .55; }
.sfi-worlds__head, .sfi-worlds__track { position: relative; width: min(1240px, calc(100% - 48px)); margin-inline: auto; }
.sfi-worlds__head { display: grid; grid-template-columns: minmax(0,1.15fr) minmax(280px,.85fr); gap: 48px; align-items: end; margin-bottom: clamp(42px, 7vw, 92px); }
.sfi-kicker { color: var(--sfi-red); font: 500 10px/1.4 var(--font-sf-label), monospace; letter-spacing: .18em; text-transform: uppercase; }
.sfi-worlds h2 { margin: 16px 0 0; max-width: 10ch; color: #fff; font: 500 clamp(42px, 7vw, 96px)/.94 var(--font-sf-display), sans-serif; letter-spacing: -.065em; }
.sfi-worlds__head p:last-child { margin: 0; color: rgba(255,255,255,.74); max-width: 34ch; font-size: 17px; line-height: 1.6; }
.sfi-worlds__window { overflow: visible; }
.sfi-worlds__track { display: flex; gap: 18px; will-change: transform; }
.sfi-sector { flex: 0 0 min(31vw, 390px); min-height: 380px; position: relative; padding: 24px; border: 1px solid rgba(255,255,255,.24); background: linear-gradient(145deg, rgba(255,255,255,.09), rgba(61,85,75,.2)); display: flex; flex-direction: column; justify-content: flex-end; overflow: hidden; }
.sfi-sector::before { content: ''; position: absolute; right: -16%; top: -20%; width: 80%; aspect-ratio: 1; border: 1px solid rgba(255,255,255,.26); transform: rotate(29deg); }
.sfi-sector::after { content: attr(data-index); position: absolute; left: 20px; top: 18px; color: var(--sfi-red); font: 500 10px/1 var(--font-sf-label), monospace; letter-spacing: .15em; }
.sfi-sector > * { position: relative; z-index: 1; }
.sfi-sector b { margin-bottom: 9px; color: #fff; font: 500 clamp(28px, 3vw, 46px)/1 var(--font-sf-display), sans-serif; letter-spacing: -.055em; }
.sfi-sector span { max-width: 27ch; color: rgba(255,255,255,.66); font-size: 14px; line-height: 1.5; }
.sfi-sector__mark { position: absolute; z-index: 0; right: 26px; bottom: 55%; width: 114px; height: 114px; border: 1px solid rgba(255,255,255,.44); transform: rotate(45deg); }
.sfi-sector:nth-child(2) .sfi-sector__mark { border-radius: 50%; } .sfi-sector:nth-child(3) .sfi-sector__mark { width: 148px; height: 40px; transform: rotate(-22deg); } .sfi-sector:nth-child(4) .sfi-sector__mark { border-width: 14px; }
@media (max-width: 768px) { .sf-stage { min-height: 440px !important; } .sfi-cnc { width: 72%; height: 51%; right: 2%; } .sfi-arm { width: 57%; left: -8%; } .sfi-worlds { padding: 72px 0; } .sfi-worlds__head { grid-template-columns: 1fr; gap: 22px; width: min(100% - 32px, 1240px); } .sfi-worlds__track { width: min(100% - 32px, 1240px); overflow-x: auto; scroll-snap-type: x mandatory; padding-bottom: 10px; } .sfi-sector { flex-basis: min(78vw, 330px); min-height: 330px; scroll-snap-align: start; } }
@media (prefers-reduced-motion: reduce) { .sf-hero, .sf-stage, .sfi-machine-world, .sfi-worlds__track { transform: none !important; transition: none !important; } }
`

const script = String.raw`
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
const doc = document

function createWorld() {
  const hero = doc.querySelector('.sf-hero')
  const stage = hero?.querySelector('.sf-stage')
  if (!hero || !stage || doc.querySelector('[data-sfi-worlds]')) return null

  hero.classList.add('sf-industrial-hero')
  const machine = doc.createElement('div')
  machine.className = 'sfi-machine-world'
  machine.setAttribute('aria-hidden', 'true')
  machine.innerHTML = '<div class="sfi-machine-grid"></div><div class="sfi-cnc"></div><div class="sfi-spindle"></div><div class="sfi-arm"></div><div class="sfi-torch"></div><div class="sfi-stage-label"><b>01 / working context</b><br>Manufacturing precision · skilled-trades capability</div>'
  stage.append(machine)

  const worlds = doc.createElement('section')
  worlds.className = 'sfi-worlds'
  worlds.dataset.sfiWorlds = 'true'
  worlds.setAttribute('aria-label', 'Working environments')
  worlds.innerHTML = '<div class="sfi-worlds__head"><div><p class="sfi-kicker">Working environments</p><h2>Work is never just a title.</h2></div><p>Every search sits inside a real operating environment. Role, people, equipment, pace, leadership, and consequence have to line up.</p></div><div class="sfi-worlds__window"><div class="sfi-worlds__track"><article class="sfi-sector" data-index="01"><i class="sfi-sector__mark"></i><b>Manufacturing</b><span>Production, maintenance, quality, engineering, and the equipment that connects them.</span></article><article class="sfi-sector" data-index="02"><i class="sfi-sector__mark"></i><b>Skilled trades</b><span>Capability that holds up on the floor, in the field, and under real operating pressure.</span></article><article class="sfi-sector" data-index="03"><i class="sfi-sector__mark"></i><b>Construction</b><span>People selected for how the project needs to move, not a generic inventory list.</span></article><article class="sfi-sector" data-index="04"><i class="sfi-sector__mark"></i><b>Operations</b><span>Supply chain, leadership, finance, and professional support aligned around continuity.</span></article></div></div>'
  hero.insertAdjacentElement('afterend', worlds)
  return { hero, stage, machine, worlds, track: worlds.querySelector('.sfi-worlds__track') }
}

function init() {
  window.__sfIndustrialContext?.revert?.()
  const world = createWorld()
  if (!world) return
  const { hero, stage, machine, worlds, track } = world
  const context = gsap.context(() => {
    if (reduce.matches) return
    gsap.timeline({
      scrollTrigger: { trigger: hero, start: 'top top', end: '+=980', scrub: 0.7, invalidateOnRefresh: true }
    }).to(machine, { xPercent: -10, yPercent: 8, rotateZ: -1.5, scale: 1.08, ease: 'none' }, 0)
      .to(stage, { yPercent: 3, ease: 'none' }, 0)

    if (track && window.innerWidth > 768) {
      const travel = () => Math.max(0, track.scrollWidth - worlds.clientWidth + 42)
      gsap.to(track, {
        x: () => -travel(), ease: 'none',
        scrollTrigger: { trigger: worlds, start: 'top top', end: () => '+=' + Math.max(900, travel() + 760), scrub: 0.85, pin: true, anticipatePin: 1, invalidateOnRefresh: true }
      })
    }
    gsap.to('.sfi-torch', { rotation: 47, duration: 1.8, repeat: -1, yoyo: true, ease: 'sine.inOut' })
  }, doc.body)
  window.__sfIndustrialContext = context
  ScrollTrigger.refresh()
}

if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', init, { once: true })
else init()
`

function asRecord(value: unknown): MutableRecord {
  return value && typeof value === 'object' && !Array.isArray(value) ? value as MutableRecord : {}
}

function findOrCreateFile(files: MutableRecord[], path: string, type: 'script' | 'style', content: string): string {
  const existing = files.find((file) => file.path === path)
  if (existing) {
    existing.content = content
    existing.type = type
    existing.updatedAt = now
    return String(existing.id)
  }
  const id = `sf-industrial-${type}-${now}`
  files.push({ id, path, type, content, createdAt: now, updatedAt: now })
  return id
}

const db = new Database(DB_PATH)
const row = db.query('SELECT settings_json, seq FROM site WHERE id = ?').get('default') as { settings_json: string; seq: number } | null
if (!row) throw new Error('Instatic default draft missing')

const stored = asRecord(JSON.parse(row.settings_json))
const site = asRecord(stored.site)
const packageJson = asRecord(site.packageJson)
const dependencies = asRecord(packageJson.dependencies)
dependencies.gsap = '^3.13.0'
packageJson.dependencies = dependencies
packageJson.devDependencies = asRecord(packageJson.devDependencies)

const dependencyLock = await resolveSiteDependencyLock({
  dependencies: dependencies as Record<string, string>,
  devDependencies: packageJson.devDependencies as Record<string, string>,
})
await ensureRuntimeDependencyCache(dependencyLock)

const settings = asRecord(site.settings)
const framework = asRecord(settings.framework)
const colors = asRecord(framework.colors)
const tokens = Array.isArray(colors.tokens) ? colors.tokens as MutableRecord[] : []
const palette: Record<string, string> = {
  'sf-bone': '#FFFFFF', 'sf-fog': '#F5F7F6', 'sf-mineral': '#D9DEDE', 'sf-taupe': '#697170',
  'sf-graphite': '#202525', 'sf-deep': '#111414', 'sf-metal': '#C4CDCA', 'sf-signal': '#F04D2E',
}
for (const token of tokens) {
  const slug = String(token.slug ?? '')
  if (palette[slug]) {
    token.lightValue = palette[slug]
    token.darkValue = palette[slug]
    token.updatedAt = now
  }
}
if (!tokens.some((token) => token.slug === 'sf-sage')) {
  tokens.push({ id: `sf-sage-${now}`, category: 'Staffing Solutions', slug: 'sf-sage', lightValue: '#3D554B', darkValue: '#3D554B', darkModeEnabled: false, generateUtilities: { text: false, background: false, border: false, fill: false }, generateTransparent: true, generateShades: { enabled: false, count: 0 }, generateTints: { enabled: false, count: 0 }, order: tokens.length, createdAt: now, updatedAt: now })
}
colors.tokens = tokens
framework.colors = colors
settings.framework = framework

const files = Array.isArray(site.files) ? site.files as MutableRecord[] : []
const styleId = findOrCreateFile(files, 'src/styles/sf-creative-reset.css', 'style', css)
const scriptId = findOrCreateFile(files, 'src/scripts/sf-industry-motion.js', 'script', script)
const runtime = asRecord(site.runtime)
runtime.dependencyLock = dependencyLock
const styles = asRecord(runtime.styles)
styles[styleId] = { enabled: true, runInCanvas: true, placement: 'head-end', scope: { type: 'all-pages' }, priority: 120 }
const scripts = asRecord(runtime.scripts)
scripts[scriptId] = { enabled: true, runInCanvas: true, format: 'module', placement: 'body-end', timing: 'dom-ready', scope: { type: 'all-pages' }, priority: 120 }
runtime.styles = styles
runtime.scripts = scripts
site.files = files
site.runtime = runtime
site.packageJson = packageJson
site.settings = settings
site.updatedAt = now
stored.site = site

const pageRow = db.query('SELECT cells_json FROM data_rows WHERE id = ? AND table_id = ?').get(HOME_PAGE_ID, 'pages') as { cells_json: string } | null
if (!pageRow) throw new Error('Instatic homepage draft missing')
const cells = asRecord(JSON.parse(pageRow.cells_json))
const body = asRecord(cells.body)
const nodes = asRecord(body.nodes)
const root = asRecord(nodes[String(body.rootNodeId)])
const contentRoot = (Array.isArray(root.children) ? root.children : []).find((id) => {
  const node = asRecord(nodes[String(id)])
  const classes = Array.isArray(node.classIds) ? node.classIds : []
  return classes.includes('jTK-3o3UwyQW935mkvC6y')
})
if (!contentRoot) throw new Error('Could not identify authored homepage root')
root.children = [contentRoot]
nodes[String(body.rootNodeId)] = root
body.nodes = nodes
cells.body = body

const nextSeq = Math.max(Number(row.seq) || 0, Number(db.query('SELECT MAX(seq) AS seq FROM data_rows').get()?.seq) || 0) + 1
const timestamp = new Date().toISOString()
db.transaction(() => {
  db.query('UPDATE site SET settings_json = ?, updated_at = ?, seq = ? WHERE id = ?').run(JSON.stringify(stored), timestamp, nextSeq, 'default')
  db.query('UPDATE data_rows SET cells_json = ?, updated_at = ?, seq = ? WHERE id = ?').run(JSON.stringify(cells), timestamp, nextSeq, HOME_PAGE_ID)
})()

console.log(JSON.stringify({ ok: true, draft: 'My Site', seq: nextSeq, runtimeDependency: dependencyLock.packages.gsap?.version, cssFile: styleId, scriptFile: scriptId, homeRootChildren: root.children.length }, null, 2))
