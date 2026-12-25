import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { CheckCircle2, Send } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { BRAND_ASSETS, SERVICES, whatsappUrl } from '../data/site'

export function ServicesPage() {
  const { lang } = useApp()
  const [company, setCompany] = useState('')
  const [serviceType, setServiceType] = useState('Fournitures et autres')
  const [need, setNeed] = useState('')

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    const msg = [
      `Bonjour HYSOPE, je souhaite un devis pour : ${serviceType}.`,
      company.trim() ? `Entreprise / Nom : ${company.trim()}` : '',
      need.trim() ? `Détail du besoin : ${need.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n')
    window.open(whatsappUrl(msg), '_blank', 'noopener,noreferrer')
  }

  return (
    <>
      <section className="hysope-hero-bg relative overflow-hidden text-white">
        <div className="pointer-events-none absolute -right-12 top-0 opacity-10">
          <img src={BRAND_ASSETS.mark} alt="" className="h-56 w-56 object-contain sm:h-72 sm:w-72" />
        </div>
        <div className="relative mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 md:py-20">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-sun">
            {lang === 'fr' ? 'Nos services' : 'Our services'}
          </p>
          <h1 className="mt-4 max-w-3xl font-display text-3xl font-medium leading-tight sm:mt-6 sm:text-4xl md:text-5xl">
            {lang === 'fr' ? 'Ce que HYSOPE fait pour vous.' : 'What HYSOPE does for you.'}
          </h1>
          <p className="mt-4 max-w-xl text-base text-[#C3D3DC] sm:mt-6 sm:text-lg">
            {lang === 'fr'
              ? 'Au-delà de nos produits, le groupe travaille aussi avec les entreprises et les particuliers.'
              : 'Beyond our product range, the group also partners closely with businesses and households.'}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 md:py-24">
        <ol className="divide-y divide-border border-y border-border">
          {SERVICES.map((service, idx) => (
            <li
              key={service.id}
              className="grid gap-5 py-8 sm:py-10 md:grid-cols-[3.5rem_1fr] lg:grid-cols-[3.5rem_1fr_1.5fr_11.5rem] lg:items-start lg:gap-8"
            >
              <span className="font-display text-2xl font-semibold text-orange">
                0{idx + 1}
              </span>
              <h2 className="font-display text-2xl font-medium text-primary sm:text-3xl">
                {service.nom[lang]}
              </h2>
              <div className="md:col-start-2 lg:col-start-auto">
                <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
                  {service.texte[lang]}
                </p>
                <ul className="mt-4 space-y-2 text-sm">
                  {service.details[lang].map((d) => (
                    <li key={d} className="flex items-start gap-2 text-foreground/85">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="md:col-start-2 lg:col-start-auto lg:justify-self-end">
                {service.ctaType === 'products' ? (
                  <Link
                    to="/produits"
                    className="btn-primary !px-5 !py-2.5 !text-xs w-full sm:w-fit"
                  >
                    {lang === 'fr' ? 'Voir nos produits' : 'See products'}
                  </Link>
                ) : (
                  <a
                    href={whatsappUrl(
                      `Bonjour HYSOPE, je souhaite un renseignement sur votre service : ${service.nom.fr}.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-sun !px-5 !py-2.5 !text-xs w-full sm:w-fit"
                  >
                    {lang === 'fr' ? 'Nous écrire' : 'Message us'}
                  </a>
                )}
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Interactive B2B Quote Request Form */}
      <section className="bg-secondary/70 border-t border-border">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-2 lg:gap-12 lg:py-20">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-orange">
              {lang === 'fr' ? 'Devis rapide' : 'Quick quote'}
            </p>
            <h2 className="mt-3 font-display text-3xl font-medium leading-tight text-primary md:text-4xl">
              {lang === 'fr' ? 'Un besoin précis ? Parlons-en.' : 'Have a specific need? Let’s talk.'}
            </h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              {lang === 'fr'
                ? 'Décrivez votre besoin ci-contre : le formulaire ouvre directement WhatsApp avec un message clair et structuré pour un traitement rapide.'
                : 'Describe your request here: the form opens WhatsApp directly with a clear, structured message for fast handling.'}
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="space-y-4 rounded-2xl border border-border bg-card p-6 shadow-sm"
          >
            <div>
              <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                {lang === 'fr' ? 'Entreprise ou nom' : 'Company or name'}
              </label>
              <input
                type="text"
                required
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder={lang === 'fr' ? 'Ex: Hôtel Lisanga / Jean K.' : 'E.g. Hotel Lisanga / John K.'}
                className="mt-1.5 w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm outline-none focus:border-primary"
              />
            </div>
            <div>
              <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                {lang === 'fr' ? 'Service souhaité' : 'Service needed'}
              </label>
              <select
                value={serviceType}
                onChange={(e) => setServiceType(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm outline-none focus:border-primary"
              >
                {SERVICES.map((s) => (
                  <option key={s.id} value={s.nom.fr}>
                    {s.nom[lang]}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                {lang === 'fr' ? 'Votre besoin' : 'Your request'}
              </label>
              <textarea
                rows={3}
                required
                value={need}
                onChange={(e) => setNeed(e.target.value)}
                placeholder={
                  lang === 'fr'
                    ? 'Précisez les quantités, le nombre de personnes ou les biens recherchés...'
                    : 'Share quantities, headcount, or goods required...'
                }
                className="mt-1.5 w-full resize-none rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm outline-none focus:border-primary"
              />
            </div>
            <button type="submit" className="btn-sun w-full">
              <Send className="h-4 w-4" />
              {lang === 'fr' ? 'Envoyer la demande sur WhatsApp' : 'Send request on WhatsApp'}
            </button>
          </form>
        </div>
      </section>
    </>
  )
}
