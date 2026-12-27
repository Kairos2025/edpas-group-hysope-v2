import type { Lang } from '../data/site'

interface PartnerLogoProps {
  lang: Lang
  variant?: 'dark' | 'light'
}

export function PartnerLogoGrid({ lang, variant = 'light' }: PartnerLogoProps) {
  const isDark = variant === 'dark'

  const cardClass = isDark
    ? 'group flex flex-col items-center justify-center gap-2.5 rounded-2xl border border-white/15 bg-white/[0.04] px-5 py-6 text-center transition hover:border-[#6EE60A]/50 hover:bg-white/[0.07]'
    : 'group flex flex-col items-center justify-center gap-2.5 rounded-2xl border border-border bg-card px-5 py-6 text-center shadow-xs transition hover:border-[#669933]/60 hover:shadow-md'

  const titleClass = isDark
    ? 'text-sm font-semibold tracking-wide text-white'
    : 'text-sm font-semibold tracking-wide text-[#0A1A12]'

  const subClass = isDark
    ? 'text-[10px] font-medium uppercase tracking-[0.2em] text-[#C3D3DC]/70'
    : 'text-[10px] font-medium uppercase tracking-[0.2em] text-muted-foreground'

  const accent = isDark ? '#6EE60A' : '#669933'
  const strokeMain = isDark ? '#FFFFFF' : '#17430A'

  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
      {/* Kamur Corporation */}
      <div className={cardClass}>
        <svg viewBox="0 0 64 48" className="h-11 w-14" fill="none" aria-hidden="true">
          <rect x="6" y="4" width="52" height="40" rx="8" stroke={strokeMain} strokeWidth="2.5" opacity="0.3" />
          <path d="M21 13V35M21 24L35 13M26 20L37 35" stroke={strokeMain} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M40 13H45L39 24L45 35H40" stroke={accent} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <div>
          <p className={titleClass}>Kamur Corporation</p>
          <p className={subClass}>{lang === 'fr' ? 'Entreprise' : 'Corporate'}</p>
        </div>
      </div>

      {/* Makis Food */}
      <div className={cardClass}>
        <svg viewBox="0 0 64 48" className="h-11 w-14" fill="none" aria-hidden="true">
          <path d="M12 31C12 19.954 20.954 11 32 11C43.046 11 52 19.954 52 31" stroke={strokeMain} strokeWidth="3" strokeLinecap="round" />
          <line x1="8" y1="31" x2="56" y2="31" stroke={accent} strokeWidth="3" strokeLinecap="round" />
          <circle cx="32" cy="8" r="2.5" fill={accent} />
          <path d="M23 37H41" stroke={strokeMain} strokeWidth="2" strokeLinecap="round" opacity="0.55" />
          <path d="M26 24C28 20 30 20 32 24C34 20 36 20 38 24" stroke={accent} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <div>
          <p className={titleClass}>Makis Food</p>
          <p className={subClass}>{lang === 'fr' ? 'Restauration' : 'Food & Dining'}</p>
        </div>
      </div>

      {/* Bon Marché Ngaliema */}
      <div className={cardClass}>
        <svg viewBox="0 0 64 48" className="h-11 w-14" fill="none" aria-hidden="true">
          <path d="M14 19H50L46 39H18L14 19Z" stroke={strokeMain} strokeWidth="2.8" strokeLinejoin="round" />
          <path d="M23 19V15C23 10.029 27.029 6 32 6C36.971 6 41 10.029 41 15V19" stroke={accent} strokeWidth="2.8" strokeLinecap="round" />
          <path d="M25 27L29 31L39 23" stroke={accent} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <div>
          <p className={titleClass}>Bon Marché Ngaliema</p>
          <p className={subClass}>{lang === 'fr' ? 'Distribution' : 'Retail'}</p>
        </div>
      </div>

      {/* Hôtel Lisanga */}
      <div className={cardClass}>
        <svg viewBox="0 0 64 48" className="h-11 w-14" fill="none" aria-hidden="true">
          <path d="M18 39V16C18 11.582 21.582 8 26 8H38C42.418 8 46 11.582 46 16V39" stroke={strokeMain} strokeWidth="2.8" />
          <line x1="12" y1="39" x2="52" y2="39" stroke={accent} strokeWidth="2.8" strokeLinecap="round" />
          <path d="M27 39V28C27 25.239 29.239 23 32 23C34.761 23 37 25.239 37 28V39" stroke={accent} strokeWidth="2.4" />
          <circle cx="26" cy="15" r="1.6" fill={accent} />
          <circle cx="32" cy="15" r="1.6" fill={accent} />
          <circle cx="38" cy="15" r="1.6" fill={accent} />
        </svg>
        <div>
          <p className={titleClass}>Hôtel Lisanga</p>
          <p className={subClass}>{lang === 'fr' ? 'Hôtellerie' : 'Hospitality'}</p>
        </div>
      </div>
    </div>
  )
}
