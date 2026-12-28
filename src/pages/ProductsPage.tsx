import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ShoppingBag } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { useReveal } from '../components/Reveal'
import { PRODUCTS, orderProductUrl, type ProductCategory } from '../data/site'

type Filter = 'all' | ProductCategory

export function ProductsPage() {
  const { lang, addToCart } = useApp()
  const [filter, setFilter] = useState<Filter>('all')
  useReveal([lang, filter])

  const filters: { id: Filter; label: Record<'fr' | 'en', string> }[] = [
    { id: 'all', label: { fr: 'Tous les produits', en: 'All products' } },
    { id: 'boissons', label: { fr: 'Boissons', en: 'Beverages' } },
    { id: 'cuisine', label: { fr: 'Cuisine', en: 'Pantry' } },
    { id: 'infusions', label: { fr: 'Infusions', en: 'Infusions' } },
  ]

  const filtered =
    filter === 'all' ? PRODUCTS : PRODUCTS.filter((p) => p.category === filter)

  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 md:py-24">
      <div className="grid gap-5 lg:grid-cols-2 lg:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-orange">
            {lang === 'fr' ? 'Nos produits' : 'Our products'}
          </p>
          <h1 className="mt-4 font-display text-4xl font-medium leading-tight text-primary md:text-5xl">
            {lang === 'fr'
              ? 'Cinq produits, une même exigence.'
              : 'Five products, one standard of quality.'}
          </h1>
        </div>
        <p className="text-lg text-muted-foreground md:max-w-sm md:justify-self-end">
          {lang === 'fr'
            ? 'Chaque produit a son identité. Tous partagent le même point de départ : des ingrédients que nous connaissons bien.'
            : 'Each product has its own identity, yet all begin from the same place: honest ingredients we know well.'}
        </p>
      </div>

      {/* Horizontally scrollable Category Filter Pills on mobile */}
      <div className="no-scrollbar -mx-5 mt-8 flex flex-nowrap gap-2 overflow-x-auto border-b border-border px-5 pb-5 sm:mx-0 sm:mt-10 sm:flex-wrap sm:gap-2.5 sm:px-0 sm:pb-6">
        {filters.map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => setFilter(f.id)}
            className={`shrink-0 rounded-full px-4 py-2.5 text-xs font-semibold uppercase tracking-wider transition active:scale-95 cursor-pointer sm:py-2 ${
              filter === f.id
                ? 'bg-primary text-primary-foreground shadow-sm'
                : 'border border-border bg-card text-foreground/80 hover:bg-secondary'
            }`}
          >
            {f.label[lang]}
          </button>
        ))}
      </div>

      <div className="mt-10 space-y-14 sm:mt-14 sm:space-y-20 lg:space-y-24">
        {filtered.map((product, index) => (
          <article
            key={product.slug}
            className={`reveal grid items-center gap-8 lg:grid-cols-2 lg:gap-12 ${
              index % 2 ? 'lg:[&>div:first-child]:order-2' : ''
            }`}
          >
            <Link
              to={`/produits/${product.slug}`}
              className="group relative overflow-hidden rounded-2xl border border-border shadow-md"
            >
              <img
                src={product.images[0]}
                alt={product.nom[lang]}
                loading={index === 0 ? 'eager' : 'lazy'}
                className="aspect-[4/3] w-full object-cover transition duration-700 group-hover:scale-[1.04]"
              />
              {product.badge && (
                <span className="absolute left-4 top-4 rounded-full bg-background/95 px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary shadow-sm">
                  {product.badge[lang]}
                </span>
              )}
            </Link>

            <div className="md:px-6">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-orange">
                {lang === 'fr' ? `Produit 0${index + 1}` : `Product 0${index + 1}`}
              </p>
              <h2 className="mt-3 font-display text-3xl font-medium text-primary md:text-4xl">
                {product.nom[lang]}
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
                {product.description[lang]}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {product.formats.map((fmt) => (
                  <span
                    key={fmt}
                    className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-primary"
                  >
                    {fmt}
                  </span>
                ))}
              </div>
              <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center">
                <button
                  type="button"
                  onClick={() => addToCart(product)}
                  className="btn-primary w-full sm:w-auto"
                >
                  <ShoppingBag className="h-4 w-4" />
                  {lang === 'fr' ? 'Ajouter au panier' : 'Add to cart'}
                </button>
                <a
                  href={orderProductUrl(product.nom.fr)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-sun w-full sm:w-auto"
                >
                  {lang === 'fr' ? 'Commander' : 'Order'}
                </a>
                <Link
                  to={`/produits/${product.slug}`}
                  className="w-fit border-b border-primary pb-1 text-sm font-semibold uppercase tracking-wider text-primary sm:ml-2"
                >
                  {lang === 'fr' ? 'Voir la fiche' : 'View details'}
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
