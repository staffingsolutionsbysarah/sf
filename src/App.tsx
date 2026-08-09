import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import logo from '../ss-logo-3d/logo.svg'
import { MobileNavSheet } from './components/MobileNavSheet'
import {
  FOOTER_ROUTE_KEYS,
  PRIMARY_ROUTE_KEYS,
  SITE_ROUTES,
  normalisePathname,
  routeFromPathname,
  type RouteKey,
} from './site-routes'

gsap.registerPlugin(ScrollTrigger, useGSAP)

const INTRO_SEEN_KEY = 'staffing-solutions-intro-seen-v2'

const HOME_CHAPTERS = [
  { id: 'home-hero', label: 'Match' },
  { id: 'home-decision', label: 'The work' },
  { id: 'home-pathways', label: 'Paths' },
  { id: 'home-process', label: 'Process' },
  { id: 'home-closing', label: 'Start' },
] as const

type RouteAction = { label: string; route: RouteKey }

type PageContent = {
  label: string
  title: string
  body: string
  detail?: readonly string[]
  actions?: readonly RouteAction[]
}

const PAGE_CONTENT: Partial<Record<RouteKey, PageContent>> = {
  employers: {
    label: 'Employers',
    title: 'Build the business. We’ll find the people it depends on.',
    body: 'The work begins with the operating context, the role, and the decision that needs to hold after someone starts.',
    detail: ['Understand the role', 'Search with intent', 'Shortlist with evidence', 'Support the decision'],
    actions: [{ label: 'Start a conversation', route: 'unavailable' }],
  },
  candidates: {
    label: 'Candidates',
    title: 'Your capability comes first.',
    body: 'The right move accounts for the work, the environment, and the conditions that make it sustainable—not just a title.',
    actions: [
      { label: 'View open roles', route: 'jobs' },
      { label: 'Start a conversation', route: 'unavailable' },
    ],
  },
  process: {
    label: 'Process',
    title: 'Understand. Search. Shortlist. Place.',
    body: 'One connected evidence-and-decision line, carried through the moment a role becomes real work.',
    detail: ['Deep dive', 'Active search', 'Qualified shortlist', 'Interview support', 'Offer and onboarding', 'Retention follow-up'],
  },
  about: {
    label: 'About Sarah',
    title: 'Direct involvement, not agency theatre.',
    body: 'Biography, experience markers, and external profile details remain deliberately absent until their source is verified.',
    actions: [{ label: 'Book a call when available', route: 'book' }],
  },
  book: {
    label: 'Book a call',
    title: 'Choose the conversation.',
    body: 'A booking destination is not displayed until its source and behaviour are verified.',
    actions: [{ label: 'Return home', route: 'home' }],
  },
  contact: {
    label: 'Contact Sarah',
    title: 'The right conversation starts with the right context.',
    body: 'No email address, form, social profile, or external continuation is shown until it is verified.',
    actions: [{ label: 'Return home', route: 'home' }],
  },
  privacy: {
    label: 'Privacy',
    title: 'Privacy content is awaiting approval.',
    body: 'This private draft does not present legal or data-handling copy before it is verified.',
  },
  accessibility: {
    label: 'Accessibility',
    title: 'Accessibility is a build requirement.',
    body: 'This draft supports readable document order, reduced motion, and reduced transparency. Approved policy text is still required before release.',
  },
  unavailable: {
    label: 'Verification required',
    title: 'This destination is not connected yet.',
    body: 'No external continuation has been assumed. It will be enabled only after its source and behaviour are verified.',
    actions: [{ label: 'Return home', route: 'home' }],
  },
  notFound: {
    label: 'Not found',
    title: 'This route is not available.',
    body: 'Use one of the verified local routes below. No redirect has been assumed.',
    actions: [{ label: 'Return home', route: 'home' }],
  },
}

function didSeeIntro() {
  try {
    return window.sessionStorage.getItem(INTRO_SEEN_KEY) === '1'
  } catch {
    return false
  }
}

function rememberIntro() {
  try {
    window.sessionStorage.setItem(INTRO_SEEN_KEY, '1')
  } catch {
    // Session storage is optional for the experience.
  }
}

function canNavigate(event: MouseEvent<HTMLAnchorElement>) {
  return !(
    event.defaultPrevented ||
    event.button !== 0 ||
    event.metaKey ||
    event.altKey ||
    event.ctrlKey ||
    event.shiftKey
  )
}

