import { useEffect, useState, type ReactNode } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import {
  Briefcase,
  Globe,
  Home,
  Menu,
  MessageCircle,
  ShoppingBag,
  Sparkles,
  X,
  Phone,
  MapPin,
} from 'lucide-react'
import { useApp } from '../context/AppContext'
import { BRAND_ASSETS, SITE, whatsappUrl } from '../data/site'
import { CartDrawer } from './CartDrawer'

export function Layout({ children }: { children: ReactNode }) {
  const { lang, setLang, toggleLang, cartCount, isCartOpen, openCart, toast } = useApp()
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()
  const isProductDetail = location.pathname.startsWith('/produits/')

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
    { to: '/', label: lang === 'fr' ? 'Accueil' : 'Home', short: lang === 'fr' ? 'Accueil' : 'Home', icon: Home },
    { to: '/produits', label: lang === 'fr' ? 'Nos produits' : 'Products', short: lang === 'fr' ? 'Produits' : 'Shop', icon: ShoppingBag },
    { to: '/services', label: lang === 'fr' ? 'Nos services' : 'Services', short: lang === 'fr' ? 'Services' : 'Services', icon: Briefcase },
    { to: '/histoire', label: lang === 'fr' ? 'Notre histoire' : 'Our Story', short: lang === 'fr' ? 'Histoire' : 'Story', icon: Sparkles },
    { to: '/contact', label: lang === 'fr' ? 'Contact' : 'Contact', short: 'Contact', icon: MessageCircle },
  ]

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      {/* Subtle corporate utility bar (tablet & desktop only — zero clutter on mobile) */}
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
              className="font-semibold text-white transition-colors hover:text-[#6EE60A]"
            >
              {SITE.telephone}
            </a>
          </div>
        </div>
      </div>

      {/* Minimal, Human-Interface-crafted sticky header */}
      <header className="sticky top-0 z-50 border-b border-white/[0.08] bg-[#0A1A12]/88 text-white backdrop-blur-xl">
        <div className="mx-auto flex h-[60px] max-w-6xl items-center justify-between px-4 sm:h-[72px] sm:px-6">
          {/* Clean, unobstructed brand identity */}
          <Link
            to="/"
            className="flex shrink-0 items-center py-1 transition-opacity active:opacity-75"
            aria-label={SITE.brand}
          >
            <img
              src={BRAND_ASSETS.logo}
              alt="HYSOPE S.A.S"
              className="h-9 w-auto object-contain sm:h-11"
            />
          </Link>

          {/* Desktop navigation */}
          <nav className="hidden items-center gap-7 lg:flex">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `text-sm font-medium tracking-wide transition-colors ${
                    isActive
                      ? 'text-[#6EE60A]'
                      : 'text-[#C3D3DC] hover:text-white'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Right actions — calm, uncluttered, 44x44px touch targets on mobile */}
          <div className="flex items-center gap-1 sm:gap-2">
            {/* Desktop language toggle */}
            <button
              type="button"
              onClick={toggleLang}
              className="hidden h-9 items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-3 text-xs font-semibold uppercase tracking-wider text-[#C3D3DC] transition hover:border-[#6EE60A] hover:text-white lg:inline-flex cursor-pointer"
              aria-label="Toggle language"
            >
              <Globe className="h-3.5 w-3.5 text-[#6EE60A]" />
              {lang === 'fr' ? 'EN' : 'FR'}
            </button>

            {/* Cart button — always 44x44px minimum on mobile */}
            <button
              type="button"
              onClick={openCart}
              className="relative inline-flex h-11 min-w-11 items-center justify-center gap-1.5 rounded-full text-white transition active:scale-95 hover:bg-white/10 lg:h-9 lg:min-w-0 lg:border lg:border-white/15 lg:bg-white/[0.04] lg:px-3.5 lg:text-xs lg:font-semibold lg:hover:border-[#6EE60A] cursor-pointer"
              aria-label={lang === 'fr' ? 'Ouvrir le panier' : 'Open cart'}
            >
              <ShoppingBag className="h-5 w-5 text-white lg:h-4 lg:w-4 lg:text-[#6EE60A]" />
              <span className="hidden lg:inline">{lang === 'fr' ? 'Panier' : 'Cart'}</span>
              {cartCount > 0 && (
                <span className="absolute right-1.5 top-1.5 grid h-4.5 min-w-4.5 place-items-center rounded-full bg-[#6EE60A] px-1 text-[10px] font-bold text-[#0A1A12] shadow-sm lg:static lg:h-5 lg:min-w-5 lg:text-[11px]">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Desktop primary CTA */}
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-sun hidden !px-4 !py-2 !text-xs lg:inline-flex"
            >
              {lang === 'fr' ? 'Commander' : 'Order'}
            </a>

            {/* Mobile minimal menu button — 44x44px target, borderless ghost */}
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className="grid h-11 w-11 place-items-center rounded-full text-white transition active:scale-95 hover:bg-white/10 lg:hidden cursor-pointer"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Calm, spacious mobile sheet menu */}
        {mobileOpen && (
          <div className="fixed inset-x-0 top-[60px] bottom-0 z-50 flex flex-col justify-between overflow-y-auto bg-[#0A1A12]/98 px-6 pb-[max(2rem,env(safe-area-inset-bottom))] pt-8 backdrop-blur-2xl sm:top-[72px] lg:hidden">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#6EE60A]/80">
                {lang === 'fr' ? 'Navigation' : 'Navigate'}
              </p>
              <nav className="mt-4 flex flex-col divide-y divide-white/10">
                {navItems.map((item) => {
                  const Icon = item.icon
                  return (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      end={item.to === '/'}
                      className={({ isActive }) =>
                        `flex min-h-[56px] items-center justify-between py-3 transition active:opacity-70 ${
                          isActive ? 'text-[#6EE60A]' : 'text-white/90'
                        }`
                      }
                    >
                      <span className="flex items-center gap-3.5 font-display text-2xl font-normal">
                        <Icon className="h-5 w-5 opacity-75" />
                        {item.label}
                      </span>
                      <span aria-hidden="true" className="text-sm text-white/40">→</span>
                    </NavLink>
                  )
                })}
              </nav>

              {/* Segmented FR / EN control (Apple HIG style) */}
              <div className="mt-8">
                <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#C3D3DC]/70">
                  {lang === 'fr' ? 'Langue' : 'Language'}
                </p>
                <div className="mt-3 grid grid-cols-2 rounded-full border border-white/15 bg-white/[0.04] p-1">
                  <button
                    type="button"
                    onClick={() => setLang('fr')}
                    className={`h-10 rounded-full text-xs font-semibold uppercase tracking-wider transition cursor-pointer ${
                      lang === 'fr'
                        ? 'bg-[#6EE60A] text-[#0A1A12] shadow-sm'
                        : 'text-[#C3D3DC]'
                    }`}
                  >
                    Français
                  </button>
                  <button
                    type="button"
                    onClick={() => setLang('en')}
                    className={`h-10 rounded-full text-xs font-semibold uppercase tracking-wider transition cursor-pointer ${
                      lang === 'en'
                        ? 'bg-[#6EE60A] text-[#0A1A12] shadow-sm'
                        : 'text-[#C3D3DC]'
                    }`}
                  >
                    English
                  </button>
                </div>
              </div>
            </div>

            <div className="mt-10 space-y-4 border-t border-white/10 pt-6">
              <a
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-sun w-full !py-4"
              >
                <MessageCircle className="h-4 w-4" />
                {lang === 'fr' ? 'Commander sur WhatsApp' : 'Order on WhatsApp'}
              </a>
              <div className="space-y-1.5 text-center text-xs text-[#C3D3DC]">
                <p className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-[#669933]" />
                  {SITE.adresse}
                </p>
                <div>
                  <a
                    href={`tel:${SITE.telephone.replace(/ /g, '')}`}
                    className="inline-flex items-center gap-1.5 font-semibold text-white"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#6EE60A]" />
                    {SITE.telephone}
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Main content with safe bottom clearance for mobile tab bar */}
      <main className={`flex-1 ${isProductDetail ? 'pb-0' : 'pb-[76px] lg:pb-0'}`}>
        {children}
      </main>

      {/* Official ink-dark footer featuring full HYSOPE S.A.S logo */}
      <footer className={`bg-[#0A1A12] text-white ${isProductDetail ? 'pb-20 lg:pb-0' : 'pb-[72px] lg:pb-0'}`}>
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
                ? 'Un groupe congolais : fourniture de biens, sous-traitance de main-d’œuvre et agroalimentaire à Kinshasa.'
                : 'A Congolese group: general supplies, workforce outsourcing, and food & beverages in Kinshasa.'}
            </p>
            <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#669933]/60 bg-[#17430A]/50 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-[#6EE60A]">
              <img src={BRAND_ASSETS.mark} alt="" className="h-4 w-4 object-contain" />
              {SITE.legal}
            </div>
          </div>

          <div className="flex flex-col gap-2.5 text-sm text-[#C3D3DC]">
            {navItems.map((item) => (
              <Link key={item.to} to={item.to} className="w-fit transition-colors hover:text-[#6EE60A]">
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

      {/* Ergonomic Mobile Bottom Tab Bar (Thumb-zone navigation, Apple HIG inspired) */}
      {!mobileOpen && !isCartOpen && !isProductDetail && (
        <nav
          aria-label="Mobile navigation"
          className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-[#0A1A12]/92 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl lg:hidden"
        >
          <div className="mx-auto grid h-16 max-w-lg grid-cols-5">
            {navItems.map((item) => {
              const Icon = item.icon
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `relative flex flex-col items-center justify-center gap-1 text-[10px] font-medium transition active:scale-95 ${
                      isActive ? 'text-[#6EE60A]' : 'text-[#C3D3DC]/75'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {isActive && (
                        <span className="absolute top-0 h-[2px] w-7 rounded-full bg-[#6EE60A]" />
                      )}
                      <Icon className="h-[20px] w-[20px]" strokeWidth={isActive ? 2.4 : 1.75} />
                      <span className="leading-none">{item.short}</span>
                    </>
                  )}
                </NavLink>
              )
            })}
          </div>
        </nav>
      )}

      {/* Desktop floating WhatsApp CTA (mobile uses clean bottom tab bar / product buy bar) */}
      {!mobileOpen && !isCartOpen && (
        <a
          href={whatsappUrl()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp"
          className="fixed bottom-5 right-5 z-40 hidden items-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-sm font-semibold text-white shadow-xl transition hover:scale-105 hover:brightness-105 lg:inline-flex"
        >
          <span className="h-2.5 w-2.5 rounded-full bg-white animate-pulse" />
          WhatsApp
        </a>
      )}

      {/* Toast notification positioned cleanly above mobile tab bar */}
      {toast && (
        <div className="fixed bottom-[max(5.25rem,calc(env(safe-area-inset-bottom)+4.75rem))] left-1/2 z-[90] flex w-[max-content] max-w-[90vw] -translate-x-1/2 items-center gap-2 rounded-full border border-[#6EE60A]/40 bg-[#0A1A12] px-4 py-2.5 text-xs font-medium text-white shadow-xl lg:bottom-20 lg:px-5 lg:text-sm">
          <img src={BRAND_ASSETS.mark} alt="" className="h-4 w-4 shrink-0 object-contain" />
          <span className="truncate">{toast}</span>
        </div>
      )}

      <CartDrawer />
    </div>
  )
}
