import { useEffect, useState, type ReactNode } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Globe, Menu, ShoppingBag, X } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { BRAND_ASSETS, SITE, whatsappUrl } from '../data/site'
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
      {/* Dark botanical sticky navbar so the official white/silver HYSOPE S.A.S logo shines */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0A1A12]/95 text-white backdrop-blur-md">
        <div className="mx-auto flex h-18 max-w-6xl items-center justify-between px-5">
          <Link to="/" className="flex items-center gap-3 shrink-0" aria-label={SITE.brand}>
            <img
              src={BRAND_ASSETS.logo}
              alt="HYSOPE S.A.S"
              className="h-11 w-auto object-contain"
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

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleLang}
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-white/20 bg-white/5 px-3 text-xs font-semibold uppercase tracking-wider text-[#C3D3DC] hover:border-[#6EE60A] hover:text-white cursor-pointer"
              aria-label="Toggle language"
            >
              <Globe className="h-3.5 w-3.5 text-[#6EE60A]" />
              {lang === 'fr' ? 'EN' : 'FR'}
            </button>

            <button
              type="button"
              onClick={openCart}
              className="relative inline-flex h-9 items-center gap-1.5 rounded-full border border-white/20 bg-white/5 px-3 text-xs font-semibold text-white hover:border-[#6EE60A] cursor-pointer"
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
              className="grid h-9 w-9 place-items-center rounded-full border border-white/20 bg-white/5 text-white lg:hidden cursor-pointer"
              aria-label="Menu"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="border-t border-white/10 bg-[#0A1A12] px-5 py-5 lg:hidden">
            <nav className="flex flex-col gap-2">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `rounded-lg px-3 py-2.5 text-base font-semibold ${
                      isActive ? 'bg-[#17430A] text-[#6EE60A]' : 'text-[#C3D3DC]'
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
                className="btn-sun mt-3 w-full"
              >
                {lang === 'fr' ? 'Commander sur WhatsApp' : 'Order on WhatsApp'}
              </a>
            </nav>
          </div>
        )}
      </header>

      <main className="flex-1">{children}</main>

      {/* Official ink-dark footer featuring full HYSOPE S.A.S logo */}
      <footer className="bg-[#0A1A12] text-white">
        <div className="stripe h-1.5" />
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-3">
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
        <div className="fixed bottom-20 left-1/2 z-[90] flex -translate-x-1/2 items-center gap-2 rounded-full border border-[#6EE60A]/40 bg-[#0A1A12] px-5 py-2.5 text-sm font-medium text-white shadow-xl">
          <img src={BRAND_ASSETS.mark} alt="" className="h-4 w-4 object-contain" />
          {toast}
        </div>
      )}

      <CartDrawer />
    </div>
  )
}
