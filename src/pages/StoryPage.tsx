import { Link } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { BRAND_ASSETS, SITE, TIMELINE } from '../data/site'

export function StoryPage() {
  const { lang } = useApp()

  return (
    <>
      <section className="border-b border-border">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-[1.2fr_1fr] lg:gap-12 lg:py-24">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-orange">
              {lang === 'fr' ? 'Notre histoire' : 'Our story'}
            </p>
            <h1 className="mt-4 font-display text-3xl font-medium leading-[1.06] tracking-tight text-primary sm:mt-5 sm:text-5xl lg:text-6xl">
              {lang === 'fr'
                ? 'Bâtir ce qui dure. Élever l’ordinaire.'
                : 'Build what endures. Elevate the everyday.'}
            </h1>
          </div>
          <p className="self-end text-lg leading-relaxed text-muted-foreground">
            {lang === 'fr'
              ? 'Né de la vision d’Eddy et Pascaline Mushamalirwa, HYSOPE S.A.S réunit exigence, sens du service et savoir-faire local pour façonner une référence congolaise durable.'
              : 'Born from the vision of Eddy and Pascaline Mushamalirwa, HYSOPE S.A.S unites rigor, service, and local craftsmanship to build an enduring Congolese benchmark.'}
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-12 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16 lg:py-24">
        <div className="lg:sticky lg:top-24 lg:self-start">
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

          <li className="border-l-2 border-[#6EE60A] pl-6 py-2">
            <blockquote className="font-display text-2xl italic leading-snug text-primary md:text-3xl">
              {lang === 'fr'
                ? '« L’ambition n’a pas besoin de bruit. Elle se mesure à la constance, au respect et à la qualité de ce que l’on laisse derrière soi. »'
                : '“Ambition needs no noise. It is measured in consistency, respect, and the quality of what we leave behind.”'}
            </blockquote>
            <p className="mt-4 text-xs font-semibold uppercase tracking-[0.22em] text-muted-foreground">
              — {SITE.founders}, {lang === 'fr' ? 'fondateurs de HYSOPE S.A.S' : 'founders of HYSOPE S.A.S'}
            </p>
          </li>
        </ol>
      </section>

      <section className="hysope-hero-bg relative overflow-hidden text-white">
        <div className="pointer-events-none absolute -right-16 -bottom-16 opacity-10">
          <img src={BRAND_ASSETS.mark} alt="" className="h-80 w-80 object-contain" />
        </div>
        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-2">
          <div className="overflow-hidden rounded-2xl border border-primary-foreground/15 shadow-xl">
            <img
              src={SITE.heroImage}
              alt={lang === 'fr' ? 'La gamme HYSOPE' : 'The HYSOPE range'}
              loading="lazy"
              className="w-full object-cover"
            />
          </div>
          <div>
            <h2 className="font-display text-3xl font-medium leading-tight sm:text-4xl">
              {lang === 'fr'
                ? 'Découvrez les produits nés de cette histoire.'
                : 'Discover the products born from this story.'}
            </h2>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link to="/produits" className="btn-sun w-full sm:w-auto">
                {lang === 'fr' ? 'Nos produits' : 'Our products'}
              </Link>
              <Link to="/contact" className="btn-ghost w-full sm:w-auto">
                {lang === 'fr' ? 'Contactez-nous' : 'Contact us'}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
