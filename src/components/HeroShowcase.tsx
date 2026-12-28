import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { BRAND_ASSETS, SITE } from '../data/site'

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
      <div
        className="rise relative"
        style={{ animationDelay: '0.18s' }}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        {/* Main enlarged interactive showcase frame */}
        <div className="group relative overflow-hidden rounded-3xl border border-[#6EE60A]/30 bg-[#0A1A12] shadow-[0_24px_70px_-20px_rgba(0,0,0,0.65)]">
          <div className="relative aspect-[4/3] w-full sm:aspect-[16/11] lg:aspect-[5/4] xl:aspect-[16/11]">
            {SLIDES.map((slide, idx) => (
              <img
                key={slide.id}
                src={slide.image}
                alt={slide.title[lang]}
                className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ease-out ${
                  idx === active
                    ? 'scale-100 opacity-100 group-hover:scale-[1.04]'
                    : 'pointer-events-none scale-105 opacity-0'
                }`}
              />
            ))}

            {/* Soft dark gradient scrim for crisp legibility */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A1A12]/90 via-[#0A1A12]/20 to-transparent" />

            {/* Top controls: counter + zoom button */}
            <div className="absolute inset-x-4 top-4 flex items-center justify-between">
              <span className="rounded-full border border-white/20 bg-[#0A1A12]/70 px-3 py-1 text-[11px] font-semibold tracking-wider text-[#6EE60A] backdrop-blur-md">
                {String(active + 1).padStart(2, '0')} / {String(SLIDES.length).padStart(2, '0')}
              </span>
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                aria-label={lang === 'fr' ? 'Agrandir l’image' : 'Expand image'}
                className="grid h-9 w-9 place-items-center rounded-full border border-white/20 bg-[#0A1A12]/70 text-white backdrop-blur-md transition hover:border-[#6EE60A] hover:text-[#6EE60A] cursor-pointer"
              >
                <Maximize2 className="h-4 w-4" />
              </button>
            </div>

            {/* Prev / Next arrows */}
            <button
              type="button"
              onClick={prev}
              aria-label="Previous"
              className="absolute left-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-white/20 bg-[#0A1A12]/65 text-white backdrop-blur-md transition hover:border-[#6EE60A] hover:text-[#6EE60A] active:scale-95 sm:opacity-0 sm:group-hover:opacity-100 cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next"
              className="absolute right-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-white/20 bg-[#0A1A12]/65 text-white backdrop-blur-md transition hover:border-[#6EE60A] hover:text-[#6EE60A] active:scale-95 sm:opacity-0 sm:group-hover:opacity-100 cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" />
            </button>

            {/* Bottom caption & link */}
            <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3 sm:inset-x-5 sm:bottom-5">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#6EE60A]">
                  {current.tag[lang]}
                </p>
                <p className="mt-1 font-display text-lg font-medium leading-tight text-white sm:text-2xl">
                  {current.title[lang]}
                </p>
              </div>
              <Link
                to={current.to}
                className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#6EE60A] text-[#0A1A12] shadow-lg transition hover:scale-105"
                aria-label={current.title[lang]}
              >
                <ArrowUpRight className="h-5 w-5" />
              </Link>
            </div>
          </div>
        </div>

        {/* Interactive slide indicator + compact brand stats strip */}
        <div className="mt-4 flex flex-col gap-3 rounded-2xl border border-white/15 bg-[#0A1A12]/80 px-4 py-3.5 backdrop-blur-sm sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center justify-center gap-2 sm:justify-start">
            <img src={BRAND_ASSETS.logo} alt="HYSOPE S.A.S" className="mr-2 h-8 w-auto object-contain" />
            <div className="flex items-center gap-1.5">
              {SLIDES.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setActive(idx)}
                  aria-label={s.title[lang]}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    idx === active
                      ? 'w-7 bg-[#6EE60A]'
                      : 'w-2 bg-white/30 hover:bg-white/60'
                  }`}
                />
              ))}
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4 border-t border-white/10 pt-2.5 text-center sm:border-t-0 sm:pt-0">
            <div>
              <p className="font-display text-lg font-semibold text-[#6EE60A]">3</p>
              <p className="text-[10px] uppercase tracking-wider text-[#C3D3DC]">
                {lang === 'fr' ? 'Pôles' : 'Divisions'}
              </p>
            </div>
            <div>
              <p className="font-display text-lg font-semibold text-[#6EE60A]">4</p>
              <p className="text-[10px] uppercase tracking-wider text-[#C3D3DC]">
                {lang === 'fr' ? 'Produits' : 'Products'}
              </p>
            </div>
            <div>
              <p className="font-display text-lg font-semibold text-[#6EE60A]">24h</p>
              <p className="text-[10px] uppercase tracking-wider text-[#C3D3DC]">
                {lang === 'fr' ? 'Réponse' : 'Response'}
              </p>
            </div>
          </div>
        </div>
      </div>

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
