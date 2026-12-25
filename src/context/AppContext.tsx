import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import type { Lang, Product } from '../data/site'

export interface CartItem {
  slug: string
  nom: string
  format: string
  image: string
  qty: number
}

interface AppContextValue {
  lang: Lang
  setLang: (lang: Lang) => void
  toggleLang: () => void
  cart: CartItem[]
  cartCount: number
  isCartOpen: boolean
  openCart: () => void
  closeCart: () => void
  addToCart: (product: Product, format?: string, qty?: number) => void
  updateQty: (slug: string, format: string, delta: number) => void
  removeItem: (slug: string, format: string) => void
  clearCart: () => void
  toast: string | null
}

const AppContext = createContext<AppContextValue | null>(null)

export function AppProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(() => {
    const saved = localStorage.getItem('hysope-lang')
    return saved === 'en' ? 'en' : 'fr'
  })

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('hysope-cart')
      return saved ? JSON.parse(saved) : []
    } catch {
      return []
    }
  })

  const [isCartOpen, setIsCartOpen] = useState(false)
  const [toast, setToast] = useState<string | null>(null)

  useEffect(() => {
    localStorage.setItem('hysope-lang', lang)
    document.documentElement.lang = lang
  }, [lang])

  useEffect(() => {
    localStorage.setItem('hysope-cart', JSON.stringify(cart))
  }, [cart])

  const showToast = (message: string) => {
    setToast(message)
    window.setTimeout(() => {
      setToast((prev) => (prev === message ? null : prev))
    }, 2600)
  }

  const addToCart = (product: Product, format?: string, qty = 1) => {
    const chosenFormat = format ?? product.formats[0]
    setCart((prev) => {
      const idx = prev.findIndex(
        (item) => item.slug === product.slug && item.format === chosenFormat
      )
      if (idx >= 0) {
        const next = [...prev]
        next[idx] = { ...next[idx], qty: next[idx].qty + qty }
        return next
      }
      return [
        ...prev,
        {
          slug: product.slug,
          nom: product.nom.fr,
          format: chosenFormat,
          image: product.images[0],
          qty,
        },
      ]
    })
    showToast(
      lang === 'fr'
        ? `${product.nom.fr} ajouté au panier`
        : `${product.nom.en} added to cart`
    )
  }

  const updateQty = (slug: string, format: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.slug === slug && item.format === format
            ? { ...item, qty: item.qty + delta }
            : item
        )
        .filter((item) => item.qty > 0)
    )
  }

  const removeItem = (slug: string, format: string) => {
    setCart((prev) =>
      prev.filter((item) => !(item.slug === slug && item.format === format))
    )
  }

  const clearCart = () => setCart([])

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.qty, 0),
    [cart]
  )

  const value = useMemo<AppContextValue>(
    () => ({
      lang,
      setLang,
      toggleLang: () => setLang((prev) => (prev === 'fr' ? 'en' : 'fr')),
      cart,
      cartCount,
      isCartOpen,
      openCart: () => setIsCartOpen(true),
      closeCart: () => setIsCartOpen(false),
      addToCart,
      updateQty,
      removeItem,
      clearCart,
      toast,
    }),
    [lang, cart, cartCount, isCartOpen, toast]
  )

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used inside AppProvider')
  return ctx
}
