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
  weight?: string
  origin?: string
  preparation?: Record<Lang, string>
  caution?: Record<Lang, string>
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
  legal: 'HYSOPE S.A.S · HYSOPE EDYPAS group',
  producer: 'HYSOPE EDYPAS group',
  origin: 'Made in DRC',
  version: '2.0',
  whatsapp: '243994058720',
  telephone: '+243 810 394 732',
  telephoneAlt: '+243 994 058 720',
  adresse: '37, av. Kalemie, Gombe — Kinshasa, RD Congo',
  adresseAlt: 'N°21, Avenue de la Paix, Ngaliema — Kinshasa, RD Congo',
  founders: 'Eddy et Pascaline Mushamalirwa',
  email: '',
  reseaux: [
    { nom: 'Facebook', url: '' },
    { nom: 'Instagram', url: '' },
    { nom: 'TikTok', url: '' },
  ],
  heroImage: '/images/hero-gamme.webp',
  storyImage: '/images/infusion.webp',
  fournituresHeroImage: '/images/fournitures-hero.jpg',
  fournituresBureauImage: '/images/fournitures-bureau.jpg',
  protocoleImage: '/images/protocole-vip.jpg',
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
    badge: { fr: 'Made in DRC · 150g', en: 'Made in DRC · 150g' },
    weight: '150g',
    origin: 'Made in DRC',
    nom: {
      fr: 'Thé aux épices',
      en: 'Spiced Herbal Tea',
    },
    accroche: {
      fr: 'Clou de girofle, poivre noir et gingembre — 150g.',
      en: 'Clove, black pepper, and ginger — 150g.',
    },
    description: {
      fr: 'Le thé HYSOPE est une spécialité raffinée d’épices naturelles, issue d’une tradition ancienne. Produit par HYSOPE EDYPAS group à Kinshasa, République démocratique du Congo.',
      en: 'HYSOPE Tea is a refined specialty of natural spices rooted in ancient tradition. Produced by HYSOPE EDYPAS group in Kinshasa, Democratic Republic of the Congo.',
    },
    highlights: {
      fr: [
        '150g à base de clou de girofle, poivre noir & gingembre',
        'Spécialité d’épices naturelles issue d’une tradition ancienne',
        'Made in DRC — Produit par HYSOPE EDYPAS group',
      ],
      en: [
        '150g crafted with clove, black pepper & ginger',
        'Natural spice specialty rooted in ancient tradition',
        'Made in DRC — Produced by HYSOPE EDYPAS group',
      ],
    },
    preparation: {
      fr: 'La synergie de ces épices est idéale sous forme de tisane (Infusion Revigorante).',
      en: 'The synergy of these spices is ideal as an herbal tea (Invigorating Infusion).',
    },
    caution: {
      fr: 'Consommer en quantité modérée : ce mélange est sans danger, mais un excès peut causer des brûlures d’estomac ou des troubles gastriques.',
      en: 'Consume in moderation: this blend is safe, though excessive intake may cause heartburn or gastric discomfort.',
    },
    formats: ['150g (Boîte)', 'Pack découverte', 'Carton / Coffret'],
    uses: {
      fr: ['Tisane chaude (Infusion Revigorante)', 'Cadeau pour vos proches', 'Accueil client & hôtellerie'],
      en: ['Hot herbal tea (Invigorating Infusion)', 'Thoughtful gift box', 'Client welcome & hospitality'],
    },
    images: ['/images/the-2.webp', '/images/the-1.webp', '/images/the-boite.webp'],
  },
  {
    slug: 'canel-au-bissap',
    category: 'infusions',
    theme: 'fruits',
    badge: { fr: 'Nouveau · 100% Naturel', en: 'New · 100% Natural' },
    origin: 'Made in DRC',
    nom: {
      fr: 'Canel au bissap',
      en: 'Cinnamon & Bissap Tea',
    },
    accroche: {
      fr: 'Cannelle, bissap, clou de girofle, gingembre frais et poivre noir.',
      en: 'Cinnamon, hibiscus (bissap), clove, fresh ginger, and black pepper.',
    },
    description: {
      fr: 'Une infusion 100% naturelle signée HYSOPE qui réunit la chaleur de la cannelle, la richesse du bissap, le clou de girofle, le gingembre frais et le poivre noir. Idéale sous forme de tisane revigorante.',
      en: 'A 100% natural HYSOPE infusion blending warm cinnamon, rich hibiscus (bissap), clove, fresh ginger, and black pepper—crafted as an invigorating daily herbal tea.',
    },
    highlights: {
      fr: [
        'Ingrédients : cannelle, bissap, clou de girofle, gingembre frais, poivre noir',
        '100% naturel — infusion revigorante',
        'Made in DRC — N°21, Avenue de la Paix, Ngaliema, Kinshasa',
      ],
      en: [
        'Ingredients: cinnamon, bissap (hibiscus), clove, fresh ginger, black pepper',
        '100% natural — invigorating herbal infusion',
        'Made in DRC — N°21, Avenue de la Paix, Ngaliema, Kinshasa',
      ],
    },
    preparation: {
      fr: 'Mettre un sachet par personne, verser de l’eau bouillante et laisser infuser au moins 4 min. Ajoutez du citron (optionnel) et une cuillère de miel selon votre goût. Buvez chaud.',
      en: 'Place one sachet per person, pour boiling water, and steep for at least 4 minutes. Add lemon (optional) and a spoonful of honey to taste. Serve hot.',
    },
    formats: ['Boîte individuelle', 'Pack découverte', 'Carton / Coffret'],
    uses: {
      fr: ['Tisane chaude (au moins 4 min)', 'Avec citron & miel', 'Accueil VIP & cadeaux'],
      en: ['Hot herbal tea (4+ min steep)', 'With lemon & honey', 'VIP hospitality & gifting'],
    },
    images: ['/images/canel-bissap.webp'],
  },
]

