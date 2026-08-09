import { useState } from 'react'
import { MenuIcon, XIcon } from 'lucide-react'
import { Dialog as SheetPrimitive } from 'radix-ui'
import { SITE_ROUTES, type RouteKey } from '../site-routes'

const MOBILE_ROUTES: readonly RouteKey[] = [
  'employers',
  'candidates',
  'jobs',
  'process',
  'about',
  'book',
  'contact',
]

export function MobileNavSheet({
  activeRoute,
  onNavigate,
}: {
  activeRoute: RouteKey
  onNavigate: (route: RouteKey) => void
}) {
  const [open, setOpen] = useState(false)

  const selectRoute = (route: RouteKey) => {
    setOpen(false)
    onNavigate(route)
  }

  return (
    <SheetPrimitive.Root open={open} onOpenChange={setOpen}>
      <SheetPrimitive.Trigger asChild>
        <button className="mobile-nav-trigger" type="button" aria-label="Open navigation">
          <MenuIcon aria-hidden="true" />
          <span>Menu</span>
        </button>
      </SheetPrimitive.Trigger>
      <SheetPrimitive.Portal>
        <SheetPrimitive.Overlay className="mobile-sheet__overlay" />
        <SheetPrimitive.Content className="mobile-sheet" aria-describedby={undefined}>
          <div className="mobile-sheet__top">
            <SheetPrimitive.Title>Navigate</SheetPrimitive.Title>
            <SheetPrimitive.Close asChild>
              <button className="mobile-sheet__close" type="button" aria-label="Close navigation">
                <XIcon aria-hidden="true" />
              </button>
            </SheetPrimitive.Close>
          </div>
          <nav className="mobile-sheet__links" aria-label="Mobile navigation">
            {MOBILE_ROUTES.map((route, index) => (
              <button
                key={route}
                type="button"
                className={route === activeRoute ? 'is-current' : undefined}
                aria-current={route === activeRoute ? 'page' : undefined}
                onClick={() => selectRoute(route)}
              >
                <span>{String(index + 1).padStart(2, '0')}</span>
                {SITE_ROUTES[route].label}
                <i aria-hidden="true">↗</i>
              </button>
            ))}
          </nav>
          <p className="mobile-sheet__note">Ontario-first, Canada-wide</p>
        </SheetPrimitive.Content>
      </SheetPrimitive.Portal>
    </SheetPrimitive.Root>
  )
}