function Mark({ inverted = false }: { inverted?: boolean }) {
  return <img className={inverted ? 'brand-mark brand-mark--inverted' : 'brand-mark'} src={logo} alt="" />
}

function SiteLink({
  route,
  onNavigate,
  children,
  className,
}: {
  route: RouteKey
  onNavigate: (route: RouteKey) => void
  children: ReactNode
  className?: string
}) {
  return (
    <a
      className={className}
      href={SITE_ROUTES[route].path}
      onClick={(event) => {
        if (!canNavigate(event)) return
        event.preventDefault()
        onNavigate(route)
      }}
    >
      {children}
    </a>
  )
}

function Header({ activeRoute, onNavigate, docked = true }: { activeRoute: RouteKey; onNavigate: (route: RouteKey) => void; docked?: boolean }) {
  return (
    <header className={docked ? 'site-header is-docked' : 'site-header'}>
      <nav className="site-nav" aria-label="Primary navigation">
        <SiteLink route="home" onNavigate={onNavigate} className="brand-lockup">
          <Mark />
          <span>Staffing Solutions<br />by Sarah</span>
        </SiteLink>
        <div className="site-nav__links">
          {PRIMARY_ROUTE_KEYS.map((route) => (
            <SiteLink key={route} route={route} onNavigate={onNavigate} className={activeRoute === route ? 'is-current' : undefined}>
              {SITE_ROUTES[route].label}
            </SiteLink>
          ))}
          <SiteLink route="book" onNavigate={onNavigate} className="site-nav__call">Book a call</SiteLink>
        </div>
        <MobileNavSheet activeRoute={activeRoute} onNavigate={onNavigate} />
      </nav>
    </header>
  )
}

function Footer({ onNavigate }: { onNavigate: (route: RouteKey) => void }) {
  return (
    <footer className="site-footer">
      <div className="site-footer__top">
        <SiteLink route="home" onNavigate={onNavigate} className="site-footer__brand">
          <Mark inverted />
          <span>Staffing Solutions<br />by Sarah</span>
        </SiteLink>
        <nav className="site-footer__links" aria-label="Footer navigation">
          {FOOTER_ROUTE_KEYS.map((route) => <SiteLink key={route} route={route} onNavigate={onNavigate}>{SITE_ROUTES[route].label}</SiteLink>)}
        </nav>
      </div>
      <div className="site-footer__rule" />
      <div className="site-footer__bottom">
        <span>Ontario-first, Canada-wide</span>
        <span>Legal business and copyright details require verification.</span>
      </div>
    </footer>
  )
}

function Intro({ complete, onSkip }: { complete: boolean; onSkip: () => void }) {
  if (complete) return null
  return (
    <div className="intro" aria-label="Staffing Solutions introduction">
      <div className="intro__field" aria-hidden="true">
        <span className="intro__line intro__line--one" />
        <span className="intro__line intro__line--two" />
        <span className="intro__orb intro__orb--one" />
        <span className="intro__orb intro__orb--two" />
      </div>
      <p className="intro__search">Searching for fit</p>
      <p className="intro__match">Match found.</p>
      <button type="button" className="intro__skip" onClick={onSkip}>Skip intro</button>
    </div>
  )
}