export const SERVICES: ServiceItem[] = [
  {
    id: 'fournitures',
    nom: { fr: 'Fournitures et autres', en: 'General Supplies & Procurement' },
    texte: {
      fr: 'Notre cœur de métier : nous sourçons, équipons et livrons des biens sur mesure pour les institutions, entreprises et particuliers — avec rapidité, traçabilité et exigence.',
      en: 'Our flagship division: we source, equip, and deliver tailored goods for institutions, corporations, and households—with speed, traceability, and rigor.',
    },
    details: {
      fr: [
        'Fournitures de bureau, matériel informatique & consommables',
        'Équipements professionnels, EPI & approvisionnement logistique',
        'Sourcing international & local sur cahier des charges',
        'Devis structuré sous 24h et livraison suivie à Kinshasa',
      ],
      en: [
        'Office supplies, IT hardware & corporate consumables',
        'Industrial gear, PPE & operational logistics procurement',
        'Local & international sourcing to specification',
        'Structured quotes within 24h & tracked Kinshasa delivery',
      ],
    },
    ctaType: 'quote',
  },
  {
    id: 'sous-traitance',
    nom: { fr: 'Sous-traitance, Protocole & Maintenance', en: 'Workforce, Protocol & Maintenance' },
    texte: {
      fr: 'De la main-d’œuvre qualifiée au protocole de haut niveau et à la maintenance technique : nous orchestrons le Protocole Événementiel, le Protocole d’État et l’entretien fiable de vos installations.',
      en: 'From vetted teams to world-class protocol and technical maintenance: we deliver Event Protocol, State Protocol, and reliable facility upkeep.',
    },
    details: {
      fr: [
        'Protocole Événementiel : sommets, galas, lancements & accueil VIP',
        'Protocole d’État : cérémonies officielles, préséance & délégations',
        'Maintenance : préventive, corrective, électricité, froid & locaux',
        'Main-d’œuvre dédiée, ponctuelle ou contractuelle, encadrée',
      ],
      en: [
        'Event Protocol: summits, galas, launches & VIP guest flow',
        'State Protocol: official ceremonies, precedence & delegations',
        'Maintenance: preventive, corrective, electrical, HVAC & facilities',
        'Dedicated short-term or contracted workforce with supervision',
      ],
    },
    ctaType: 'quote',
  },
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
]

export interface ProtocolTier {
  id: string
  image: string
  badge: Record<Lang, string>
  title: Record<Lang, string>
  subtitle: Record<Lang, string>
  points: Record<Lang, string[]>
}

export const PROTOCOL_TIERS: ProtocolTier[] = [
  {
    id: 'evenementiel',
    image: '/images/protocole-etat.jpg',
    badge: { fr: 'VIP & Corporate', en: 'VIP & Corporate' },
    title: { fr: 'Protocole Événementiel', en: 'Event Protocol' },
    subtitle: {
      fr: 'Une chorégraphie d’accueil irréprochable pour vos sommets, conférences, galas, mariages de prestige et réceptions d’entreprise.',
      en: 'Seamless guest choreography for summits, conferences, galas, executive receptions, and prestige celebrations.',
    },
    points: {
      fr: [
        'Accueil personnalisé & gestion fluide des flux VIP',
        'Hôtesses et hôtes d’image bilingues (FR / EN)',
        'Placement de table, badges & coordination scénique',
        'Tenue sur mesure aux couleurs de votre événement',
      ],
      en: [
        'Personalized reception & seamless VIP guest flow',
        'Bilingual brand hosts & hostesses (FR / EN)',
        'Seating plans, accreditation & stage coordination',
        'Tailored attire aligned with your event identity',
      ],
    },
  },
  {
    id: 'etat',
    image: '/images/protocole-vip.jpg',
    badge: { fr: 'Institutionnel & Officiel', en: 'Institutional & Official' },
    title: { fr: 'Protocole d’État', en: 'State Protocol' },
    subtitle: {
      fr: 'Rigueur diplomatique, maîtrise des rangs et discrétion absolue pour les cérémonies officielles, institutions publiques et délégations de haut niveau.',
      en: 'Diplomatic rigor, order of precedence mastery, and absolute discretion for official ceremonies, public institutions, and high-level delegations.',
    },
    points: {
      fr: [
        'Respect strict de l’ordre de préséance & du cérémonial',
        'Accueil de délégations, ambassades & personnalités',
        'Coordination discrète avec sécurité & presse officielle',
        'Maîtres de cérémonie et officiers de protocole expérimentés',
      ],
      en: [
        'Strict adherence to order of precedence & ceremonial rules',
        'Reception of delegations, embassies & dignitaries',
        'Discreet coordination with security & official press',
        'Seasoned masters of ceremony & protocol officers',
      ],
    },
  },
  {
    id: 'maintenance',
    image: '/images/fournitures-epi.jpg',
    badge: { fr: 'Technique & Locaux', en: 'Technical & Facilities' },
    title: { fr: 'Maintenance', en: 'Maintenance' },
    subtitle: {
      fr: 'Entretien préventif et correctif pour garantir la continuité, la sécurité et la performance de vos bureaux, hôtels, sites commerciaux et résidences.',
      en: 'Preventive and corrective maintenance ensuring continuity, safety, and peak performance for your offices, hotels, commercial sites, and residences.',
    },
    points: {
      fr: [
        'Maintenance électrique, plomberie & climatisation (froid)',
        'Entretien général des bâtiments, bureaux & espaces VIP',
        'Contrats mensuels de suivi préventif ou interventions rapides',
        'Équipes techniques qualifiées et rapport d’intervention',
      ],
      en: [
        'Electrical, plumbing & HVAC (air conditioning) servicing',
        'General upkeep for buildings, offices & VIP venues',
        'Monthly preventive contracts or rapid on-call repairs',
        'Qualified technicians with clear service reporting',
      ],
    },
  },
]

