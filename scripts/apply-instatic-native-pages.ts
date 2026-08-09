import { Database } from 'bun:sqlite'
import { GlobalWindow } from 'happy-dom'
import { importHtml } from '../src/core/htmlImport/walkAndMap.ts'
import { indexStyleRulesByName, linkImportedClassNames } from '../src/admin/pages/site/store/slices/site/importLinking.ts'
import { resolveSiteDependencyLock } from '../server/publish/runtime/dependencyResolver.ts'
import { ensureRuntimeDependencyCache } from '../server/publish/runtime/dependencyCache.ts'
import '../src/modules/base/index.ts'

type RecordLike = Record<string, any>

const db = new Database('.tmp/dev.db')
const now = Date.now()
const image = '/uploads/sf-assets/home-industrial-vermilion.png'

if (typeof globalThis.DOMParser === 'undefined') {
  const window = new GlobalWindow({ url: 'http://localhost/' })
  ;(globalThis as Record<string, unknown>).DOMParser = window.DOMParser
}

const pageHtml: Record<string, string> = {
  index: `
    <section class="sfn-hero sfn-home-hero">
      <div class="sfn-hero__copy"><p class="sfn-kicker">Staffing Solutions by Sarah</p><h1>The right person changes the whole system.</h1><p>Recruitment shaped around real work, sound judgment, and fit.</p><nav class="sfn-actions" aria-label="Start here"><a href="/employers">For employers</a><a href="/candidates">For candidates</a></nav></div>
      <figure class="sfn-hero__media"><img src="${image}" alt="Robotic welding and CNC machining in a manufacturing environment"></figure>
      <i class="sfn-hero__datum" aria-hidden="true"></i>
    </section>
    <section class="sfn-statement"><p class="sfn-kicker">Working context</p><h2>Work is never just a title.</h2><p>Every search sits inside a real operating environment. Role, people, equipment, pace, leadership, and consequence have to line up.</p></section>
    <section class="sfn-field" aria-label="Working environments"><div class="sfn-field__head"><h2>Work has to line up.</h2></div><div class="sfn-field__track"><article><span>01</span><strong>Manufacturing</strong></article><article><span>02</span><strong>Skilled trades</strong></article><article><span>03</span><strong>Construction</strong></article><article><span>04</span><strong>Operations</strong></article></div></section>
    <section class="sfn-threshold"><p>Direct involvement. Accountable search.</p></section>
  `,
  employers: `
    <section class="sfn-hero sfn-plain-hero"><div class="sfn-hero__copy"><p class="sfn-kicker">For employers</p><h1>Build teams that keep work moving.</h1><p>Every search begins inside a real operating environment, not a generic hiring template.</p></div><figure class="sfn-hero__media"><img src="${image}" alt="Industrial manufacturing equipment"></figure><i class="sfn-hero__datum" aria-hidden="true"></i></section>
    <section class="sfn-statement"><p class="sfn-kicker">Search to decision</p><h2>Every search starts inside real work.</h2><p>Manufacturing, skilled trades, construction, engineering, operations, supply chain, leadership, finance, and professional support each require their own context.</p></section>
    <section class="sfn-rig" aria-label="Search process"><article><span>01</span><strong>Brief</strong></article><article><span>02</span><strong>Search</strong></article><article><span>03</span><strong>Shortlist</strong></article><article><span>04</span><strong>Interview</strong></article><article><span>05</span><strong>Onboarding</strong></article><article><span>06</span><strong>Follow-up</strong></article></section>
    <section class="sfn-threshold"><p>Judgment before volume.</p></section>
  `,
  candidates: `
    <section class="sfn-hero sfn-plain-hero"><div class="sfn-hero__copy"><p class="sfn-kicker">For candidates</p><h1>Find work that fits more than a title.</h1><p>Experience has context. The next role should account for environment, craft, and direction.</p></div><figure class="sfn-hero__media"><img src="${image}" alt="Precision manufacturing environment"></figure><i class="sfn-hero__datum" aria-hidden="true"></i></section>
    <section class="sfn-statement"><p class="sfn-kicker">Experience has context</p><h2>What you do is only part of the picture.</h2><p>Good conversations start with real background and the conditions where work can go well.</p></section>
    <section class="sfn-plates" aria-label="Fit considerations"><article><span>01</span><strong>Craft</strong></article><article><span>02</span><strong>Environment</strong></article><article><span>03</span><strong>Next move</strong></article></section>
    <section class="sfn-threshold"><p>No invented role inventory. Real context first.</p></section>
  `,
  process: `
    <section class="sfn-hero sfn-plain-hero"><div class="sfn-hero__copy"><p class="sfn-kicker">Process</p><h1>Good placement is a series of decisions.</h1><p>One connected line from first conversation to retention follow-up.</p></div><figure class="sfn-hero__media"><img src="${image}" alt="Robotic welding and precision manufacturing equipment"></figure><i class="sfn-hero__datum" aria-hidden="true"></i></section>
    <section class="sfn-stages" aria-label="Recruitment process"><article><span>01</span><strong>Deep Dive</strong></article><article><span>02</span><strong>Active Search</strong></article><article><span>03</span><strong>Qualified Shortlist</strong></article><article><span>04</span><strong>Interview Support</strong></article><article><span>05</span><strong>Offer and Onboarding</strong></article><article><span>06</span><strong>Retention Follow-Up</strong></article></section>
    <section class="sfn-threshold"><p>Continuity, not a finish line.</p></section>
  `,
  jobs: `
    <section class="sfn-utility"><p class="sfn-kicker">Open roles</p><h1>Current openings, clearly shown.</h1><p>Only confirmed opportunities belong here.</p></section>
    <section class="sfn-recovery"><h2>Current openings are unavailable.</h2><p>Return to a real route while verified role information is connected.</p><a href="/">Return home</a></section>
  `,
  about: `
    <section class="sfn-hero sfn-plain-hero"><div class="sfn-hero__copy"><p class="sfn-kicker">About Sarah</p><h1>Judgment has to stay close to the work.</h1><p>Direct involvement, context, and clear conversation form the working approach.</p></div><figure class="sfn-hero__media"><img src="${image}" alt="Manufacturing equipment in operation"></figure><i class="sfn-hero__datum" aria-hidden="true"></i></section>
    <section class="sfn-plates" aria-label="Working approach"><article><span>01</span><strong>Judgment</strong></article><article><span>02</span><strong>Context</strong></article><article><span>03</span><strong>Continuity</strong></article></section>
  `,
  contact: `
    <section class="sfn-utility"><p class="sfn-kicker">Contact</p><h1>Start with the real question.</h1><p>A direct conversation is more useful than a generic intake.</p></section>
    <section class="sfn-recovery"><h2>Contact delivery is not configured yet.</h2><p>No false submission state is shown here.</p><a href="/">Return home</a></section>
  `,
  'book-a-call': `
    <section class="sfn-utility"><p class="sfn-kicker">Book a call</p><h1>Make room for the right conversation.</h1><p>Scheduling appears only when a real booking destination is connected.</p></section>
    <section class="sfn-recovery"><h2>Booking is not available yet.</h2><p>No fake calendar is shown here.</p><a href="/contact">Contact</a></section>
  `,
  privacy: `
    <section class="sfn-utility sfn-legal"><p class="sfn-kicker">Privacy</p><h1>Privacy details are being verified.</h1><p>This route remains a clear reading surface until approved policy content is ready.</p></section>
  `,
  accessibility: `
    <section class="sfn-utility sfn-legal"><p class="sfn-kicker">Accessibility</p><h1>Access does not depend on motion.</h1><p>Content, navigation, and recovery remain available without animation.</p></section>
  `,
  'not-found': `
    <section class="sfn-utility"><p class="sfn-kicker">Route not found</p><h1>Find a clear way back.</h1><p>This destination is unavailable.</p></section>
    <section class="sfn-recovery"><h2>Choose a real route.</h2><p>Use Home, Employers, Candidates, or Jobs to continue.</p><nav><a href="/">Home</a><a href="/employers">Employers</a><a href="/candidates">Candidates</a><a href="/jobs">Jobs</a></nav></section>
  `,
}

