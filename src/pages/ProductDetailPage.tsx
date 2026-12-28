import { useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { ArrowLeft, CheckCircle2, Minus, Plus, ShoppingBag } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { PRODUCTS, orderProductUrl } from '../data/site'

export function ProductDetailPage() {
  const { slug } = useParams()
  const { lang, addToCart } = useApp()
  const product = PRODUCTS.find((p) => p.slug === slug)

  const [selectedImg, setSelectedImg] = useState(0)
  const [selectedFormat, setSelectedFormat] = useState(0)
  const [qty, setQty] = useState(1)

  if (!product) return <Navigate to="/produits" replace />

  const currentFormat = product.formats[selectedFormat] ?? product.formats[0]
  const others = PRODUCTS.filter((p) => p.slug !== product.slug)

  return (
    <>
      <section className={`theme-${product.theme}`}>
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-10 sm:px-6 sm:py-14 lg:grid-cols-2 lg:gap-12 lg:py-20">
          <div>
            <Link
              to="/produits"
              className="inline-flex items-center gap-2 text-sm font-semibold opacity-85 hover:opacity-100"
            >
              <ArrowLeft className="h-4 w-4" />
              {lang === 'fr' ? 'Nos produits' : 'All products'}
            </Link>
            {product.badge && (
              <p className="mt-5 inline-block rounded-full bg-current/10 px-3 py-1 text-xs font-bold uppercase tracking-widest">
                {product.badge[lang]}
              </p>
            )}
            <h1 className="mt-4 font-display text-4xl font-semibold leading-[1.05] md:text-6xl">
              {product.nom[lang]}
            </h1>
            <p className="mt-5 text-xl opacity-90">{product.accroche[lang]}</p>
          </div>

          <div className="space-y-4">
            <div className="aspect-square overflow-hidden rounded-2xl shadow-2xl bg-black/5">
              <img
                src={product.images[selectedImg] ?? product.images[0]}
                alt={product.nom[lang]}
                className="h-full w-full object-cover"
              />
            </div>
            {product.images.length > 1 && (
              <div className="flex gap-3">
                {product.images.map((img, i) => (
                  <button
                    key={img}
                    type="button"
                    onClick={() => setSelectedImg(i)}
                    className={`h-20 w-20 overflow-hidden rounded-xl border-2 transition cursor-pointer ${
                      selectedImg === i ? 'border-current scale-105' : 'border-transparent opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt="" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-[1.2fr_1fr] lg:gap-12">
        <div>
          <h2 className="font-display text-3xl font-semibold text-primary">
            {lang === 'fr' ? 'Le produit' : 'About this product'}
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            {product.description[lang]}
          </p>

          <h3 className="mt-10 font-display text-xl font-semibold text-primary">
            {lang === 'fr' ? 'Points clés' : 'Highlights'}
          </h3>
          <ul className="mt-4 space-y-3">
            {product.highlights[lang].map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-base">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                {item}
              </li>
            ))}
          </ul>

          <h3 className="mt-10 font-display text-xl font-semibold text-primary">
            {lang === 'fr' ? 'Idées de dégustation' : 'Suggested uses'}
          </h3>
          <div className="mt-4 flex flex-wrap gap-2">
            {product.uses[lang].map((u) => (
              <span
                key={u}
                className="rounded-full border border-border bg-secondary/60 px-3.5 py-1.5 text-sm font-medium text-primary"
              >
                {u}
              </span>
            ))}
          </div>

          {product.preparation && (
            <div className="mt-8 rounded-2xl border border-[#669933]/35 bg-secondary/60 p-5">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#669933]">
                {lang === 'fr' ? 'Préparation' : 'Preparation'}
              </p>
              <p className="mt-2 text-base leading-relaxed text-primary">
                {product.preparation[lang]}
              </p>
            </div>
          )}

          {product.caution && (
            <div className="mt-4 rounded-2xl border border-amber-500/30 bg-amber-50/70 p-5 text-amber-950">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-800">
                {lang === 'fr' ? 'Note importante' : 'Consumption Note'}
              </p>
              <p className="mt-1.5 text-sm leading-relaxed">
                {product.caution[lang]}
              </p>
            </div>
          )}

          {product.origin && (
            <p className="mt-6 text-xs font-semibold uppercase tracking-[0.22em] text-muted-foreground">
              {product.origin} · Produit par HYSOPE EDYPAS group
            </p>
          )}
        </div>

        <div className="h-fit rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-6 lg:sticky lg:top-24">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-orange">
            {lang === 'fr' ? 'Commander' : 'Order'}
          </p>
          <p className="mt-2 font-display text-2xl font-medium text-primary">
            {product.nom[lang]}
          </p>

          <div className="mt-6">
            <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              {lang === 'fr' ? 'Format' : 'Format'}
            </label>
            <div className="mt-2 flex flex-wrap gap-2">
              {product.formats.map((fmt, idx) => (
                <button
                  key={fmt}
                  type="button"
                  onClick={() => setSelectedFormat(idx)}
                  className={`rounded-full px-3.5 py-2 text-xs font-semibold transition cursor-pointer ${
                    selectedFormat === idx
                      ? 'bg-primary text-primary-foreground'
                      : 'border border-border bg-background hover:bg-secondary'
                  }`}
                >
                  {fmt}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6">
            <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              {lang === 'fr' ? 'Quantité' : 'Quantity'}
            </label>
            <div className="mt-2 flex items-center gap-3">
              <button
                type="button"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="grid h-10 w-10 place-items-center rounded-full border border-border hover:bg-secondary cursor-pointer"
                aria-label="Minus"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="w-10 text-center text-lg font-semibold">{qty}</span>
              <button
                type="button"
                onClick={() => setQty((q) => q + 1)}
                className="grid h-10 w-10 place-items-center rounded-full border border-border hover:bg-secondary cursor-pointer"
                aria-label="Plus"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="mt-8 space-y-3">
            <button
              type="button"
              onClick={() => addToCart(product, currentFormat, qty)}
              className="btn-primary w-full"
            >
              <ShoppingBag className="h-4 w-4" />
              {lang === 'fr' ? 'Ajouter au panier' : 'Add to cart'}
            </button>
            <a
              href={orderProductUrl(product.nom.fr, currentFormat, qty)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-sun w-full"
            >
              {lang === 'fr' ? 'Commander sur WhatsApp' : 'Order on WhatsApp'}
            </a>
          </div>
        </div>
      </section>

      {/* Related products */}
      <section className="border-t border-border bg-secondary/40 pb-24 lg:pb-0">
        <div className="mx-auto max-w-6xl px-5 py-16">
          <h2 className="font-display text-3xl font-medium text-primary">
            {lang === 'fr' ? 'Découvrez aussi' : 'You may also like'}
          </h2>
          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-6">
            {others.map((item) => (
              <Link
                key={item.slug}
                to={`/produits/${item.slug}`}
                className="group overflow-hidden rounded-2xl border border-border bg-card transition hover:-translate-y-1 hover:shadow-md"
              >
                <img
                  src={item.images[0]}
                  alt={item.nom[lang]}
                  className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="p-3.5 sm:p-5">
                  <h3 className="font-display text-base font-medium leading-snug text-primary sm:text-xl">
                    {item.nom[lang]}
                  </h3>
                  <p className="mt-1 hidden text-sm text-muted-foreground sm:block">{item.accroche[lang]}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Sticky mobile bottom action bar */}
      <div className="fixed inset-x-0 bottom-0 z-30 flex items-center gap-2 border-t border-border bg-card/95 px-4 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-[0_-8px_24px_rgba(10,26,18,0.1)] backdrop-blur-md lg:hidden">
        <button
          type="button"
          onClick={() => addToCart(product, currentFormat, qty)}
          className="btn-primary flex-1 !py-3 !px-3 !text-xs"
        >
          <ShoppingBag className="h-4 w-4" />
          {lang === 'fr' ? 'Ajouter' : 'Add'}
        </button>
        <a
          href={orderProductUrl(product.nom.fr, currentFormat, qty)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-sun flex-1 !py-3 !px-3 !text-xs"
        >
          WhatsApp
        </a>
      </div>
    </>
  )
}