export const SUPPLY_CATEGORIES = [
  {
    image: '/images/fournitures-bureau.jpg',
    title: { fr: 'Bureau & Administration', en: 'Office & Administration' },
    desc: {
      fr: 'Papeterie exécutive, mobilier, consommables d’impression et équipements de salle de réunion.',
      en: 'Executive stationery, furniture, printing consumables, and boardroom equipment.',
    },
  },
  {
    image: '/images/fournitures-it.jpg',
    title: { fr: 'Informatique & Tech', en: 'IT & Technology' },
    desc: {
      fr: 'Ordinateurs, imprimantes, réseau, onduleurs et accessoires professionnels sur commande.',
      en: 'Laptops, printers, networking gear, UPS units, and business peripherals on demand.',
    },
  },
  {
    image: '/images/fournitures-hero.jpg',
    title: { fr: 'Industrie, EPI & Logistique', en: 'Industrial, PPE & Logistics' },
    desc: {
      fr: 'Équipements de protection individuelle, outillage, kits d’entretien et fournitures de chantier.',
      en: 'Personal protective equipment, tooling, facility maintenance kits, and site supplies.',
    },
  },
  {
    image: '/images/protocole-etat.jpg',
    title: { fr: 'Hôtellerie & Événements', en: 'Hospitality & Events' },
    desc: {
      fr: 'Articles d’accueil, linge, emballages, cadeaux d’entreprise et approvisionnement sur mesure.',
      en: 'Welcome amenities, linens, packaging, corporate gifts, and bespoke sourcing.',
    },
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
    title: { fr: 'L’audace de bâtir', en: 'The audacity to build' },
    desc: {
      fr: 'Ne pas attendre que les standards changent — les créer. HYSOPE S.A.S est né d’une conviction claire : l’excellence locale peut rivaliser avec les plus grandes exigences.',
      en: 'Never wait for standards to rise—set them. HYSOPE S.A.S began with a clear conviction: local excellence can meet the highest benchmarks.',
    },
  },
  {
    step: '02',
    title: { fr: 'L’essentiel, sublimé', en: 'The essential, elevated' },
    desc: {
      fr: 'Fournir avec rigueur. Mobiliser les talents avec respect. Transformer nos richesses avec exigence. Trois leviers complémentaires, une seule promesse : la fiabilité.',
      en: 'Supply with rigor. Mobilize talent with respect. Craft our resources with precision. Three complementary pillars, one promise: reliability.',
    },
  },
  {
    step: '03',
    title: { fr: 'Une signature née d’un geste', en: 'A signature born from craft' },
    desc: {
      fr: 'Du premier thé aux épices — gingembre, girofle, poivre noir — à la fourniture sur mesure et à la sous-traitance, chaque activité obéit à la même discipline.',
      en: 'From our first spiced tea—ginger, clove, black pepper—to tailored procurement and workforce solutions, every division follows the same discipline.',
    },
  },
  {
    step: '04',
    title: { fr: 'Une maison congolaise d’avenir', en: 'A Congolese house built for tomorrow' },
    desc: {
      fr: 'Aujourd’hui, HYSOPE S.A.S accompagne les entreprises et les foyers de Kinshasa avec une ambition simple et durable : élever le standard, un engagement à la fois.',
      en: 'Today, HYSOPE S.A.S serves Kinshasa’s businesses and households with a lasting ambition: raise the standard, one commitment at a time.',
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