function SpatialHero({ onNavigate }: { onNavigate: (route: RouteKey) => void }) {
  const root = useRef<HTMLElement>(null)
  const [introComplete, setIntroComplete] = useState(didSeeIntro)

  const finishIntro = () => {
    rememberIntro()
    setIntroComplete(true)
  }

  useEffect(() => {
    if (introComplete) return
    const timer = window.setTimeout(finishIntro, 2600)
    return () => window.clearTimeout(timer)
  }, [introComplete])

  useGSAP(() => {
    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.to('[data-plane="far"]', {
        xPercent: -9,
        yPercent: -5,
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom bottom', scrub: 1.1 },
      })
      gsap.to('[data-plane="mid"]', {
        xPercent: 7,
        yPercent: -12,
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom bottom', scrub: 0.8 },
      })
      gsap.to('[data-plane="near"]', {
        xPercent: -13,
        yPercent: -18,
        rotate: -2,
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom bottom', scrub: 0.55 },
      })
      gsap.set('[data-reveal]', { autoAlpha: 1 })
      gsap.from('[data-reveal]', {
        autoAlpha: 0,
        y: 26,
        duration: 0.56,
        ease: 'power3.out',
        stagger: 0.08,
      })
    })
    return () => media.revert()
  }, { scope: root, dependencies: [introComplete], revertOnUpdate: true })

  return (
    <>
      <Intro complete={introComplete} onSkip={finishIntro} />
      <section id="home-hero" ref={root} className={introComplete ? 'hero is-ready' : 'hero'} aria-labelledby="home-title">
        <Header activeRoute="home" onNavigate={onNavigate} docked={introComplete} />
        <div className="hero__world" aria-hidden="true">
          <div className="world-grid" data-plane="far" />
          <div className="world-frame world-frame--one" data-plane="mid" />
          <div className="world-frame world-frame--two" data-plane="mid" />
          <div className="world-route world-route--one" data-plane="near" />
          <div className="world-route world-route--two" data-plane="near" />
          <span className="world-node world-node--one" data-plane="near" />
          <span className="world-node world-node--two" data-plane="near" />
          <div className="world-mark" data-plane="far"><Mark /></div>
        </div>
        <div className="hero-copy">
          <p className="hero-copy__match" data-reveal>Match found.</p>
          <h1 id="home-title" data-reveal>The right person changes the whole system<span>.</span></h1>
          <p className="hero-copy__body" data-reveal>Recruitment judgment for the people and industries that keep Ontario moving.</p>
          <div className="hero-copy__actions" data-reveal>
            <SiteLink route="employers" onNavigate={onNavigate} className="action-link action-link--primary">For employers <i aria-hidden="true">↗</i></SiteLink>
            <SiteLink route="candidates" onNavigate={onNavigate} className="action-link">For candidates <i aria-hidden="true">↗</i></SiteLink>
          </div>
        </div>
        <div className="sector-rail" aria-label="Industries served">
          {['Manufacturing', 'Skilled trades', 'Construction', 'Engineering', 'Operations', 'Supply chain', 'Accounting / finance', 'Professional support'].map((sector) => <span key={sector}>{sector}</span>)}
        </div>
      </section>
    </>
  )
}

function ScrollChapterRail({
  activeChapter,
  onChapterSelect,
}: {
  activeChapter: string
  onChapterSelect: (id: string) => void
}) {
  return (
    <nav className="chapter-rail" aria-label="Page chapters">
      {HOME_CHAPTERS.map((chapter, index) => (
        <button
          key={chapter.id}
          type="button"
          className={activeChapter === chapter.id ? 'is-active' : undefined}
          aria-current={activeChapter === chapter.id ? 'step' : undefined}
          onClick={() => onChapterSelect(chapter.id)}
        >
          <span>{String(index + 1).padStart(2, '0')}</span>
          {chapter.label}
        </button>
      ))}
    </nav>
  )
}

