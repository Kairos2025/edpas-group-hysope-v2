import { Link } from 'react-router-dom'
import { ArrowUpRight, ShoppingBag, Star } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { useReveal } from '../components/Reveal'
import { BRAND_ASSETS, PRODUCTS, PROTOCOL_TIERS, SERVICES, SITE, SUPPLY_CATEGORIES, TESTIMONIALS, whatsappUrl } from '../data/site'
import { PartnerLogoGrid } from '../components/PartnerLogos'

export function HomePage() {
  const { lang, addToCart } = useApp()
  useReveal([lang])

  const marqueeItems =
    lang === 'fr'
      ? [
          'Fournitures & Approvisionnement',
          'Sous-traitance & Protocole d’État',
          'Protocole Événementiel',
          'Maintenance Technique',
          'Agroalimentaire naturel',
          'HYSOPE S.A.S — Kinshasa',
          'Devis rapide sous 24h',
        ]
      : [
          'General Supplies & Procurement',
          'Workforce & State Protocol',
          'Event Protocol',
          'Technical Maintenance',
          'Natural Food & Beverages',
          'HYSOPE S.A.S — Kinshasa',
          'Fast 24h Quotes',
        ]

  return (
    <>
      {/* Hero with official HYSOPE S.A.S botanical dark backdrop + product range photography */}
      <section className="hysope-hero-bg relative overflow-hidden text-white">
        <div className="pointer-events-none absolute -right-24 -top-24 opacity-10">
          <img src={BRAND_ASSETS.mark} alt="" className="h-[420px] w-[420px] object-contain" />
        </div>
        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 pb-14 pt-10 lg:grid-cols-[1.15fr_1fr] lg:gap-14 lg:pb-20 lg:pt-20">
          <div>
            <h1
              className="rise font-display text-[2.15rem] font-medium leading-[1.06] sm:text-5xl lg:text-[4.4rem]"
              style={{ animationDelay: '0.08s' }}
            >
              {lang === 'fr'
                ? 'Un groupe, plusieurs activités. À vos côtés au quotidien.'
                : 'One group, multiple activities. By your side every day.'}
            </h1>
            <p
              className="rise mt-5 max-w-lg text-base leading-relaxed text-[#C3D3DC] sm:mt-6 sm:text-lg"
              style={{ animationDelay: '0.16s' }}
            >
              {lang === 'fr'
                ? 'À Kinshasa, HYSOPE S.A.S est votre partenaire de référence en fourniture de biens, sous-traitance (protocoles événementiel & d’État, maintenance) et agroalimentaire.'
                : 'In Kinshasa, HYSOPE S.A.S is your trusted partner for general supplies & procurement, workforce solutions (event & state protocol, maintenance), and food & beverages.'}
            </p>
            <div
              className="rise mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap"
              style={{ animationDelay: '0.24s' }}
            >
              <a
                href={whatsappUrl('Bonjour HYSOPE S.A.S, je souhaite un devis pour Fournitures et autres.')}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-sun w-full sm:w-auto"
              >
                {lang === 'fr' ? 'Demander un devis' : 'Request a quote'}
              </a>
              <Link to="/services" className="btn-ghost w-full sm:w-auto">
                {lang === 'fr' ? 'Nos services' : 'Our services'}
              </Link>
            </div>
          </div>

          <div className="rise relative" style={{ animationDelay: '0.2s' }}>
            <div className="overflow-hidden rounded-2xl border border-[#6EE60A]/25 bg-[#0A1A12]/60 shadow-2xl">
              <img
                src={SITE.fournituresHeroImage}
                alt={lang === 'fr' ? 'Fournitures et approvisionnement HYSOPE S.A.S' : 'HYSOPE S.A.S general supplies & procurement'}
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
            <div className="mt-4 flex flex-col items-center gap-3 rounded-xl border border-white/15 bg-[#0A1A12]/80 px-4 py-3.5 backdrop-blur-sm sm:flex-row sm:justify-between">
              <img src={BRAND_ASSETS.logo} alt="HYSOPE S.A.S" className="h-8 w-auto object-contain sm:h-9" />
              <div className="grid w-full grid-cols-3 gap-2 border-t border-white/10 pt-3 text-center sm:w-auto sm:gap-5 sm:border-t-0 sm:pt-0">
                <div>
                  <p className="font-display text-xl font-semibold text-[#6EE60A]">4</p>
                  <p className="text-[10px] uppercase tracking-wider text-[#C3D3DC]">
                    {lang === 'fr' ? 'Produits' : 'Products'}
                  </p>
                </div>
                <div>
                  <p className="font-display text-xl font-semibold text-[#6EE60A]">3</p>
                  <p className="text-[10px] uppercase tracking-wider text-[#C3D3DC]">
                    {lang === 'fr' ? 'Pôles' : 'Divisions'}
                  </p>
                </div>
                <div>
                  <p className="font-display text-xl font-semibold text-[#6EE60A]">24h</p>
                  <p className="text-[10px] uppercase tracking-wider text-[#C3D3DC]">
                    {lang === 'fr' ? 'Réponse' : 'Response'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Continuous Marquee */}
        <div className="overflow-hidden border-t border-primary-foreground/15 bg-sun py-3 text-foreground">
          <div className="animate-marquee flex items-center gap-10 whitespace-nowrap text-xs font-bold uppercase tracking-[0.2em]">
            {[...marqueeItems, ...marqueeItems].map((item, idx) => (
              <span key={idx} className="inline-flex items-center gap-10">
                {item}
                <span aria-hidden="true" className="text-primary">•</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Flagship Division 01: Fournitures et autres */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <div className="reveal grid gap-10 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:gap-14">
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            <div className="col-span-2 overflow-hidden rounded-2xl border border-border shadow-md">
              <img
                src={SITE.fournituresBureauImage}
                alt={lang === 'fr' ? 'Fournitures de bureau & aménagements' : 'Corporate office supplies'}
                loading="lazy"
                className="aspect-[16/9] w-full object-cover transition duration-700 hover:scale-[1.03]"
              />
            </div>
            <div className="overflow-hidden rounded-2xl border border-border shadow-sm">
              <img
                src={SITE.fournituresHeroImage}
                alt={lang === 'fr' ? 'Entrepôt & approvisionnement HYSOPE S.A.S' : 'HYSOPE S.A.S logistics & procurement'}
                loading="lazy"
                className="aspect-[4/3] w-full object-cover transition duration-700 hover:scale-[1.03]"
              />
            </div>
            <div className="flex flex-col justify-between rounded-2xl bg-[#0A1A12] p-5 text-white shadow-sm">
              <img src={BRAND_ASSETS.mark} alt="" className="h-6 w-6 object-contain" />
              <div>
                <p className="font-display text-2xl font-semibold text-[#6EE60A] sm:text-3xl">24h</p>
                <p className="mt-1 text-xs leading-snug text-[#C3D3DC]">
                  {lang === 'fr' ? 'Devis structuré pour institutions & entreprises' : 'Structured quotes for institutions & enterprises'}
                </p>
              </div>
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#669933]">
              {lang === 'fr' ? '01 — Notre cœur de métier' : '01 — Our Flagship Division'}
            </p>
            <h2 className="mt-4 font-display text-3xl font-medium leading-tight text-primary sm:text-4xl lg:text-5xl">
              {lang === 'fr'
                ? 'Fournitures et autres : la force d’approvisionnement.'
                : 'General Supplies: procurement built for scale.'}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
              {lang === 'fr'
                ? 'Du matériel de bureau aux équipements professionnels, nous sourçons, sécurisons et livrons chaque commande avec rigueur, traçabilité et ponctualité.'
                : 'From executive office supplies to industrial equipment, we source, secure, and deliver every order with rigor, traceability, and speed.'}
            </p>
            <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {SUPPLY_CATEGORIES.map((cat) => (
                <div key={cat.title.fr} className="group overflow-hidden rounded-xl border border-border bg-card transition hover:border-[#669933]/50 hover:shadow-sm">
                  <div className="overflow-hidden">
                    <img
                      src={cat.image}
                      alt={cat.title[lang]}
                      loading="lazy"
                      className="aspect-[16/9] w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-3.5">
                    <h3 className="font-display text-base font-medium text-primary">{cat.title[lang]}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{cat.desc[lang]}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={whatsappUrl('Bonjour HYSOPE S.A.S, je souhaite un devis pour Fournitures et autres.')}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-sun w-full sm:w-auto"
              >
                {lang === 'fr' ? 'Demander un devis' : 'Request a quote'}
              </a>
              <Link to="/services" className="inline-flex items-center justify-center border-b border-primary pb-1 text-sm font-semibold uppercase tracking-wider text-primary self-center sm:ml-3">
                {lang === 'fr' ? 'Explorer nos services' : 'Explore services'}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* World-Class Division 02: Sous-traitance, Protocole & Maintenance */}
      <section className="hysope-hero-bg relative overflow-hidden text-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
          <div className="reveal flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#6EE60A]">
                {lang === 'fr' ? '02 — Excellence & Prestige' : '02 — Excellence & Prestige'}
              </p>
              <h2 className="mt-4 font-display text-3xl font-medium leading-tight sm:text-4xl lg:text-5xl">
                {lang === 'fr'
                  ? 'Protocole Événementiel, Protocole d’État & Maintenance.'
                  : 'Event Protocol, State Protocol & Maintenance.'}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#C3D3DC] sm:text-lg">
                {lang === 'fr'
                  ? 'Au-delà de la main-d’œuvre qualifiée, nos équipes assurent le cérémonial VIP, le protocole officiel et la maintenance technique fiable de vos installations.'
                  : 'Beyond vetted workforce staffing, our teams deliver VIP ceremonies, official state protocol, and reliable technical maintenance for your facilities.'}
              </p>
            </div>
            <Link to="/services" className="btn-sun w-full shrink-0 sm:w-auto">
              {lang === 'fr' ? 'Découvrir ce pôle' : 'Explore this division'}
            </Link>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {PROTOCOL_TIERS.map((tier, idx) => (
              <article
                key={tier.id}
                className={`reveal group flex flex-col overflow-hidden rounded-2xl border border-white/15 bg-white/[0.04] backdrop-blur-sm transition hover:border-[#6EE60A]/45 ${
                  idx === 2 ? 'md:col-span-2 lg:col-span-1' : ''
                }`}
              >
                <div className="relative overflow-hidden">
                  <img
                    src={tier.image}
                    alt={tier.title[lang]}
                    loading="lazy"
                    className="aspect-[16/10] w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                  <span className="absolute left-3.5 top-3.5 rounded-full bg-[#0A1A12]/85 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#6EE60A] backdrop-blur-sm">
                    {tier.badge[lang]}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-2xl font-medium text-white">{tier.title[lang]}</h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#C3D3DC]">{tier.subtitle[lang]}</p>
                  <Link
                    to="/services"
                    className="mt-5 inline-flex w-fit items-center gap-1.5 border-b border-[#6EE60A]/60 pb-0.5 text-xs font-semibold uppercase tracking-wider text-[#6EE60A] transition hover:text-white hover:border-white"
                  >
                    {lang === 'fr' ? 'En savoir plus' : 'Learn more'}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products Grid (v2 upgrade) */}
      <section className="mx-auto max-w-6xl px-5 py-20 md:py-24">
        <div className="reveal flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-orange">
              {lang === 'fr' ? 'Notre gamme agroalimentaire' : 'Food & Beverage Range'}
            </p>
            <h2 className="mt-3 font-display text-4xl font-medium leading-tight text-primary md:text-5xl">
              {lang === 'fr'
                ? 'Quatre produits, une même exigence.'
                : 'Four products, one standard of quality.'}
            </h2>
          </div>
          <Link
            to="/produits"
            className="w-fit border-b border-primary pb-1 text-sm font-semibold uppercase tracking-wider text-primary hover:text-orange hover:border-orange transition-colors"
          >
            {lang === 'fr' ? 'Voir tout le catalogue' : 'View full catalog'}
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-3 sm:mt-12 sm:gap-6 lg:grid-cols-4">
          {PRODUCTS.map((product) => (
            <article
              key={product.slug}
              className="reveal group flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-xs transition hover:-translate-y-1 hover:shadow-lg"
            >
              <Link to={`/produits/${product.slug}`} className="relative overflow-hidden">
                <img
                  src={product.images[0]}
                  alt={product.nom[lang]}
                  loading="lazy"
                  className="aspect-square w-full object-cover transition duration-500 group-hover:scale-105"
                />
                {product.badge && (
                  <span className="absolute left-2 top-2 rounded-full bg-background/95 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-primary shadow-sm sm:left-3 sm:top-3 sm:px-2.5 sm:py-1 sm:text-[11px]">
                    {product.badge[lang]}
                  </span>
                )}
              </Link>
              <div className="flex flex-1 flex-col p-3.5 sm:p-5">
                <Link to={`/produits/${product.slug}`}>
                  <h3 className="font-display text-base font-medium leading-snug text-primary group-hover:text-orange transition-colors sm:text-xl">
                    {product.nom[lang]}
                  </h3>
                </Link>
                <p className="mt-1.5 hidden flex-1 text-sm leading-relaxed text-muted-foreground sm:mt-2 sm:block">
                  {product.accroche[lang]}
                </p>
                <div className="mt-3 flex items-center gap-1.5 sm:mt-5 sm:gap-2">
                  <button
                    type="button"
                    onClick={() => addToCart(product)}
                    className="inline-flex h-9 flex-1 items-center justify-center gap-1 rounded-full bg-primary px-2.5 text-[11px] font-semibold uppercase tracking-wider text-primary-foreground transition active:scale-95 hover:brightness-110 cursor-pointer sm:h-auto sm:gap-1.5 sm:px-3 sm:py-2 sm:text-xs"
                  >
                    <ShoppingBag className="h-3.5 w-3.5 shrink-0" />
                    {lang === 'fr' ? 'Ajouter' : 'Add'}
                  </button>
                  <Link
                    to={`/produits/${product.slug}`}
                    className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-border text-primary active:scale-95 hover:bg-secondary sm:h-8 sm:w-8"
                    aria-label={product.nom[lang]}
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* About & Business Pillars */}
      <section className="border-y border-border bg-secondary/55">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-2 lg:gap-12 lg:py-24">
          <div className="reveal">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-orange">
              {lang === 'fr' ? 'À propos' : 'About'}
            </p>
            <h2 className="mt-4 font-display text-4xl font-medium leading-tight text-primary md:text-5xl">
              {lang === 'fr' ? 'Qui sommes-nous ?' : 'Who are we?'}
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              {lang === 'fr'
                ? 'HYSOPE S.A.S est un groupe congolais installé à Kinshasa. Nos activités réunissent la fourniture de biens, la mise à disposition de main-d’œuvre et l’agroalimentaire. Nous accompagnons entreprises et particuliers avec exigence.'
                : 'HYSOPE S.A.S is a Congolese group based in Kinshasa. Our activities unite general supplies, workforce outsourcing, and food & beverages—built to serve businesses and households with rigor.'}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/services" className="btn-primary">
                {lang === 'fr' ? 'Nos services' : 'Our services'}
              </Link>
              <Link
                to="/histoire"
                className="inline-flex items-center border-b border-primary pb-1 text-sm font-semibold uppercase tracking-wider text-primary self-center ml-2"
              >
                {lang === 'fr' ? 'Lire notre histoire' : 'Read our story'}
              </Link>
            </div>
          </div>

          <div className="reveal space-y-4">
            {SERVICES.map((service, i) => (
              <Link
                key={service.id}
                to="/services"
                className="flex items-start gap-4 rounded-2xl border border-border bg-card p-6 transition hover:border-primary/40 hover:shadow-md"
              >
                <span className="font-display text-2xl font-semibold text-orange">
                  0{i + 1}
                </span>
                <div className="flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-2xl font-medium text-primary">
                      {service.nom[lang]}
                    </h3>
                    <ArrowUpRight className="h-5 w-5 text-primary/60" />
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {service.texte[lang]}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Minimalist, premium Founders Story Preview */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 md:py-28">
        <div className="reveal grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
            <img
              src={SITE.storyImage}
              alt={lang === 'fr' ? 'Infusion HYSOPE aux épices' : 'HYSOPE spiced infusion'}
              loading="lazy"
              className="aspect-[4/5] w-full object-cover"
            />
          </div>

          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#669933]">
              {lang === 'fr' ? 'Notre histoire' : 'Our story'}
            </p>
            <h2 className="mt-5 font-display text-4xl font-medium leading-[1.08] tracking-tight text-primary md:text-5xl">
              {lang === 'fr'
                ? 'Bâtir ce qui dure. Élever l’ordinaire.'
                : 'Build what endures. Elevate the everyday.'}
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              {lang === 'fr'
                ? 'Né de la vision d’Eddy et Pascaline Mushamalirwa, HYSOPE S.A.S est plus qu’une entreprise : une maison congolaise dédiée à l’excellence, du premier geste à la livraison.'
                : 'Born from the vision of Eddy and Pascaline Mushamalirwa, HYSOPE S.A.S is more than a company—it is a Congolese house built on quiet excellence, from craft to delivery.'}
            </p>
            <blockquote className="mt-8 border-l-2 border-[#6EE60A] pl-5 font-display text-xl italic leading-snug text-primary/90">
              {lang === 'fr'
                ? '« L’ambition n’a pas besoin de bruit. Elle se mesure à la constance. »'
                : '“Ambition needs no noise. It is measured in consistency.”'}
            </blockquote>
            <p className="mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
              — {SITE.founders}
            </p>
            <div className="mt-9">
              <Link
                to="/histoire"
                className="inline-flex items-center gap-3 border-b-2 border-primary pb-1.5 text-sm font-semibold uppercase tracking-[0.18em] text-primary transition hover:border-[#669933] hover:text-[#669933]"
              >
                {lang === 'fr' ? 'Découvrir notre manifeste' : 'Read our manifesto'}
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials & Trusted Partners */}
      <section className="hysope-hero-bg text-white">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <div className="reveal text-center max-w-2xl mx-auto">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-sun">
              {lang === 'fr' ? 'Espace client' : 'Client Stories'}
            </p>
            <h2 className="mt-3 font-display text-4xl font-medium">
              {lang === 'fr' ? 'Ce que disent nos clients' : 'What our customers say'}
            </h2>
          </div>
          <div className="mt-10 grid gap-5 sm:mt-12 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
            {TESTIMONIALS.map((t, idx) => (
              <figure
                key={t.nom}
                className={`reveal flex flex-col justify-between rounded-2xl border border-primary-foreground/15 bg-primary-foreground/5 p-6 ${
                  idx === 2 ? 'sm:col-span-2 lg:col-span-1' : ''
                }`}
              >
                <div>
                  <div className="flex gap-1 text-sun">
                    {Array.from({ length: t.rating }).map((_, idx) => (
                      <Star key={idx} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <blockquote className="mt-4 text-base leading-relaxed opacity-95">
                    « {t.texte[lang]} »
                  </blockquote>
                </div>
                <figcaption className="mt-5 border-t border-primary-foreground/15 pt-4 text-sm text-sun/90">
                  <span className="font-semibold">{t.nom}</span> — {t.lieu}
                </figcaption>
              </figure>
            ))}
          </div>

          <div className="mt-16 border-t border-primary-foreground/15 pt-12">
            <p className="text-center text-xs font-semibold uppercase tracking-[0.3em] text-sun/90">
              {lang === 'fr' ? 'Ils nous ont fait confiance' : 'Trusted by'}
            </p>
            <div className="mt-8">
              <PartnerLogoGrid lang={lang} variant="dark" />
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="mx-auto max-w-6xl px-5 py-16 md:py-24">
        <div className="reveal grid gap-8 rounded-3xl border border-border bg-secondary/70 p-6 sm:p-10 md:grid-cols-2 md:items-end md:gap-10 md:p-14">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-orange">
              {lang === 'fr' ? 'Contactez-nous' : 'Get in touch'}
            </p>
            <h2 className="mt-4 font-display text-3xl font-medium leading-tight text-primary sm:text-4xl">
              {lang === 'fr'
                ? 'Une commande, une question ? Écrivez-nous.'
                : 'An order or a question? Message us.'}
            </h2>
          </div>
          <div className="space-y-2 text-base sm:text-lg">
            <p>{SITE.adresse}</p>
            <p>
              <a href={`tel:${SITE.telephone.replace(/ /g, '')}`} className="font-semibold text-primary hover:text-orange">
                {SITE.telephone}
              </a>
            </p>
            <div className="flex flex-col gap-3 pt-4 sm:flex-row sm:flex-wrap sm:items-center sm:gap-5">
              <a
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-sun w-full sm:w-auto"
              >
                {lang === 'fr' ? 'Passer votre commande' : 'Place your order'}
              </a>
              <Link
                to="/contact"
                className="w-fit border-b border-primary pb-1 text-sm font-semibold uppercase tracking-wider text-primary"
              >
                {lang === 'fr' ? 'Toutes nos coordonnées' : 'All contact details'}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
