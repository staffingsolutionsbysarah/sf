export const SITE_ROUTES = {
  home: { path: '/', label: 'Home' },
  employers: { path: '/employers', label: 'Employers' },
  candidates: { path: '/candidates', label: 'Candidates' },
  jobs: { path: '/jobs', label: 'Jobs' },
  process: { path: '/process', label: 'Process' },
  about: { path: '/about', label: 'About Sarah' },
  book: { path: '/book-a-call', label: 'Book a Call' },
  contact: { path: '/contact', label: 'Contact Sarah' },
  privacy: { path: '/privacy', label: 'Privacy' },
  accessibility: { path: '/accessibility', label: 'Accessibility' },
  unavailable: { path: '/unavailable', label: 'Unavailable destination' },
  notFound: { path: '/not-found', label: 'Not found' },
} as const

export type RouteKey = keyof typeof SITE_ROUTES

export const PRIMARY_ROUTE_KEYS = [
  'employers',
  'candidates',
  'jobs',
  'process',
  'about',
] as const satisfies readonly RouteKey[]

export const FOOTER_ROUTE_KEYS = [
  'employers',
  'candidates',
  'jobs',
  'about',
  'book',
  'contact',
  'privacy',
  'accessibility',
] as const satisfies readonly RouteKey[]

export function normalisePathname(pathname: string) {
  const trimmed = pathname.replace(/\/+$/, '')
  return trimmed || '/'
}

export function routeFromPathname(pathname: string): RouteKey {
  const normalised = normalisePathname(pathname)
  const matchedRoute = (Object.keys(SITE_ROUTES) as RouteKey[]).find(
    (key) => SITE_ROUTES[key].path === normalised,
  )

  return matchedRoute ?? 'notFound'
}
