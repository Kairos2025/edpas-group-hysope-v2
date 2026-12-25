export type Lang = 'fr' | 'en'

export type ProductTheme = 'gingembre' | 'fruits' | 'arachide' | 'the'
export type ProductCategory = 'boissons' | 'cuisine' | 'infusions'

export interface Product {
  slug: string
  category: ProductCategory
  theme: ProductTheme
  nom: Record<Lang, string>
  accroche: Record<Lang, string>
  description: Record<Lang, string>
  highlights: Record<Lang, string[]>
  formats: string[]
  uses: Record<Lang, string[]>
  images: string[]
  badge?: Record<Lang, string>
}

export interface ServiceItem {
  id: string
  nom: Record<Lang, string>
  texte: Record<Lang, string>
  details: Record<Lang, string[]>
  ctaType: 'products' | 'quote'
}

export interface Testimonial {
  nom: string
  lieu: string
  texte: Record<Lang, string>
  rating: number
}

export interface Partner {
  nom: string
  sigle: string
  style: string
  sector: Record<Lang, string>
}

export const BRAND_ASSETS = {
  logo: '/brand/logo.svg',
  logoPng: '/brand/logo.png',
  mark: '/brand/mark.svg',
  markPng: '/brand/mark.png',
  appIcon: '/brand/app_icon.png',
}

export const SITE = {
  brand: 'HYSOPE S.A.S',
  shortBrand: 'HYSOPE',
  legal: 'HYSOPE S.A.S',
  version: '2.0',
  whatsapp: '243994058720',
  telephone: '+243 994 058 720',
  adresse: 'Maccampagne, Ngaliema — Kinshasa, RD Congo',
  founders: 'Eddy et Pascaline Mushamalirwa',
  email: '',
  reseaux: [
    { nom: 'Facebook', url: '' },
    { nom: 'Instagram', url: '' },
    { nom: 'TikTok', url: '' },
  ],
  heroImage: '/images/hero-gamme.webp',
  storyImage: '/images/infusion.webp',
}

