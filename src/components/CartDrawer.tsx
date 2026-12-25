import { useState } from 'react'
import { Minus, Plus, Send, ShoppingBag, Trash2, X } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { SITE, whatsappUrl } from '../data/site'

export function CartDrawer() {
  const { lang, cart, isCartOpen, closeCart, updateQty, removeItem, clearCart } = useApp()
  const [customerName, setCustomerName] = useState('')
  const [deliveryZone, setDeliveryZone] = useState('')
  const [notes, setNotes] = useState('')

  if (!isCartOpen) return null

  const buildOrderMessage = () => {
    const lines = [
      'Bonjour HYSOPE, voici ma commande depuis le site v2.0 :',
      '',
      ...cart.map(
        (item, i) => `${i + 1}. ${item.nom} — ${item.format} × ${item.qty}`
      ),
    ]
    if (customerName.trim()) lines.push('', `Nom : ${customerName.trim()}`)
    if (deliveryZone.trim()) lines.push(`Zone / Adresse (Kinshasa) : ${deliveryZone.trim()}`)
    if (notes.trim()) lines.push(`Note : ${notes.trim()}`)
    lines.push('', 'Merci de me confirmer le total et le délai de livraison.')
    return lines.join('\n')
  }

  return (
    <div className="fixed inset-0 z-[100] flex justify-end" role="dialog" aria-modal="true">
      <div
        className="absolute inset-0 bg-foreground/45 backdrop-blur-xs transition-opacity"
        onClick={closeCart}
      />
      <aside className="relative flex h-full w-full max-w-md flex-col bg-card text-card-foreground shadow-2xl">
        <div className="flex items-center justify-between border-b border-border px-6 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-primary" />
            <h2 className="font-display text-xl font-semibold text-primary">
              {lang === 'fr' ? 'Votre panier' : 'Your cart'}
            </h2>
          </div>
          <button
            type="button"
            onClick={closeCart}
            aria-label={lang === 'fr' ? 'Fermer le panier' : 'Close cart'}
            className="grid h-10 w-10 place-items-center rounded-full hover:bg-muted active:scale-95 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {cart.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="grid h-16 w-16 place-items-center rounded-full bg-secondary text-primary">
                <ShoppingBag className="h-7 w-7" />
              </div>
              <p className="mt-4 font-display text-lg text-primary">
                {lang === 'fr' ? 'Votre panier est vide' : 'Your cart is empty'}
              </p>
              <p className="mt-2 max-w-xs text-sm text-muted-foreground">
                {lang === 'fr'
                  ? 'Ajoutez nos jus, notre pâte d’arachide ou notre thé aux épices pour envoyer une commande groupée sur WhatsApp.'
                  : 'Add our juices, peanut paste, or spiced tea to send one combined WhatsApp order.'}
              </p>
            </div>
          ) : (
            <div className="space-y-5">
              <ul className="divide-y divide-border">
                {cart.map((item) => (
                  <li key={`${item.slug}-${item.format}`} className="flex gap-4 py-4 first:pt-0">
                    <img
                      src={item.image}
                      alt={item.nom}
                      className="h-20 w-20 shrink-0 rounded-lg object-cover border border-border"
                    />
                    <div className="flex flex-1 flex-col justify-between">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="font-display text-base font-medium text-primary leading-tight">
                            {item.nom}
                          </p>
                          <p className="mt-0.5 text-xs text-muted-foreground">{item.format}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeItem(item.slug, item.format)}
                          className="text-muted-foreground hover:text-orange cursor-pointer"
                          aria-label="Retirer"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                      <div className="mt-3 flex items-center gap-2.5">
                        <button
                          type="button"
                          onClick={() => updateQty(item.slug, item.format, -1)}
                          className="grid h-9 w-9 place-items-center rounded-full border border-border transition active:scale-95 hover:bg-muted cursor-pointer"
                          aria-label="Diminuer"
                        >
                          <Minus className="h-4 w-4" />
                        </button>
                        <span className="w-7 text-center text-sm font-semibold">{item.qty}</span>
                        <button
                          type="button"
                          onClick={() => updateQty(item.slug, item.format, 1)}
                          className="grid h-9 w-9 place-items-center rounded-full border border-border transition active:scale-95 hover:bg-muted cursor-pointer"
                          aria-label="Augmenter"
                        >
                          <Plus className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="space-y-3 rounded-xl border border-border bg-secondary/50 p-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                  {lang === 'fr' ? 'Détails de livraison (optionnel)' : 'Delivery details (optional)'}
                </p>
                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder={lang === 'fr' ? 'Votre nom' : 'Your name'}
                  className="w-full rounded-lg border border-border bg-card px-3 py-2 text-sm outline-none focus:border-primary"
                />
                <input
                  type="text"
                  value={deliveryZone}
                  onChange={(e) => setDeliveryZone(e.target.value)}
                  placeholder={
                    lang === 'fr'
                      ? 'Commune / Adresse (ex: Gombe, Ngaliema...)'
                      : 'District / Address (e.g. Gombe, Ngaliema...)'
                  }
                  className="w-full rounded-lg border border-border bg-card px-3 py-2 text-sm outline-none focus:border-primary"
                />
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={
                    lang === 'fr' ? 'Note particulière (livraison, retrait...)' : 'Any note (delivery, pickup...)'
                  }
                  className="w-full resize-none rounded-lg border border-border bg-card px-3 py-2 text-sm outline-none focus:border-primary"
                />
              </div>
            </div>
          )}
        </div>

        {cart.length > 0 && (
          <div className="border-t border-border bg-card p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] space-y-3">
            <a
              href={whatsappUrl(buildOrderMessage())}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-sun w-full !py-3.5"
            >
              <Send className="h-4 w-4" />
              {lang === 'fr' ? 'Envoyer sur WhatsApp' : 'Send via WhatsApp'}
            </a>
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>{SITE.telephone}</span>
              <button
                type="button"
                onClick={clearCart}
                className="underline hover:text-primary cursor-pointer"
              >
                {lang === 'fr' ? 'Vider le panier' : 'Clear cart'}
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  )
}
