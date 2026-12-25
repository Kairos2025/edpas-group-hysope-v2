import { useEffect, useState, type ReactNode } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Globe, Menu, ShoppingBag, X } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { SITE, whatsappUrl } from '../data/site'
import { CartDrawer } from './CartDrawer'

export function Layout({ children }: { children: ReactNode }) {
  const { lang, toggleLang, cartCount, openCart, toast } = useApp()
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    setMobileOpen(false)
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [location.pathname])

  const navItems = [
    { to: '/', label: lang === 'fr' ? 'Accueil' : 'Home' },
    { to: '/produits', label: lang === 'fr' ? 'Nos produits' : 'Products' },
    { to: '/services', label: lang === 'fr' ? 'Nos services' : 'Services' },
    { to: '/histoire', label: lang === 'fr' ? 'Notre histoire' : 'Our Story' },
    { to: '/contact', label: lang === 'fr' ? 'Contact' : 'Contact' },
  ]

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      {/* Top sticky navbar */}
      <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
          <Link
            to="/"
            className="flex items-center gap-2.5 font-display text-2xl font-semibold tracking-tight text-primary"
          >
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-primary text-sun shadow-sm">
              H
            </span>
            <span className="flex items-baseline gap-1.5">
              {SITE.brand}
              <span className="rounded bg-sun/35 px-1.5 py-0.5 font-sans text-[10px] font-bold uppercase tracking-wider text-primary">
                v{SITE.version}
              </span>
            </span>
          </Link>

          <nav className="hidden items-center gap-6 lg:flex">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `text-sm font-semibold transition-colors ${
                    isActive ? 'text-primary underline decoration-sun decoration-2 underline-offset-8' : 'text-foreground/75 hover:text-primary'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleLang}
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-border bg-card px-3 text-xs font-semibold uppercase tracking-wider text-primary hover:bg-secondary cursor-pointer"
              aria-label="Toggle language"
            >
              <Globe className="h-3.5 w-3.5" />
              {lang === 'fr' ? 'EN' : 'FR'}
            </button>

            <button
              type="button"
              onClick={openCart}
              className="relative inline-flex h-9 items-center gap-1.5 rounded-full border border-border bg-card px-3 text-xs font-semibold text-primary hover:bg-secondary cursor-pointer"
              aria-label={lang === 'fr' ? 'Ouvrir le panier' : 'Open cart'}
            >
              <ShoppingBag className="h-4 w-4" />
              <span className="hidden sm:inline">{lang === 'fr' ? 'Panier' : 'Cart'}</span>
              {cartCount > 0 && (
                <span className="grid h-5 min-w-5 place-items-center rounded-full bg-orange px-1 text-[11px] font-bold text-primary-foreground">
                  {cartCount}
                </span>
              )}
            </button>

            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-sun hidden !py-2 !px-4 !text-xs sm:inline-flex"
            >
              {lang === 'fr' ? 'Commander' : 'Order'}
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className="grid h-9 w-9 place-items-center rounded-full border border-border bg-card lg:hidden cursor-pointer"
              aria-label="Menu"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="border-t border-border bg-card px-5 py-5 lg:hidden">
            <nav className="flex flex-col gap-3">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `rounded-lg px-3 py-2 text-base font-semibold ${
                      isActive ? 'bg-secondary text-primary' : 'text-foreground/80'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <a
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-sun mt-2 w-full"
              >
                {lang === 'fr' ? 'Commander sur WhatsApp' : 'Order on WhatsApp'}
              </a>
            </nav>
          </div>
        )}
      </header>

      <main className="flex-1">{children}</main>

      {/* Footer */}
      <footer className="bg-primary text-primary-foreground">
        <div className="stripe h-2" />
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-3">
          <div>
            <p className="font-display text-3xl font-semibold text-sun">{SITE.brand}</p>
            <p className="mt-3 text-sm leading-relaxed opacity-85">
              {lang === 'fr'
                ? 'Un groupe congolais : agroalimentaire, sous-traitance de main-d’œuvre et fourniture de biens à Kinshasa.'
                : 'A Congolese group: food & beverages, workforce outsourcing, and general supply services in Kinshasa.'}
            </p>
            <p className="mt-4 inline-block rounded-full border border-primary-foreground/20 px-3 py-1 text-[11px] uppercase tracking-widest text-sun/90">
              {SITE.legal} · v{SITE.version}
            </p>
          </div>

          <div className="flex flex-col gap-2.5 text-sm">
            {navItems.map((item) => (
              <Link key={item.to} to={item.to} className="w-fit hover:text-sun transition-colors">
                {item.label}
              </Link>
            ))}
          </div>

          <div className="space-y-1.5 text-sm opacity-90">
            <p>{SITE.adresse}</p>
            <p>
              <a href={`tel:${SITE.telephone.replace(/ /g, '')}`} className="hover:text-sun">
                {SITE.telephone}
              </a>
            </p>
            <p>
              <a
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-sun"
              >
                {lang === 'fr' ? 'Commander sur WhatsApp' : 'Order on WhatsApp'}
              </a>
            </p>
            <ul className="flex flex-wrap gap-2.5 pt-4">
              {SITE.reseaux.map((r) => (
                <li key={r.nom}>
                  <span className="inline-block rounded-full border border-primary-foreground/30 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-wider">
                    {r.nom}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="border-t border-primary-foreground/15 py-5 text-center text-xs opacity-75">
          © {new Date().getFullYear()} {SITE.brand} —{' '}
          {lang === 'fr' ? 'Tous droits réservés.' : 'All rights reserved.'}
        </p>
      </footer>

      {/* Floating WhatsApp CTA */}
      <a
        href={whatsappUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp"
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-sm font-semibold text-white shadow-xl transition hover:scale-105 hover:brightness-105"
      >
        <span className="h-2.5 w-2.5 rounded-full bg-white animate-pulse" />
        WhatsApp
      </a>

      {/* Toast notification */}
      {toast && (
        <div className="fixed bottom-20 left-1/2 z-[90] -translate-x-1/2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground shadow-xl">
          {toast}
        </div>
      )}

      <CartDrawer />
    </div>
  )
}