const css = String.raw`
:root{--sfn-white:#fcfcfb;--sfn-silver:#d7dcda;--sfn-ink:#111514;--sfn-charcoal:#202524;--sfn-red:#cf3d2e;--sfn-sage:#293730}html,body{background:var(--sfn-white)!important;color:var(--sfn-ink)!important}body{overflow-x:clip}.sf-site-footer,footer,.sf-footer{background:var(--sfn-ink)!important;color:#fff!important}.sfn-route{background:var(--sfn-white)}.sfn-hero{position:relative;isolation:isolate;display:grid;grid-template-columns:minmax(0,1fr) minmax(420px,.95fr);min-height:min(760px,82vh);overflow:hidden;background:var(--sfn-ink);color:#fff}.sfn-hero__copy{position:relative;z-index:2;align-self:center;padding:clamp(72px,10vw,150px) clamp(24px,7vw,112px);max-width:760px}.sfn-kicker{margin:0 0 18px;color:var(--sfn-red);font:500 10px/1.3 var(--font-sf-label),monospace;letter-spacing:.17em;text-transform:uppercase}.sfn-hero h1,.sfn-utility h1{margin:0;max-width:9ch;font:500 clamp(50px,7vw,110px)/.9 var(--font-sf-display),sans-serif;letter-spacing:-.07em}.sfn-hero__copy>p:not(.sfn-kicker){max-width:30ch;margin:26px 0 0;color:rgb(255 255 255/.74);font-size:clamp(17px,1.7vw,22px);line-height:1.45}.sfn-hero__media{position:absolute;inset:0;z-index:-1;margin:0}.sfn-hero__media::after{content:'';position:absolute;inset:0;background:linear-gradient(90deg,rgb(17 21 20/.9),rgb(17 21 20/.42) 52%,rgb(17 21 20/.12)),linear-gradient(0deg,rgb(17 21 20/.54),transparent 48%)}.sfn-hero__media img{width:100%;height:100%;object-fit:cover;object-position:center;transform:scale(1.06);will-change:transform}.sfn-hero__datum{position:absolute;z-index:1;left:-12%;right:-12%;bottom:18%;height:1px;background:var(--sfn-red);transform:rotate(-9deg);box-shadow:0 0 20px rgb(207 61 46/.48)}.sfn-actions{display:flex;gap:12px;margin-top:34px}.sfn-actions a,.sfn-recovery a{display:inline-flex;align-items:center;min-height:45px;padding:0 18px;border:1px solid rgb(255 255 255/.5);color:#fff;text-decoration:none;font:500 11px/1 var(--font-sf-label),sans-serif;letter-spacing:.09em;text-transform:uppercase}.sfn-actions a:first-child{background:var(--sfn-red);border-color:var(--sfn-red)}.sfn-statement{position:relative;display:grid;grid-template-columns:minmax(0,1.1fr) minmax(250px,.9fr);gap:clamp(36px,10vw,150px);padding:clamp(76px,12vw,176px) max(24px,calc((100vw - 1240px)/2));background:var(--sfn-white)}.sfn-statement::before{content:'';position:absolute;inset:0;pointer-events:none;background:linear-gradient(90deg,rgb(41 55 48/.08) 1px,transparent 1px) 0 0/min(15vw,180px) 100%}.sfn-statement>*{position:relative}.sfn-statement h2,.sfn-field h2{max-width:9ch;margin:0;font:500 clamp(45px,7vw,102px)/.92 var(--font-sf-display),sans-serif;letter-spacing:-.07em}.sfn-statement>p:last-child{align-self:end;max-width:29ch;margin:0;font-size:clamp(17px,1.7vw,22px);line-height:1.47}.sfn-field{position:relative;overflow:hidden;padding:clamp(72px,9vw,136px) 0;background:var(--sfn-ink);color:#fff}.sfn-field::before{content:'';position:absolute;inset:0;pointer-events:none;background:linear-gradient(120deg,rgb(41 55 48/.65),transparent 45%),linear-gradient(90deg,transparent 49.9%,rgb(255 255 255/.14) 50%,transparent 50.1%)}.sfn-field__head,.sfn-field__track{position:relative;width:min(1240px,calc(100% - 48px));margin-inline:auto}.sfn-field__head{margin-bottom:54px}.sfn-field__track{display:flex;gap:16px;will-change:transform}.sfn-field article{position:relative;flex:0 0 min(32vw,400px);min-height:370px;display:flex;align-items:end;padding:24px;overflow:hidden;border:1px solid rgb(255 255 255/.26);background:linear-gradient(145deg,rgb(255 255 255/.08),rgb(41 55 48/.24))}.sfn-field article::before{content:'';position:absolute;right:-15%;top:-20%;width:78%;aspect-ratio:1;border:1px solid rgb(255 255 255/.25);transform:rotate(35deg)}.sfn-field span,.sfn-rig span,.sfn-plates span,.sfn-stages span{position:absolute;top:20px;left:20px;color:var(--sfn-red);font:500 10px/1 var(--font-sf-label),monospace;letter-spacing:.15em}.sfn-field strong,.sfn-rig strong,.sfn-plates strong,.sfn-stages strong{position:relative;max-width:8ch;font:500 clamp(29px,3vw,48px)/.94 var(--font-sf-display),sans-serif;letter-spacing:-.055em}.sfn-threshold{padding:clamp(72px,11vw,160px) max(24px,calc((100vw - 1240px)/2));background:var(--sfn-white)}.sfn-threshold p{max-width:12ch;margin:0;font:500 clamp(44px,7vw,96px)/.94 var(--font-sf-display),sans-serif;letter-spacing:-.065em}.sfn-rig{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));padding:clamp(72px,9vw,132px) max(24px,calc((100vw - 1240px)/2));background:#f0f3f1}.sfn-rig article{position:relative;min-height:230px;display:flex;align-items:end;padding:22px;border:1px solid rgb(17 21 20/.22);background:linear-gradient(180deg,transparent,rgb(255 255 255/.58))}.sfn-plates{position:relative;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));padding:clamp(76px,10vw,150px) max(24px,calc((100vw - 1240px)/2));background:var(--sfn-white)}.sfn-plates article{position:relative;min-height:380px;display:flex;align-items:end;padding:28px;border:1px solid rgb(17 21 20/.2);background:rgb(252 252 251/.8)}.sfn-plates article:nth-child(2){transform:translateY(54px);background:var(--sfn-ink);color:#fff}.sfn-plates article:nth-child(3){transform:translateY(108px);background:linear-gradient(145deg,rgb(41 55 48/.28),#e9eeeb)}.sfn-stages{position:relative;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));padding:clamp(76px,10vw,150px) max(24px,calc((100vw - 1240px)/2));background:var(--sfn-ink);color:#fff}.sfn-stages::before{content:'';position:absolute;inset:0;pointer-events:none;background:linear-gradient(125deg,rgb(41 55 48/.72),transparent 43%)}.sfn-stages article{position:relative;min-height:270px;display:flex;align-items:end;padding:24px;border:1px solid rgb(255 255 255/.22)}.sfn-utility{position:relative;padding:clamp(130px,19vw,260px) max(24px,calc((100vw - 1080px)/2));background:var(--sfn-ink);color:#fff;overflow:hidden}.sfn-utility::after{content:'';position:absolute;inset:0;pointer-events:none;background:linear-gradient(122deg,rgb(41 55 48/.7),transparent 44%),linear-gradient(90deg,transparent 49.9%,rgb(255 255 255/.13) 50%,transparent 50.1%)}.sfn-utility>*{position:relative;z-index:1}.sfn-utility>p:not(.sfn-kicker){max-width:30ch;margin:26px 0 0;color:rgb(255 255 255/.74);font-size:19px;line-height:1.55}.sfn-recovery{min-height:48vh;padding:clamp(72px,11vw,150px) max(24px,calc((100vw - 1080px)/2));background:var(--sfn-white)}.sfn-recovery h2{max-width:11ch;margin:0;border-left:2px solid var(--sfn-red);padding-left:clamp(22px,4vw,56px);font:500 clamp(40px,6vw,80px)/.94 var(--font-sf-display),sans-serif;letter-spacing:-.065em}.sfn-recovery p{max-width:34ch;margin:27px 0}.sfn-recovery a{margin:4px 10px 0 0;border-color:var(--sfn-ink);color:var(--sfn-ink)}.sfn-recovery nav{display:flex;flex-wrap:wrap;gap:8px}@media(max-width:768px){.sfn-hero{min-height:620px;grid-template-columns:1fr}.sfn-hero__copy{padding:96px 24px 88px}.sfn-hero h1,.sfn-utility h1{font-size:clamp(48px,14vw,72px)}.sfn-statement{grid-template-columns:1fr;padding-inline:20px}.sfn-field__head,.sfn-field__track{width:min(100% - 40px,1240px)}.sfn-field__track{overflow-x:auto;scroll-snap-type:x mandatory;padding-bottom:9px}.sfn-field article{flex-basis:min(77vw,320px);min-height:310px;scroll-snap-align:start}.sfn-rig{grid-template-columns:repeat(2,minmax(0,1fr));padding-inline:20px}.sfn-rig article{min-height:160px}.sfn-plates,.sfn-stages{grid-template-columns:1fr;padding-inline:20px}.sfn-plates article{min-height:250px}.sfn-plates article:nth-child(2),.sfn-plates article:nth-child(3){transform:none}}@media(prefers-reduced-motion:reduce){.sfn-hero__media img,.sfn-plates article{transform:none!important;transition:none!important;animation:none!important}}
`

