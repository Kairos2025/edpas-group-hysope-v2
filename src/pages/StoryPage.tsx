import { Link } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { BRAND_ASSETS, SITE, TIMELINE } from '../data/site'

export function StoryPage() {
  const { lang } = useApp()

  return (
    <>
      <section className="border-b border-border">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-[1.2fr_1fr] md:py-24">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-orange">
              {lang === 'fr' ? 'Notre histoire' : 'Our story'}
            </p>
            <h1 className="mt-5 font-display text-4xl font-medium leading-[1.03] text-primary md:text-6xl">
              {lang === 'fr'
                ? "Une initiative de couple, née du besoin d'entreprendre."
                : 'A family initiative born from the drive to build.'}
            </h1>
          </div>
          <p className="self-end text-lg leading-relaxed text-muted-foreground">
            {lang === 'fr'
              ? "HYSOPE est l'initiative d'Eddy et Pascaline Mushamalirwa. Portés par le souci du bien-être au quotidien, ils ont décidé de transformer des saveurs familières en produits durables."
              : 'HYSOPE is the initiative of Eddy and Pascaline Mushamalirwa. Driven by everyday wellbeing, they transformed familiar flavors into lasting products.'}
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-14 px-5 py-16 md:grid-cols-[1fr_1.3fr] md:py-24">
        <div className="md:sticky md:top-24 md:self-start">
          <div className="overflow-hidden rounded-2xl border border-border shadow-md">
            <img
              src={SITE.storyImage}
              alt={lang === 'fr' ? 'Infusion HYSOPE aux épices' : 'HYSOPE spiced infusion'}
              className="aspect-[4/5] w-full object-cover"
            />
          </div>
          <p className="mt-3 text-sm text-muted-foreground">
            {lang === 'fr'
              ? 'Le thé aux épices — le tout premier produit HYSOPE.'
              : 'The spiced tea — the very first HYSOPE product.'}
          </p>
        </div>

        <ol className="space-y-12">
          {TIMELINE.map((item) => (
            <li
              key={item.step}
              className="grid grid-cols-[3rem_1fr] gap-4 border-t border-border pt-6"
            >
              <span className="font-display text-2xl font-semibold text-orange">
                {item.step}
              </span>
              <div>
                <h2 className="font-display text-2xl font-medium text-primary">
                  {item.title[lang]}
                </h2>
                <p className="mt-3 leading-relaxed text-muted-foreground">
                  {item.desc[lang]}
                </p>
              </div>
            </li>
          ))}

          <li className="rounded-r-2xl border-l-4 border-sun bg-secondary/50 p-6">
            <blockquote className="font-display text-2xl italic leading-snug text-primary">
              {lang === 'fr'
                ? '« Transformer des saveurs que nos familles connaissent et aiment en une entreprise durable au service de Kinshasa. »'
                : '“Turning the flavors our families know and love into a lasting enterprise serving Kinshasa.”'}
            </blockquote>
            <p className="mt-3 text-sm font-medium text-muted-foreground">
              — {SITE.founders}, {lang === 'fr' ? 'fondateurs de HYSOPE' : 'founders of HYSOPE'}
            </p>
          </li>
        </ol>
      </section>

      <section className="hysope-hero-bg relative overflow-hidden text-white">
        <div className="pointer-events-none absolute -right-16 -bottom-16 opacity-10">
          <img src={BRAND_ASSETS.mark} alt="" className="h-80 w-80 object-contain" />
        </div>
        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 py-20 md:grid-cols-2">
          <div className="overflow-hidden rounded-2xl border border-primary-foreground/15 shadow-xl">
            <img
              src={SITE.heroImage}
              alt={lang === 'fr' ? 'La gamme HYSOPE' : 'The HYSOPE range'}
              loading="lazy"
              className="w-full object-cover"
            />
          </div>
          <div>
            <h2 className="font-display text-4xl font-medium leading-tight">
              {lang === 'fr'
                ? 'Découvrez les produits nés de cette histoire.'
                : 'Discover the products born from this story.'}
            </h2>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/produits" className="btn-sun">
                {lang === 'fr' ? 'Nos produits' : 'Our products'}
              </Link>
              <Link to="/contact" className="btn-ghost">
                {lang === 'fr' ? 'Contactez-nous' : 'Contact us'}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