function Home({ onNavigate }: { onNavigate: (route: RouteKey) => void }) {
  const root = useRef<HTMLElement>(null)
  const [activeChapter, setActiveChapter] = useState<(typeof HOME_CHAPTERS)[number]['id']>('home-hero')

  useGSAP(() => {
    const media = gsap.matchMedia()
    media.add('(min-width: 961px) and (prefers-reduced-motion: no-preference)', () => {
      HOME_CHAPTERS.forEach(({ id }) => {
        ScrollTrigger.create({
          trigger: `#${id}`,
          start: 'top center',
          end: 'bottom center',
          onEnter: () => setActiveChapter(id),
          onEnterBack: () => setActiveChapter(id),
        })
      })
    })
    return () => media.revert()
  }, { scope: root })

  const selectChapter = (id: string) => {
    const target = document.getElementById(id)
    if (!target) return
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' })
    setActiveChapter(id as (typeof HOME_CHAPTERS)[number]['id'])
  }

  return (
    <main ref={root}>
      <ScrollChapterRail activeChapter={activeChapter} onChapterSelect={selectChapter} />
      <SpatialHero onNavigate={onNavigate} />
      <section id="home-decision" className="decision-section" aria-labelledby="decision-title">
        <div className="decision-section__lead">
          <p className="section-index">01 — The work</p>
          <h2 id="decision-title">A placement is not a handoff. It changes what an operation can do next.</h2>
        </div>
        <div className="decision-field" aria-hidden="true">
          <div className="decision-field__axis" />
          <div className="decision-field__shape decision-field__shape--one" />
          <div className="decision-field__shape decision-field__shape--two" />
          <div className="decision-field__signal" />
        </div>
      </section>
      <section id="home-pathways" className="pathways" aria-label="Employer and candidate pathways">
        <SiteLink route="employers" onNavigate={onNavigate} className="pathway pathway--employer">
          <span>01</span><strong>Employers</strong><p>Build the business. We’ll find the people it depends on.</p><i aria-hidden="true">↗</i>
        </SiteLink>
        <SiteLink route="candidates" onNavigate={onNavigate} className="pathway pathway--candidate">
          <span>02</span><strong>Candidates</strong><p>Your capability comes first.</p><i aria-hidden="true">↗</i>
        </SiteLink>
      </section>
      <section id="home-process" className="process-strip" aria-labelledby="process-title">
        <div><p className="section-index">02 — The process</p><h2 id="process-title">Understand. Search. Shortlist. Place.</h2></div>
        <ol>
          {['Deep dive', 'Active search', 'Qualified shortlist', 'Interview support', 'Offer and onboarding', 'Retention follow-up'].map((step, index) => <li key={step}><span>{String(index + 1).padStart(2, '0')}</span>{step}</li>)}
        </ol>
      </section>
      <section id="home-closing" className="home-closing">
        <div className="home-closing__mark"><Mark /></div>
        <div><p className="section-index">03 — Start with what matters</p><h2>Find work. Find talent.</h2></div>
        <div className="home-closing__actions">
          <SiteLink route="candidates" onNavigate={onNavigate} className="action-link">Find work <i aria-hidden="true">↗</i></SiteLink>
          <SiteLink route="employers" onNavigate={onNavigate} className="action-link action-link--primary">Find talent <i aria-hidden="true">↗</i></SiteLink>
        </div>
      </section>
      <Footer onNavigate={onNavigate} />
    </main>
  )
}

function RoutePage({ route, onNavigate }: { route: RouteKey; onNavigate: (route: RouteKey) => void }) {
  const content: PageContent = route === 'jobs'
    ? {
        label: 'Jobs',
        title: 'Live roles are not loaded in this private draft.',
        body: 'No role, compensation, search result, or external continuation is shown until the job source and return behaviour are verified.',
        actions: [{ label: 'Return to candidates', route: 'candidates' }],
      }
    : PAGE_CONTENT[route] ?? PAGE_CONTENT.notFound!

  return (
    <div className="route-shell">
      <Header activeRoute={route} onNavigate={onNavigate} />
      <main className="route-page" id="main-content" aria-labelledby="route-title">
        <div className="route-page__world" aria-hidden="true"><span /><span /><span /></div>
        <section className="route-page__content">
          <p className="section-index">{content.label}</p>
          <h1 id="route-title" tabIndex={-1} data-route-title>{content.title}</h1>
          <p className="route-page__body">{content.body}</p>
          {content.detail ? <ol className="route-page__detail">{content.detail.map((item, index) => <li key={item}><span>{String(index + 1).padStart(2, '0')}</span>{item}</li>)}</ol> : null}
          {content.actions ? <div className="route-page__actions">{content.actions.map((action, index) => <SiteLink key={action.label} route={action.route} onNavigate={onNavigate} className={index === 0 ? 'action-link action-link--primary' : 'action-link'}>{action.label} <i aria-hidden="true">↗</i></SiteLink>)}</div> : null}
        </section>
      </main>
      <Footer onNavigate={onNavigate} />
    </div>
  )
}

export default function App() {
  const [route, setRoute] = useState<RouteKey>(() => routeFromPathname(window.location.pathname))

  useEffect(() => {
    const onPopState = () => setRoute(routeFromPathname(window.location.pathname))
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  useEffect(() => {
    if (route === 'home') return
    window.scrollTo({ top: 0, behavior: 'auto' })
    const frame = window.requestAnimationFrame(() => document.querySelector<HTMLElement>('[data-route-title]')?.focus())
    return () => window.cancelAnimationFrame(frame)
  }, [route])

  const navigate = (nextRoute: RouteKey) => {
    const nextPath = SITE_ROUTES[nextRoute].path
    if (normalisePathname(window.location.pathname) !== nextPath) window.history.pushState({}, '', nextPath)
    setRoute(nextRoute)
  }

  return route === 'home' ? <Home onNavigate={navigate} /> : <RoutePage route={route} onNavigate={navigate} />
}