const motion = String.raw`
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
gsap.registerPlugin(ScrollTrigger)
function init() {
  window.__sfNativeMotion?.revert?.()
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
  if (reduce.matches) return
  const ctx = gsap.context(() => {
    document.querySelectorAll('.sfn-hero').forEach((hero) => {
      const image = hero.querySelector('.sfn-hero__media img')
      if (image) gsap.to(image, { xPercent: -5, yPercent: 4, scale: 1.13, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: .7 } })
    })
    gsap.utils.toArray('.sfn-statement, .sfn-threshold, .sfn-utility, .sfn-recovery').forEach((section) => gsap.from(section.children, { y: 28, opacity: 0, stagger: .1, duration: .75, ease: 'power3.out', scrollTrigger: { trigger: section, start: 'top 76%', once: true } }))
    gsap.utils.toArray('.sfn-plates article, .sfn-stages article, .sfn-rig article').forEach((item) => gsap.from(item, { y: 28, opacity: 0, duration: .65, ease: 'power3.out', scrollTrigger: { trigger: item, start: 'top 84%', once: true } }))
    const field = document.querySelector('.sfn-field')
    const track = field?.querySelector('.sfn-field__track')
    if (field && track && window.innerWidth > 768) {
      const distance = () => Math.max(0, track.scrollWidth - field.clientWidth + 42)
      gsap.to(track, { x: () => -distance(), ease: 'none', scrollTrigger: { trigger: field, start: 'top top', end: () => '+=' + Math.max(820, distance() + 500), pin: true, scrub: .8, invalidateOnRefresh: true, anticipatePin: 1 } })
    }
  }, document.body)
  window.__sfNativeMotion = ctx
  ScrollTrigger.refresh()
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true })
else init()
`

