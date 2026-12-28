import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { SITE, whatsappUrl } from '../data/site'

interface Slide {
  id: string
  image: string
  tag: Record<'fr' | 'en', string>
  title: Record<'fr' | 'en', string>
  to: string
}

const SLIDES: Slide[] = [
  {
    id: 'fournitures',
    image: SITE.fournituresHeroImage,
    tag: { fr: '01 · Fournitures', en: '01 · Supplies' },
    title: { fr: 'Fournitures & Approvisionnement', en: 'General Supplies & Procurement' },
    to: '/services',
  },
  {
    id: 'bureau',
    image: SITE.fournituresBureauImage,
    tag: { fr: 'Bureau & Tech', en: 'Office & Tech' },
    title: { fr: 'Espaces & équipements corporate', en: 'Corporate workspaces & gear' },
    to: '/services',
  },
  {
    id: 'evenementiel',
    image: '/images/protocole-etat.jpg',
    tag: { fr: '02 · Protocole VIP', en: '02 · VIP Protocol' },
    title: { fr: 'Protocole Événementiel', en: 'Event Protocol' },
    to: '/services',
  },
  {
    id: 'etat',
    image: SITE.protocoleImage,
    tag: { fr: '02 · Officiel', en: '02 · Official' },
    title: { fr: 'Protocole d’État', en: 'State Protocol' },
    to: '/services',
  },
  {
    id: 'maintenance',
    image: '/images/fournitures-epi.jpg',
    tag: { fr: '02 · Technique', en: '02 · Technical' },
    title: { fr: 'Maintenance & Multiservices', en: 'Technical Maintenance' },
    to: '/services',
  },
  {
    id: 'agro',
    image: SITE.heroImage,
    tag: { fr: '03 · Agroalimentaire', en: '03 · Food & Bev' },
    title: { fr: 'Gamme naturelle Made in DRC', en: 'Natural range Made in DRC' },
    to: '/produits',
  },
]