export function whatsappUrl(message?: string): string {
  const defaultMsg =
    message ?? 'Bonjour HYSOPE, je souhaite passer une commande.'
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(defaultMsg)}`
}

export function orderProductUrl(productName: string, format?: string, qty = 1): string {
  const parts = [`Bonjour HYSOPE, je souhaite commander : ${qty} × ${productName}`]
  if (format) parts.push(`(${format})`)
  return whatsappUrl(`${parts.join(' ')}.`)
}

export const PRODUCTS: Product[] = [
  {
    slug: 'jus-gingembre-citron-miel',
    category: 'boissons',
    theme: 'gingembre',
    badge: { fr: 'Best-seller', en: 'Best-seller' },
    nom: {
      fr: 'Jus gingembre-citron au miel',
      en: 'Ginger-Lemon & Honey Juice',
    },
    accroche: {
      fr: 'Le piquant du gingembre, la vivacité du citron, la douceur du miel.',
      en: 'The kick of fresh ginger, the brightness of lemon, the warmth of honey.',
    },
    description: {
      fr: 'Une boisson énergisante et naturelle qui marie le gingembre fraîchement pressé, la fraîcheur du citron et la douceur du miel. Préparée à Kinshasa pour accompagner vos matins, vos repas et vos moments de récupération.',
      en: 'An energizing natural beverage uniting freshly pressed ginger, crisp lemon, and smooth honey. Crafted in Kinshasa for your mornings, meals, and daily wellness routine.',
    },
    highlights: {
      fr: [
        'Ingrédients mis en avant : gingembre, citron, miel',
        'Disponible à l’unité ou en carton pour familles & événements',
        'Livraison rapide à Kinshasa et retrait sur place',
      ],
      en: [
        'Featured ingredients: ginger, lemon, honey',
        'Available individually or by the case for families & events',
        'Fast delivery in Kinshasa and on-site pickup',
      ],
    },
    formats: ['Bouteille individuelle', 'Pack famille', 'Carton / Événement'],
    uses: {
      fr: ['Bien frais dès le matin', 'Accompagnement de repas', 'Pauses bureau & réceptions'],
      en: ['Chilled in the morning', 'Alongside meals', 'Office breaks & receptions'],
    },
    images: ['/images/gingembre-2.webp', '/images/gingembre-1.webp'],
  },
  {
    slug: 'jus-multifruits',
    category: 'boissons',
    theme: 'fruits',
    badge: { fr: 'Rafraîchissant', en: 'Refreshing' },
    nom: {
      fr: 'Jus multifruits',
      en: 'Multifruit Juice',
    },
    accroche: {
      fr: 'Plusieurs fruits réunis dans une même bouteille.',
      en: 'A vibrant blend of fruits gathered in one bottle.',
    },
    description: {
      fr: 'Un jus généreux et fruité, élaboré avec soin pour plaire aux petits comme aux grands. Idéal pour les déjeuners en famille, les pauses gourmandes et les réceptions professionnelles à Kinshasa.',
      en: 'A generous, naturally vibrant fruit blend crafted for both kids and adults. Ideal for family lunches, daily refreshment, and corporate events in Kinshasa.',
    },
    highlights: {
      fr: [
        'Mélange harmonieux de fruits sélectionnés',
        'Format adapté aux particuliers et aux professionnels',
        'Commande directe sur WhatsApp avec confirmation rapide',
      ],
      en: [
        'Harmonious blend of carefully selected fruits',
        'Available for households and businesses',
        'Direct WhatsApp ordering with quick confirmation',
      ],
    },
    formats: ['Bouteille individuelle', 'Pack famille', 'Carton / Événement'],
    uses: {
      fr: ['Goûter des enfants', 'Déjeuners & barbecues', 'Buffets & hôtels'],
      en: ['Kids’ snack time', 'Lunches & gatherings', 'Buffets & hospitality'],
    },
    images: ['/images/multifruits-2.webp', '/images/multifruits-1.webp'],
  },
  {
    slug: 'pate-arachide',
    category: 'cuisine',
    theme: 'arachide',
    badge: { fr: 'Indispensable', en: 'Kitchen Classic' },
    nom: {
      fr: "Pâte d'arachide",
      en: 'Peanut Butter Paste',
    },
    accroche: {
      fr: 'Un classique de nos cuisines.',
      en: 'A timeless staple of Congolese kitchens.',
    },
    description: {
      fr: "Une pâte d'arachide onctueuse et savoureuse qui retrouve le goût authentique des cuisines familiales. Parfaite aussi bien sur une tartine du matin que dans vos sauces traditionnelles et plats mijotés.",
      en: 'A rich, smooth peanut paste capturing the authentic taste of home-cooked family kitchens. Equally delicious spread on morning toast or simmered into classic sauces.',
    },
    highlights: {
      fr: [
        'Ingrédient principal : arachide soigneusement préparée',
        'Goût authentique apprécié des familles',
        'Disponible au pot ou par carton',
      ],
      en: [
        'Main ingredient: carefully prepared peanuts',
        'Authentic homemade flavor loved by families',
        'Available by the jar or by the case',
      ],
    },
    formats: ['Pot standard', 'Format familial', 'Carton / Grossiste'],
    uses: {
      fr: ['Tartines & petits-déjeuners', 'Sauces & plats mijotés', 'Smoothies & pâtisserie'],
      en: ['Toast & breakfast bowls', 'Classic stews & sauces', 'Smoothies & baking'],
    },
    images: ['/images/arachide-2.webp', '/images/arachide-1.webp'],
  },
  {
    slug: 'the-aux-epices',
    category: 'infusions',
    theme: 'the',
    badge: { fr: 'Produit fondateur', en: 'Founder Product' },
    nom: {
      fr: 'Thé aux épices',
      en: 'Spiced Herbal Tea',
    },
    accroche: {
      fr: 'Gingembre, clou de girofle et poivre noir.',
      en: 'Ginger, clove, and black pepper.',
    },
    description: {
      fr: "Le tout premier produit né de l'initiative HYSOPE. Une infusion aromatique et réconfortante associant gingembre, clou de girofle et poivre noir, présentée avec soin pour votre quotidien ou comme cadeau attentionné.",
      en: 'The very first product that launched HYSOPE. A fragrant, warming infusion blending ginger, clove, and black pepper—thoughtfully packaged for daily comfort or gifting.',
    },
    highlights: {
      fr: [
        'Épices : gingembre, clou de girofle, poivre noir',
        'Présentation soignée idéale à offrir',
        'Le produit historique à l’origine du groupe HYSOPE',
      ],
      en: [
        'Spices: ginger, clove, black pepper',
        'Gift-ready presentation',
        'The founding product that started the HYSOPE group',
      ],
    },
    formats: ['Boîte individuelle', 'Pack découverte', 'Carton / Coffret'],
    uses: {
      fr: ['Infusion chaude du matin ou du soir', 'Cadeau pour vos proches', 'Accueil client & hôtellerie'],
      en: ['Morning or evening hot infusion', 'Thoughtful gift box', 'Client welcome & hospitality'],
    },
    images: ['/images/the-2.webp', '/images/the-1.webp', '/images/the-boite.webp'],
  },
]

export const SERVICES: ServiceItem[] = [
  {
    id: 'agroalimentaire',
    nom: { fr: 'Agroalimentaire', en: 'Food & Beverages' },
    texte: {
      fr: "La fabrication et la vente de nos produits : jus gingembre-citron au miel, jus multifruits, pâte d'arachide et thé aux épices.",
      en: 'Production and sale of our signature range: ginger-lemon-honey juice, multifruit juice, peanut paste, and spiced tea.',
    },
    details: {
      fr: ['Vente aux particuliers & familles', 'Approvisionnement pour commerces & hôtels', 'Commandes groupées pour événements'],
      en: ['Direct retail for households', 'Supply for grocery stores & hotels', 'Bulk orders for events'],
    },
    ctaType: 'products',
  },
  {
    id: 'sous-traitance',
    nom: { fr: 'Sous-traitance', en: 'Workforce Outsourcing' },
    texte: {
      fr: "Nous mettons de la main-d'œuvre à la disposition des entreprises. Parlez-nous de votre besoin, nous vous dirons ce que nous pouvons faire.",
      en: 'We provide reliable manpower solutions for businesses. Share your operational needs and our team will tailor a response.',
    },
    details: {
      fr: ['Personnel ponctuel ou régulier', 'Suivi réactif et interlocuteur dédié', 'Adapté aux besoins des entreprises à Kinshasa'],
      en: ['Short-term or ongoing staffing', 'Responsive supervision & single point of contact', 'Tailored for Kinshasa-based enterprises'],
    },
    ctaType: 'quote',
  },
  {
    id: 'fournitures',
    nom: { fr: 'Fournitures et autres', en: 'General Supplies & More' },
    texte: {
      fr: 'Nous fournissons des biens sur demande, aux entreprises comme aux particuliers.',
      en: 'We source and deliver goods on demand for both corporate clients and private households.',
    },
    details: {
      fr: ['Recherche et approvisionnement sur mesure', 'Devis rapide via WhatsApp', 'Service souple pour entreprises & particuliers'],
      en: ['Custom sourcing & procurement', 'Fast quotes via WhatsApp', 'Flexible service for B2B & B2C'],
    },
    ctaType: 'quote',
  },
]

export const TESTIMONIALS: Testimonial[] = [
  {
    nom: 'Grâce M.',
    lieu: 'Gombe, Kinshasa',
    rating: 5,
    texte: {
      fr: "Le jus gingembre-citron au miel est devenu notre boisson du matin à la maison. J'ai commandé sur WhatsApp, la livraison a été rapide.",
      en: 'The ginger-lemon-honey juice has become our morning ritual at home. I ordered on WhatsApp and delivery was fast.',
    },
  },
  {
    nom: 'Patrick K.',
    lieu: 'Limete, Kinshasa',
    rating: 5,
    texte: {
      fr: "La pâte d'arachide a le goût de celle de ma mère. Je la prends maintenant par carton pour toute la famille.",
      en: 'The peanut paste tastes just like my mother’s. I now buy it by the case for the whole family.',
    },
  },
  {
    nom: 'Esther N.',
    lieu: 'Ngaliema, Kinshasa',
    rating: 5,
    texte: {
      fr: "J'offre le thé aux épices à mes proches. Bien présenté, parfumé, et l'équipe répond toujours avec gentillesse.",
      en: 'I gift the spiced tea to my loved ones. Beautifully presented, aromatic, and the team is always kind and responsive.',
    },
  },
]

export const PARTNERS: Partner[] = [
  { nom: 'Kamur Corporation', sigle: 'K', style: 'bg-primary text-sun', sector: { fr: 'Entreprise', en: 'Corporate' } },
  { nom: 'Makis Food', sigle: 'MF', style: 'bg-orange text-background', sector: { fr: 'Restauration', en: 'Food & Dining' } },
  { nom: 'Bon Marché Ngaliema', sigle: 'BM', style: 'bg-sun text-primary', sector: { fr: 'Distribution', en: 'Retail' } },
  { nom: 'Hôtel Lisanga', sigle: 'L', style: 'bg-foreground text-background', sector: { fr: 'Hôtellerie', en: 'Hospitality' } },
]

export const TIMELINE = [
  {
    step: '01',
    title: { fr: "Le besoin d'entreprendre", en: 'The drive to build' },
    desc: {
      fr: "Comme beaucoup de familles, Eddy et Pascaline voulaient construire quelque chose par eux-mêmes : une activité qui leur ressemble et qui crée de la valeur autour d'eux.",
      en: 'Like many families, Eddy and Pascaline wanted to build something of their own—a venture that reflects their values and creates opportunity around them.',
    },
  },
  {
    step: '02',
    title: { fr: "Partir de ce qu'on connaît", en: 'Starting from familiar roots' },
    desc: {
      fr: "Attachés au bien-être de leur famille et de leur entourage, ils se sont tournés vers ce qu'ils avaient sous la main : le gingembre, les fruits, l'arachide, les épices. Des produits du quotidien, présents dans toutes les cuisines.",
      en: 'Committed to the wellbeing of their family and community, they turned to what they knew best: ginger, fruits, peanuts, and spices—everyday staples of every kitchen.',
    },
  },
  {
    step: '03',
    title: { fr: 'Un premier produit', en: 'A first signature product' },
    desc: {
      fr: "Le thé aux épices — gingembre, clou de girofle et poivre noir — a été le point de départ. Puis d'autres idées ont suivi.",
      en: 'The spiced tea—ginger, clove, and black pepper—was the starting point. Soon, more recipes followed.',
    },
  },
  {
    step: '04',
    title: { fr: 'Un groupe, plusieurs activités', en: 'One group, multiple activities' },
    desc: {
      fr: "Aujourd'hui, HYSOPE réunit quatre produits agroalimentaires phares ainsi que des services de sous-traitance et de fourniture de biens pour accompagner entreprises et particuliers.",
      en: 'Today, HYSOPE unites four flagship food & beverage products alongside workforce outsourcing and general supply services for businesses and households.',
    },
  },
]

export const FAQS = [
  {
    q: { fr: 'Comment passer une commande ?', en: 'How do I place an order?' },
    a: {
      fr: 'Ajoutez vos produits au panier sur le site ou cliquez directement sur « Commander sur WhatsApp ». Votre message est pré-rempli et notre équipe vous confirme la disponibilité et la livraison.',
      en: 'Add your items to the cart on the site or click "Order on WhatsApp". Your message is pre-filled and our team confirms availability and delivery.',
    },
  },
  {
    q: { fr: 'Livrez-vous partout à Kinshasa ?', en: 'Do you deliver across Kinshasa?' },
    a: {
      fr: 'Oui, nous organisons la livraison dans les communes de Kinshasa (Gombe, Ngaliema, Limete, etc.) ainsi que le retrait à Maccampagne, Ngaliema.',
      en: 'Yes, we arrange delivery across Kinshasa communes (Gombe, Ngaliema, Limete, etc.) as well as pickup in Maccampagne, Ngaliema.',
    },
  },
  {
    q: { fr: 'Proposez-vous des tarifs en gros ou pour événements ?', en: 'Do you offer bulk or event pricing?' },
    a: {
      fr: 'Oui ! Nos produits sont disponibles par carton pour les familles nombreuses, commerces, hôtels et réceptions. Contactez-nous sur WhatsApp pour un devis rapide.',
      en: 'Yes! Our products are available by the case for large families, retailers, hotels, and events. Contact us on WhatsApp for a fast quote.',
    },
  },
  {
    q: { fr: 'Comment demander un devis pour la sous-traitance ?', en: 'How can I request a workforce outsourcing quote?' },
    a: {
      fr: 'Rendez-vous sur la page Services et remplissez le formulaire rapide de demande de devis. Il ouvre WhatsApp avec votre besoin structuré pour une réponse prioritaire.',
      en: 'Visit the Services page and fill out the quick quote form. It opens WhatsApp with your structured request for a priority response.',
    },
  },
]