function record(value: unknown): RecordLike { return value && typeof value === 'object' && !Array.isArray(value) ? value as RecordLike : {} }
function upsertFile(files: RecordLike[], path: string, type: 'style' | 'script', content: string) {
  const existing = files.find((file) => file.path === path)
  if (existing) { existing.type = type; existing.content = content; existing.updatedAt = now; return String(existing.id) }
  const id = `sfn-${type}-${now}`
  files.push({ id, path, type, content, createdAt: now, updatedAt: now })
  return id
}
function rebuildPage(cellsJson: string, html: string, styleRules: RecordLike) {
  const cells = record(JSON.parse(cellsJson))
  const body = record(cells.body)
  const oldNodes = record(body.nodes)
  const bodyRoot = record(oldNodes[String(body.rootNodeId)])
  const mainId = String((bodyRoot.children as string[])[0])
  const main = record(oldNodes[mainId])
  if (!mainId || main.moduleId !== 'base.container') throw new Error('Expected a native main container')
  const fragment = importHtml(html)
  const indexed = indexStyleRulesByName(styleRules as any)
  for (const node of Object.values(fragment.nodes) as RecordLike[]) node.classIds = linkImportedClassNames(node.classIds as string[] | undefined, styleRules as any, indexed)
  main.children = fragment.rootIds
  const nodes: RecordLike = { [String(body.rootNodeId)]: bodyRoot, [mainId]: main, ...fragment.nodes }
  bodyRoot.children = [mainId]
  bodyRoot.parentId = null
  main.parentId = String(body.rootNodeId)
  for (const node of Object.values(nodes) as RecordLike[]) for (const childId of (node.children as string[] | undefined) ?? []) if (nodes[childId]) nodes[childId].parentId = node.id
  body.nodes = nodes
  cells.body = body
  return JSON.stringify(cells)
}