export function HeroShowcase() {
  const { lang } = useApp()
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const [lightboxOpen, setLightboxOpen] = useState(false)

  const current = SLIDES[active]

  useEffect(() => {
    if (paused || lightboxOpen) return
    const id = window.setInterval(() => {
      setActive((prev) => (prev + 1) % SLIDES.length)
    }, 5200)
    return () => window.clearInterval(id)
  }, [paused, lightboxOpen])

  useEffect(() => {
    if (!lightboxOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false)
      if (e.key === 'ArrowRight') setActive((p) => (p + 1) % SLIDES.length)
      if (e.key === 'ArrowLeft') setActive((p) => (p - 1 + SLIDES.length) % SLIDES.length)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [lightboxOpen])

  const prev = () => setActive((p) => (p - 1 + SLIDES.length) % SLIDES.length)
  const next = () => setActive((p) => (p + 1) % SLIDES.length)

  return (
    <>
      <section
        className="group relative flex min-h-[calc(100svh-60px)] w-full flex-col justify-end overflow-hidden bg-[#0A1A12] text-white sm:min-h-[calc(100svh-72px)]"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        {/* Full-bleed edge-to-edge background carousel */}
        <div className="absolute inset-0">
          {SLIDES.map((slide, idx) => (
            <img
              key={slide.id}
              src={slide.image}
              alt={slide.title[lang]}
              className={`absolute inset-0 h-full w-full object-cover transition-all duration-1000 ease-out ${
                idx === active ? 'scale-100 opacity-100' : 'pointer-events-none scale-105 opacity-0'
              }`}
            />
          ))}
          {/* Refined dark botanical gradient scrim for crisp legibility */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A1A12] via-[#0A1A12]/55 to-[#0A1A12]/25" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0A1A12]/80 via-[#0A1A12]/30 to-transparent" />
        </div>

        {/* Top-right subtle controls: slide counter + fullscreen lightbox */}
        <div className="absolute inset-x-4 top-4 z-20 mx-auto flex max-w-7xl items-center justify-end gap-2 sm:inset-x-6 sm:top-6">
          <span className="rounded-full border border-white/20 bg-[#0A1A12]/60 px-3 py-1.5 text-[11px] font-semibold tracking-wider text-[#6EE60A] backdrop-blur-md">
            {String(active + 1).padStart(2, '0')} / {String(SLIDES.length).padStart(2, '0')}
          </span>
          <button
            type="button"
            onClick={() => setLightboxOpen(true)}
            aria-label={lang === 'fr' ? 'Agrandir l’image' : 'Expand image'}
            className="grid h-9 w-9 place-items-center rounded-full border border-white/20 bg-[#0A1A12]/60 text-white backdrop-blur-md transition hover:border-[#6EE60A] hover:text-[#6EE60A] cursor-pointer"
          >
            <Maximize2 className="h-4 w-4" />
          </button>
        </div>

        {/* Prev / Next arrows on edges (hidden on tiny phones to keep headline unobstructed) */}
        <button
          type="button"
          onClick={prev}
          aria-label="Previous"
          className="absolute left-3 top-1/2 z-20 hidden h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-white/20 bg-[#0A1A12]/55 text-white backdrop-blur-md transition hover:border-[#6EE60A] hover:text-[#6EE60A] active:scale-95 sm:left-5 sm:grid sm:opacity-0 sm:group-hover:opacity-100 cursor-pointer"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={next}
          aria-label="Next"
          className="absolute right-3 top-1/2 z-20 hidden h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-white/20 bg-[#0A1A12]/55 text-white backdrop-blur-md transition hover:border-[#6EE60A] hover:text-[#6EE60A] active:scale-95 sm:right-5 sm:grid sm:opacity-0 sm:group-hover:opacity-100 cursor-pointer"
        >
          <ChevronRight className="h-5 w-5" />
        </button>

        {/* Foreground hero content anchored cleanly above the bottom edge */}
        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-8 pt-20 sm:px-6 sm:pb-12 sm:pt-24 lg:pb-14">
          <div className="grid gap-6 sm:gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
            <div className="max-w-3xl">
              <h1
                className="rise font-display text-[clamp(1.95rem,6.5vw,4.5rem)] font-medium leading-[1.06] tracking-tight"
                style={{ animationDelay: '0.06s' }}
              >
                {lang === 'fr'
                  ? 'Un groupe, plusieurs activités. À vos côtés au quotidien.'
                  : 'One group, multiple activities. By your side every day.'}
              </h1>
              <p
                className="rise mt-5 max-w-xl text-base leading-relaxed text-[#E2ECEF] sm:text-lg"
                style={{ animationDelay: '0.14s' }}
              >
                {lang === 'fr'
                  ? 'À Kinshasa, HYSOPE S.A.S est votre partenaire de référence en fourniture de biens, sous-traitance (protocoles événementiel & d’État, maintenance) et agroalimentaire.'
                  : 'In Kinshasa, HYSOPE S.A.S is your trusted partner for general supplies & procurement, workforce solutions (event & state protocol, maintenance), and food & beverages.'}
              </p>
              <div
                className="rise mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap"
                style={{ animationDelay: '0.22s' }}
              >
                <a
                  href={whatsappUrl('Bonjour HYSOPE S.A.S, je souhaite un devis pour Fournitures et autres.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-sun w-full sm:w-auto"
                >
                  {lang === 'fr' ? 'Demander un devis' : 'Request a quote'}
                </a>
                <Link to="/services" className="btn-ghost w-full bg-[#0A1A12]/40 backdrop-blur-sm sm:w-auto">
                  {lang === 'fr' ? 'Nos services' : 'Our services'}
                </Link>
              </div>
            </div>

            {/* Active slide card + clickable pill controls */}
            <div className="rise flex flex-col gap-3 lg:items-end" style={{ animationDelay: '0.24s' }}>
              <Link
                to={current.to}
                className="flex w-full items-center justify-between gap-4 rounded-2xl border border-white/20 bg-[#0A1A12]/75 p-3.5 backdrop-blur-md transition hover:border-[#6EE60A]/70 sm:max-w-sm sm:p-4"
              >
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#6EE60A]">
                    {current.tag[lang]}
                  </p>
                  <p className="mt-1 font-display text-lg font-medium text-white">
                    {current.title[lang]}
                  </p>
                </div>
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#6EE60A] text-[#0A1A12]">
                  <ArrowUpRight className="h-5 w-5" />
                </span>
              </Link>

              <div className="flex items-center gap-1.5 px-1">
                {SLIDES.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setActive(idx)}
                    aria-label={s.title[lang]}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      idx === active ? 'w-8 bg-[#6EE60A]' : 'w-2 bg-white/40 hover:bg-white/75'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Fullscreen interactive lightbox */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[120] flex items-center justify-center bg-[#07120c]/95 p-4 backdrop-blur-xl sm:p-8"
          onClick={() => setLightboxOpen(false)}
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            aria-label="Close"
            className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full border border-white/20 bg-white/10 text-white hover:border-[#6EE60A] hover:text-[#6EE60A] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              prev()
            }}
            aria-label="Previous"
            className="absolute left-3 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-white/20 bg-white/10 text-white hover:border-[#6EE60A] hover:text-[#6EE60A] sm:left-6 cursor-pointer"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>

          <div
            className="relative max-h-[88vh] max-w-5xl overflow-hidden rounded-2xl border border-white/15 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={current.image}
              alt={current.title[lang]}
              className="max-h-[78vh] w-auto object-contain"
            />
            <div className="flex items-center justify-between gap-4 bg-[#0A1A12] px-5 py-3.5 text-white">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-widest text-[#6EE60A]">
                  {current.tag[lang]}
                </p>
                <p className="font-display text-lg">{current.title[lang]}</p>
              </div>
              <Link
                to={current.to}
                onClick={() => setLightboxOpen(false)}
                className="btn-sun !py-2 !px-4 !text-xs shrink-0"
              >
                {lang === 'fr' ? 'Voir' : 'Explore'}
              </Link>
            </div>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              next()
            }}
            aria-label="Next"
            className="absolute right-3 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-white/20 bg-white/10 text-white hover:border-[#6EE60A] hover:text-[#6EE60A] sm:right-6 cursor-pointer"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </div>
      )}
    </>
  )
}
