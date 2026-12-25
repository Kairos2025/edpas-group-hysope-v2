import { useEffect, useState, type ReactNode } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Globe, Menu, ShoppingBag, X } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { BRAND_ASSETS, SITE, whatsappUrl } from '../data/site'
import { CartDrawer } from './CartDrawer'

export function Layout({ children }: { children: ReactNode }) {
  const { lang, toggleLang, cartCount, isCartOpen, openCart, toast } = useApp()
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    setMobileOpen(false)
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [location.pathname])

  useEffect(() => {
    document.body.style.overflow = mobileOpen || isCartOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen, isCartOpen])

  const navItems = [
    { to: '/', label: lang === 'fr' ? 'Accueil' : 'Home' },
    { to: '/produits', label: lang === 'fr' ? 'Nos produits' : 'Products' },
    { to: '/services', label: lang === 'fr' ? 'Nos services' : 'Services' },
    { to: '/histoire', label: lang === 'fr' ? 'Notre histoire' : 'Our Story' },
    { to: '/contact', label: lang === 'fr' ? 'Contact' : 'Contact' },
  ]

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      {/* Subtle corporate utility bar (desktop & tablet) */}
      <div className="hidden border-b border-white/10 bg-[#07120c] text-[11px] text-[#C3D3DC] md:block">
        <div className="mx-auto flex h-8 max-w-6xl items-center justify-between px-6">
          <span>{SITE.adresse}</span>
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#6EE60A]" />
              {lang === 'fr' ? 'Réponse rapide sous 24h' : 'Fast response within 24h'}
            </span>
            <a
              href={`tel:${SITE.telephone.replace(/ /g, '')}`}
              className="font-semibold text-white hover:text-[#6EE60A] transition-colors"
            >
              {SITE.telephone}
            </a>
          </div>
        </div>
      </div>

      {/* Dark botanical sticky navbar so the official white/silver HYSOPE S.A.S logo shines */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0A1A12]/95 text-white backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-4 sm:h-[72px] sm:px-6">
          <Link to="/" className="flex items-center gap-2 shrink-0" aria-label={SITE.brand}>
            <img
              src={BRAND_ASSETS.logo}
              alt="HYSOPE S.A.S"
              className="h-9 w-auto object-contain sm:h-11"
            />
          </Link>

          <nav className="hidden items-center gap-6 lg:flex">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `text-sm font-semibold transition-colors ${
                    isActive
                      ? 'text-[#6EE60A] underline decoration-[#6EE60A] decoration-2 underline-offset-8'
                      : 'text-[#C3D3DC] hover:text-white'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={toggleLang}
              className="inline-flex h-10 items-center gap-1 rounded-full border border-white/20 bg-white/5 px-2.5 text-xs font-semibold uppercase tracking-wider text-[#C3D3DC] transition active:scale-95 hover:border-[#6EE60A] hover:text-white cursor-pointer sm:h-9 sm:px-3"
              aria-label="Toggle language"
            >
              <Globe className="h-3.5 w-3.5 text-[#6EE60A]" />
              {lang === 'fr' ? 'EN' : 'FR'}
            </button>

            <button
              type="button"
              onClick={openCart}
              className="relative inline-flex h-10 items-center gap-1.5 rounded-full border border-white/20 bg-white/5 px-3 text-xs font-semibold text-white transition active:scale-95 hover:border-[#6EE60A] cursor-pointer sm:h-9"
              aria-label={lang === 'fr' ? 'Ouvrir le panier' : 'Open cart'}
            >
              <ShoppingBag className="h-4 w-4 text-[#6EE60A]" />
              <span className="hidden sm:inline">{lang === 'fr' ? 'Panier' : 'Cart'}</span>
              {cartCount > 0 && (
                <span className="grid h-5 min-w-5 place-items-center rounded-full bg-[#6EE60A] px-1 text-[11px] font-bold text-[#0A1A12]">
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
              className="grid h-10 w-10 place-items-center rounded-full border border-white/20 bg-white/5 text-white transition active:scale-95 lg:hidden cursor-pointer"
              aria-label="Menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Full-height smooth mobile menu overlay */}
        {mobileOpen && (
          <div className="fixed inset-x-0 top-16 bottom-0 z-50 flex flex-col justify-between overflow-y-auto border-t border-white/10 bg-[#0A1A12] px-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-6 lg:hidden">
            <nav className="flex flex-col divide-y divide-white/10">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `flex items-center justify-between py-4 font-display text-2xl transition active:opacity-75 ${
                      isActive ? 'text-[#6EE60A]' : 'text-white/90'
                    }`
                  }
                >
                  {item.label}
                  <span aria-hidden="true" className="font-sans text-base text-[#669933]">↗</span>
                </NavLink>
              ))}
            </nav>

            <div className="mt-8 space-y-4 border-t border-white/10 pt-6">
              <a
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-sun w-full !py-3.5"
              >
                {lang === 'fr' ? 'Commander sur WhatsApp' : 'Order on WhatsApp'}
              </a>
              <div className="text-center text-sm text-[#C3D3DC]">
                <p>{SITE.adresse}</p>
                <a href={`tel:${SITE.telephone.replace(/ /g, '')}`} className="mt-1 inline-block font-semibold text-white">
                  {SITE.telephone}
                </a>
              </div>
            </div>
          </div>
        )}
      </header>

      <main className="flex-1">{children}</main>

      {/* Official ink-dark footer featuring full HYSOPE S.A.S logo */}
      <footer className="bg-[#0A1A12] text-white">
        <div className="stripe h-1.5" />
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:grid-cols-2 sm:px-6 sm:py-14 lg:grid-cols-3">
          <div>
            <img
              src={BRAND_ASSETS.logo}
              alt="HYSOPE S.A.S"
              className="h-14 w-auto object-contain"
            />
            <p className="mt-4 text-sm leading-relaxed text-[#C3D3DC]">
              {lang === 'fr'
                ? 'Un groupe congolais : agroalimentaire, sous-traitance de main-d’œuvre et fourniture de biens à Kinshasa.'
                : 'A Congolese group: food & beverages, workforce outsourcing, and general supply services in Kinshasa.'}
            </p>
            <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#669933]/60 bg-[#17430A]/50 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-[#6EE60A]">
              <img src={BRAND_ASSETS.mark} alt="" className="h-4 w-4 object-contain" />
              {SITE.legal}
            </div>
          </div>

          <div className="flex flex-col gap-2.5 text-sm text-[#C3D3DC]">
            {navItems.map((item) => (
              <Link key={item.to} to={item.to} className="w-fit hover:text-[#6EE60A] transition-colors">
                {item.label}
              </Link>
            ))}
          </div>

          <div className="space-y-1.5 text-sm text-[#C3D3DC]">
            <p>{SITE.adresse}</p>
            <p>
              <a href={`tel:${SITE.telephone.replace(/ /g, '')}`} className="text-white hover:text-[#6EE60A]">
                {SITE.telephone}
              </a>
            </p>
            <p>
              <a
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#6EE60A] underline hover:text-white"
              >
                {lang === 'fr' ? 'Commander sur WhatsApp' : 'Order on WhatsApp'}
              </a>
            </p>
            <ul className="flex flex-wrap gap-2.5 pt-4">
              {SITE.reseaux.map((r) => (
                <li key={r.nom}>
                  <span className="inline-block rounded-full border border-white/25 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-white/85">
                    {r.nom}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="border-t border-white/10 py-5 text-center text-xs text-[#C3D3DC]/70">
          © {new Date().getFullYear()} {SITE.brand} —{' '}
          {lang === 'fr' ? 'Tous droits réservés.' : 'All rights reserved.'}
        </p>
      </footer>

      {/* Floating WhatsApp CTA (hidden when drawer/menu is open, and hidden on mobile product detail where sticky bar lives) */}
      {!mobileOpen && !isCartOpen && (
        <a
          href={whatsappUrl()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp"
          className={`fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 z-40 items-center gap-2 rounded-full bg-[#25D366] px-3.5 py-2.5 text-xs font-semibold text-white shadow-xl transition active:scale-95 hover:scale-105 hover:brightness-105 sm:bottom-5 sm:right-5 sm:px-4 sm:py-3 sm:text-sm ${
            location.pathname.startsWith('/produits/') ? 'hidden lg:inline-flex' : 'inline-flex'
          }`}
        >
          <span className="h-2 w-2 rounded-full bg-white animate-pulse sm:h-2.5 sm:w-2.5" />
          WhatsApp
        </a>
      )}

      {/* Toast notification */}
      {toast && (
        <div className="fixed bottom-[max(4.5rem,calc(env(safe-area-inset-bottom)+3.75rem))] left-1/2 z-[90] flex w-[max-content] max-w-[90vw] -translate-x-1/2 items-center gap-2 rounded-full border border-[#6EE60A]/40 bg-[#0A1A12] px-4 py-2.5 text-xs font-medium text-white shadow-xl sm:bottom-20 sm:px-5 sm:text-sm">
          <img src={BRAND_ASSETS.mark} alt="" className="h-4 w-4 shrink-0 object-contain" />
          <span className="truncate">{toast}</span>
        </div>
      )}

      <CartDrawer />
    </div>
  )
}