const siteRow = db.query('SELECT settings_json, seq FROM site WHERE id = ?').get('default') as { settings_json: string; seq: number } | null
if (!siteRow) throw new Error('Missing private draft')
const stored = record(JSON.parse(siteRow.settings_json))
const site = record(stored.site)
const packageJson = record(site.packageJson)
const dependencies = record(packageJson.dependencies)
dependencies.gsap = '^3.13.0'
packageJson.dependencies = dependencies
packageJson.devDependencies = record(packageJson.devDependencies)
const dependencyLock = await resolveSiteDependencyLock({ dependencies: dependencies as Record<string, string>, devDependencies: packageJson.devDependencies as Record<string, string> })
await ensureRuntimeDependencyCache(dependencyLock)

const files = Array.isArray(site.files) ? site.files as RecordLike[] : []
const styleId = upsertFile(files, 'src/styles/sf-native-pages.css', 'style', css)
const scriptId = upsertFile(files, 'src/scripts/sf-native-motion.js', 'script', motion)
const runtime = record(site.runtime)
const styles = record(runtime.styles)
const scripts = record(runtime.scripts)
for (const file of files) {
  const path = String(file.path ?? '')
  if (path.startsWith('src/styles/sf-') && path !== 'src/styles/sf-native-pages.css' && styles[String(file.id)]) styles[String(file.id)] = { ...record(styles[String(file.id)]), enabled: false }
  if (path.startsWith('src/scripts/sf-') && path !== 'src/scripts/sf-native-motion.js' && scripts[String(file.id)]) scripts[String(file.id)] = { ...record(scripts[String(file.id)]), enabled: false }
}
styles[styleId] = { enabled: true, runInCanvas: true, placement: 'head-end', scope: { type: 'all-pages' }, priority: 200 }
scripts[scriptId] = { enabled: true, runInCanvas: true, format: 'module', placement: 'body-end', timing: 'dom-ready', scope: { type: 'all-pages' }, priority: 200 }
runtime.styles = styles
runtime.scripts = scripts
runtime.dependencyLock = dependencyLock
site.files = files
site.runtime = runtime
site.packageJson = packageJson
const tokens = site.settings?.framework?.colors?.tokens
const palette: Record<string, string> = { 'sf-bone':'#FCFCFB','sf-fog':'#F1F3F2','sf-mineral':'#D7DCDA','sf-taupe':'#646B68','sf-graphite':'#202524','sf-deep':'#111514','sf-metal':'#C6CDCA','sf-signal':'#CF3D2E','sf-sage':'#293730' }
if (Array.isArray(tokens)) for (const token of tokens) if (palette[String(token.slug)]) { token.lightValue = palette[String(token.slug)]; token.darkValue = palette[String(token.slug)]; token.updatedAt = now }
site.updatedAt = now
stored.site = site

