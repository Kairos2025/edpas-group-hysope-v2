import { useState } from 'react'
import { ChevronDown, MapPin, MessageCircle, Phone, Star } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { BRAND_ASSETS, FAQS, SITE, TESTIMONIALS, whatsappUrl } from '../data/site'
import { PartnerLogoGrid } from '../components/PartnerLogos'

export function ContactPage() {
  const { lang } = useApp()
  const [openFaq, setOpenFaq] = useState<number | null>(0)

  return (
    <>
      <section className="hysope-hero-bg relative overflow-hidden text-white">
        <div className="pointer-events-none absolute -right-12 top-0 opacity-10">
          <img src={BRAND_ASSETS.mark} alt="" className="h-72 w-72 object-contain" />
        </div>
        <div className="relative mx-auto max-w-6xl px-5 py-16 md:py-20">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-sun">
            {lang === 'fr' ? 'Contactez-nous' : 'Contact us'}
          </p>
          <h1 className="mt-6 max-w-3xl font-display text-4xl font-medium leading-tight md:text-5xl">
            {lang === 'fr'
              ? "Commander, c'est un message."
              : 'Ordering is just one message away.'}
          </h1>
          <p className="mt-6 max-w-xl text-lg opacity-85">
            {lang === 'fr'
              ? 'Choisissez vos produits et envoyez-nous votre commande sur WhatsApp. Nous vous répondons pour confirmer la livraison ou le retrait.'
              : 'Pick your products and send us your order on WhatsApp. We reply quickly to confirm delivery or pickup.'}
          </p>
          <a
            href={whatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-sun mt-8"
          >
            <MessageCircle className="h-4 w-4" />
            {lang === 'fr' ? 'Passer votre commande' : 'Place your order'}
          </a>
        </div>
      </section>

      {/* Contact cards */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          <div className="rounded-2xl border border-border bg-card p-6">
            <MapPin className="h-6 w-6 text-orange" />
            <h2 className="mt-4 font-display text-xl font-medium text-primary">
              {lang === 'fr' ? 'Adresses' : 'Addresses'}
            </h2>
            <p className="mt-2 text-sm font-medium text-foreground">{SITE.adresse}</p>
            <p className="mt-1.5 text-sm text-muted-foreground">{SITE.adresseAlt}</p>
          </div>
          <div className="rounded-2xl border border-border bg-card p-6">
            <Phone className="h-6 w-6 text-orange" />
            <h2 className="mt-4 font-display text-xl font-medium text-primary">
              {lang === 'fr' ? 'Téléphones' : 'Phones'}
            </h2>
            <div className="mt-2 space-y-1">
              <p>
                <a
                  href={`tel:${SITE.telephone.replace(/ /g, '')}`}
                  className="text-lg font-medium hover:text-primary"
                >
                  {SITE.telephone}
                </a>
              </p>
              <p>
                <a
                  href={`tel:${SITE.telephoneAlt.replace(/ /g, '')}`}
                  className="text-base text-muted-foreground hover:text-primary"
                >
                  {SITE.telephoneAlt}
                </a>
              </p>
            </div>
          </div>
          <div className="rounded-2xl border border-border bg-card p-6 sm:col-span-2 lg:col-span-1">
            <MessageCircle className="h-6 w-6 text-orange" />
            <h2 className="mt-4 font-display text-xl font-medium text-primary">WhatsApp</h2>
            <p className="mt-2">
              <a
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-primary underline hover:text-orange"
              >
                {lang === 'fr' ? 'Démarrer une conversation' : 'Start a conversation'}
              </a>
            </p>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="mx-auto max-w-6xl px-5 py-10 md:py-16">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-orange">
          {lang === 'fr' ? 'Espace client' : 'Customer reviews'}
        </p>
        <h2 className="mt-3 font-display text-3xl font-medium text-primary md:text-4xl">
          {lang === 'fr' ? 'Ce que disent nos clients' : 'What our customers say'}
        </h2>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {TESTIMONIALS.map((t, idx) => (
            <figure
              key={t.nom}
              className={`rounded-2xl border border-border bg-card p-6 ${
                idx === 2 ? 'sm:col-span-2 lg:col-span-1' : ''
              }`}
            >
              <div className="flex gap-1 text-orange">
                {Array.from({ length: t.rating }).map((_, idx) => (
                  <Star key={idx} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <blockquote className="mt-4 text-base leading-relaxed">
                « {t.texte[lang]} »
              </blockquote>
              <figcaption className="mt-4 text-sm text-muted-foreground">
                <span className="font-semibold text-primary">{t.nom}</span> — {t.lieu}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* Partners */}
      <section className="bg-secondary/65 border-y border-border mt-10">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <h2 className="font-display text-3xl font-medium text-primary md:text-4xl">
            {lang === 'fr' ? 'Ils nous ont fait confiance' : 'Trusted partners'}
          </h2>
          <div className="mt-10">
            <PartnerLogoGrid lang={lang} variant="light" />
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 md:py-24">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-orange">FAQ</p>
        <h2 className="mt-3 font-display text-3xl font-medium text-primary md:text-4xl">
          {lang === 'fr' ? 'Questions fréquentes' : 'Frequently asked questions'}
        </h2>
        <div className="mt-8 divide-y divide-border rounded-2xl border border-border bg-card">
          {FAQS.map((faq, idx) => {
            const isOpen = openFaq === idx
            return (
              <div key={idx}>
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 px-4 py-4 text-left font-display text-base font-medium text-primary hover:bg-secondary/40 cursor-pointer sm:px-6 sm:py-5 sm:text-lg"
                >
                  {faq.q[lang]}
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <p className="px-4 pb-4 text-sm leading-relaxed text-muted-foreground sm:px-6 sm:pb-5">
                    {faq.a[lang]}
                  </p>
                )}
              </div>
            )
          })}
        </div>
      </section>
    </>
  )
}