const pages = db.query('SELECT id, slug, cells_json FROM data_rows WHERE table_id = ?').all('pages') as { id: string; slug: string; cells_json: string }[]
const targetPages = pages.filter((page) => pageHtml[page.slug])
const nextSeq = Math.max(Number(siteRow.seq) || 0, Number(db.query('SELECT MAX(seq) AS seq FROM data_rows').get()?.seq) || 0) + 1
const stamp = new Date().toISOString()
// `rebuildPage` links imported class names into `site.styleRules`; finish that
// mutation before serializing the site record or the new node class ids dangle.
const rebuiltPages = targetPages.map((page) => ({ page, cellsJson: rebuildPage(page.cells_json, pageHtml[page.slug], site.styleRules) }))
db.transaction(() => {
  db.query('UPDATE site SET settings_json = ?, updated_at = ?, seq = ? WHERE id = ?').run(JSON.stringify(stored), stamp, nextSeq, 'default')
  for (const { page, cellsJson } of rebuiltPages) db.query('UPDATE data_rows SET cells_json = ?, updated_at = ?, seq = ? WHERE id = ?').run(cellsJson, stamp, nextSeq, page.id)
})()
console.log(JSON.stringify({ ok: true, seq: nextSeq, nativePages: targetPages.map((page) => page.slug), styleId, scriptId }, null, 2))
