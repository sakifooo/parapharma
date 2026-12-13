import type {
  ActiveIngredientCard,
  BannerSlide,
  BrandLogo,
  CategoryCircleItem,
  MagazineArticle,
  ServicePillar,
} from '../types/store';

export const BRAND_ASSETS = {
  logo: 'https://www.paranewera.com/img/new-era-parapharmacie-logo-1673535574.jpg',
  favicon: 'https://www.paranewera.com/img/favicon.ico?1675202492',
  paymentBadge: 'https://www.paranewera.com/modules/tvcmspaymenticon/views/img/paiement_x2_1.png',
  footerBg: 'https://www.paranewera.com/modules/tvcmscustomsetting/views/img/demo_img_3.png',
  advanceBg: 'https://www.paranewera.com/modules/tvcmsadvanceblock/views/img/demo_main_img.png',
  advanceSideImg: 'https://www.paranewera.com/modules/tvcmsadvanceblock/views/img/demo_main_block_img.png',
  koreanCornerBanner: 'https://www.paranewera.com/modules/tvcmstabproduct3/views/img/K%20BEAUTY%202.png',
  sleepBanner: 'https://www.paranewera.com/modules/tvcmstabproduct3/views/img/Dormir%20la%20nuit%2C_20241220184821.png',
};

export const STORE_INFO = {
  name: 'New Era Parapharmacie',
  shortPhone: '05 24 42 38 23',
  whatsappPhone: '+212777777575',
  whatsappLink: 'https://wa.me/212777777575',
  callbackPhone: '0524447835',
  email: 'paranewera@gmail.com',
  address: 'MA-1 IMMEUBLE NAKHIL 3, RUE RODA, Gueliz Marrakech Maroc',
  mapsUrl: 'https://g.page/parapharmacie-new-era?share',
  facebookUrl: 'https://www.facebook.com/neweraparapharmacie/',
  instagramUrl: 'https://www.instagram.com/para_new_era/',
  freeDeliveryThreshold: 700,
};

export const BANNERS: Record<string, BannerSlide> = {
  heroIsdin: {
    id: 'hero-isdin',
    title: 'Offre hiver ISDIN et trousse offerte',
    image:
      'https://www.paranewera.com/modules/tvcmsslid5/views/img/09bcc7c9117f6bb72a15_Offre%20hiver%20ISDIN%20et%20trousse%20offerte.png',
    linkType: 'search',
    filterValue: 'ISDIN OFFRE FUSION',
  },
  isdinAcniben: {
    id: 'isdin-acniben',
    title: 'ISDIN Offre Acniben — Soins Anti-Imperfections',
    image:
      'https://www.paranewera.com/modules/tvcmsslid4/views/img/726eb23fd14df260816f_01.png',
    linkType: 'search',
    filterValue: 'ISDIN OFFRE ACNIBEN',
  },
  isdinSerum: {
    id: 'isdin-serum',
    title: 'Offre hivernale ISDIN avec trousse offerte — Sérums',
    image:
      'https://www.paranewera.com/modules/tvcmsslid2/views/img/b1c06c6dae1a3d5cf9a8_Offre%20hivernale%20ISDIN%20avec%20trousse%20offerte.png',
    linkType: 'search',
    filterValue: 'ISDIN',
  },
  filorgaBlack: {
    id: 'filorga-black',
    title: 'Offre Filorga — Soins Anti-Âge Haute Performance',
    image:
      'https://www.paranewera.com/modules/tvcmsslid6/views/img/246fde4845d37c5fe1f1_Offre%20Filorga%20%C3%A9l%C3%A9gante%20sur%20fond%20noir.png',
    linkType: 'brand',
    filterValue: 'FILORGA',
  },
  bebeMaman: {
    id: 'bebe-maman',
    title: 'Bébé & Maman — Découvrez notre espace BabyShop',
    image:
      'https://www.paranewera.com/modules/tvcmsslider/views/img/cce1a882378c910a8ab1_BEBE%20MAMAN.jpg',
    linkType: 'babyshop',
    filterValue: 'babyshop',
  },
  ingredientsActifs: {
    id: 'ingredients-actifs',
    title: 'Ingrédients Actifs — L’expertise dermo-cosmétique ciblée',
    image:
      'https://www.paranewera.com/modules/tvcmsslid3/views/img/c371db9213cd223dbc03_INGR%C3%89DIENTS%20ACTIFS%202%20%281%29.jpg',
    linkType: 'ingredients',
    filterValue: 'actifs',
  },
};

export const CATEGORY_CIRCLES: CategoryCircleItem[] = [
  {
    id: 'cat-promos',
    name: 'Promos',
    count: 71,
    image: 'https://www.paranewera.com/modules/tvcmscategoryslider/views/img/hp-action.png',
    slug: 'promos',
    filterKey: 'promo',
  },
  {
    id: 'cat-parfums',
    name: 'Parfums',
    count: 114,
    image: 'https://www.paranewera.com/modules/tvcmscategoryslider/views/img/hp-perfumes.png',
    slug: 'parfums',
    filterKey: 'parfum',
  },
  {
    id: 'cat-maquillage',
    name: 'Maquillage',
    count: 354,
    image: 'https://www.paranewera.com/modules/tvcmscategoryslider/views/img/hp-makeup.png',
    slug: 'maquillage',
    filterKey: 'maquillage',
  },
  {
    id: 'cat-visage',
    name: 'Visage',
    count: 648,
    image: 'https://www.paranewera.com/modules/tvcmscategoryslider/views/img/hp-skin.png',
    slug: 'visage',
    filterKey: 'visage',
  },
  {
    id: 'cat-corps',
    name: 'Corps',
    count: 335,
    image: 'https://www.paranewera.com/modules/tvcmscategoryslider/views/img/hp-body.png',
    slug: 'corps',
    filterKey: 'corps',
  },
  {
    id: 'cat-solaires',
    name: 'Solaires',
    count: 871,
    image: 'https://www.paranewera.com/modules/tvcmscategoryslider/views/img/slnko.png',
    slug: 'solaires',
    filterKey: 'solaires',
  },
  {
    id: 'cat-cheveux',
    name: 'Cheveux',
    count: 3,
    image: 'https://www.paranewera.com/modules/tvcmscategoryslider/views/img/CAPILL-page-001.jpg',
    slug: 'cheveux',
    filterKey: 'cheveux',
  },
  {
    id: 'cat-dents',
    name: 'Dents',
    count: 446,
    image: 'https://www.paranewera.com/modules/tvcmscategoryslider/views/img/hp-category-teeth.png',
    slug: 'hygiene-buccodentaire',
    filterKey: 'dents',
  },
  {
    id: 'cat-minceur',
    name: 'Minceur',
    count: 494,
    image: 'https://www.paranewera.com/modules/tvcmscategoryslider/views/img/afslanken.jpg',
    slug: 'minceur',
    filterKey: 'minceur',
  },
  {
    id: 'cat-homme',
    name: 'HOMME',
    count: 66,
    image: 'https://www.paranewera.com/modules/tvcmscategoryslider/views/img/hp-men.png',
    slug: 'homme',
    filterKey: 'homme',
  },
  {
    id: 'cat-complements',
    name: 'Compléments Alimentaires',
    count: 718,
    image: 'https://www.paranewera.com/modules/tvcmscategoryslider/views/img/COMPLE-page-001.jpg',
    slug: 'complements-alimentaires',
    filterKey: 'complements-alimentaires',
  },
];

export const ACTIVE_INGREDIENTS: ActiveIngredientCard[] = [
  {
    id: 'vitamine-c',
    name: 'Vitamine C',
    slug: 'vitamine-c',
    image: 'https://www.paranewera.com/modules/tvcmsimagelinks2/views/img/VITAMINE%20C.jpg',
    keywords: ['vitamine c', 'vitamin c', 'c10', 'éclat', 'antioxydant'],
  },
  {
    id: 'acide-glycolique',
    name: 'Acide Glycolique',
    slug: 'acide-glycolique',
    image: 'https://www.paranewera.com/modules/tvcmsimagelinks2/views/img/GLYCOLIQ.jpg',
    keywords: ['glycol', 'aha', 'exfoliant', 'peeling', 'acide'],
  },
  {
    id: 'niacinamide',
    name: 'Niacinamide',
    slug: 'niacinamide',
    image: 'https://www.paranewera.com/modules/tvcmsimagelinks2/views/img/NIACINAMIDE.jpg',
    keywords: ['niacinamide', 'b3', 'taches', 'imperfections', 'anua'],
  },
  {
    id: 'retinol',
    name: 'Rétinol',
    slug: 'retinol',
    image: 'https://www.paranewera.com/modules/tvcmsimagelinks2/views/img/RETINOL%20%281%29.jpg',
    keywords: ['retinol', 'rétinol', 'anti-âge', 'rides', 'collagen'],
  },
  {
    id: 'acide-salicylique',
    name: 'Acide Salicylique',
    slug: 'acide-salicylique',
    image: 'https://www.paranewera.com/modules/tvcmsimagelinks2/views/img/SALICYLIQ.jpg',
    keywords: ['salicyl', 'bha', 'acniben', 'acné', 'imperfections', 'cleanance'],
  },
  {
    id: 'acide-hyaluronique',
    name: 'Acide Hyaluronique',
    slug: 'acide-hyaluronique',
    image: 'https://www.paranewera.com/modules/tvcmsimagelinks2/views/img/HYALURONIQ.jpg',
    keywords: ['hyaluron', 'hydrat', 'b5', 'cicaplast', 'repulpant'],
  },
];

export const BRAND_LOGOS: BrandLogo[] = [
  {
    id: 'erborian',
    name: 'ERBORIAN',
    image: 'https://www.paranewera.com/modules/tvcmsbrandlist/views/img/c49ed9-erborian.png',
    searchKey: 'ERBORIAN',
  },
  {
    id: 'clinique',
    name: 'Clinique',
    image: 'https://www.paranewera.com/modules/tvcmsbrandlist/views/img/Clinique-Embleme.png',
    searchKey: 'CLINIQUE',
  },
  {
    id: 'cerave',
    name: 'CERAVE',
    image: 'https://www.paranewera.com/modules/tvcmsbrandlist/views/img/CER.png',
    searchKey: 'CERAVE',
  },
  {
    id: 'caudalie',
    name: 'Caudalie',
    image: 'https://www.paranewera.com/modules/tvcmsbrandlist/views/img/Caudalie-Logo.png',
    searchKey: 'CAUDALIE',
  },
  {
    id: 'eucerin',
    name: 'Eucerin',
    image: 'https://www.paranewera.com/modules/tvcmsbrandlist/views/img/images.png',
    searchKey: 'EUCERIN',
  },
  {
    id: 'isdin',
    name: 'ISDIN',
    image: 'https://www.paranewera.com/modules/tvcmsbrandlist/views/img/isdin-logo.png',
    searchKey: 'ISDIN',
  },
  {
    id: 'bioderma',
    name: 'Bioderma',
    image: 'https://www.paranewera.com/modules/tvcmsbrandlist/views/img/Bioderma%20logo.png',
    searchKey: 'BIODERMA',
  },
  {
    id: 'patyka',
    name: 'PATYKA',
    image: 'https://www.paranewera.com/modules/tvcmsbrandlist/views/img/PATYKA_LOGO_HD-01_20240917170950.png',
    searchKey: 'PATYKA',
  },
  {
    id: 'nuxe',
    name: 'NUXE',
    image: 'https://www.paranewera.com/modules/tvcmsbrandlist/views/img/nuxe-logo-removebg-preview-2.png',
    searchKey: 'NUXE',
  },
  {
    id: 'la-roche-posay',
    name: 'La Roche-Posay',
    image: 'https://www.paranewera.com/modules/tvcmsbrandlist/views/img/RPRP.png',
    searchKey: 'ROCHE',
  },
  {
    id: 'uriage',
    name: 'Uriage',
    image: 'https://www.paranewera.com/modules/tvcmsbrandlist/views/img/uriage.png',
    searchKey: 'URIAGE',
  },
  {
    id: 'avene',
    name: 'Avène',
    image: 'https://www.paranewera.com/modules/tvcmsbrandlist/views/img/AVENE.png',
    searchKey: 'AVENE',
  },
  {
    id: 'darphin',
    name: 'Darphin',
    image: 'https://www.paranewera.com/modules/tvcmsbrandlist/views/img/Darphin-Logo_20230308013431.png',
    searchKey: 'DARPHIN',
  },
  {
    id: 'revitalash',
    name: 'REVITALASH',
    image: 'https://www.paranewera.com/modules/tvcmsbrandlist/views/img/RevitaLash-Logo-5a522ae0.png',
    searchKey: 'REVITALASH',
  },
  {
    id: 'olaplex',
    name: 'OLAPLEX',
    image: 'https://www.paranewera.com/modules/tvcmsbrandlist/views/img/olaplex.png',
    searchKey: 'OLAPLEX',
  },
  {
    id: 'roger-gallet',
    name: 'Roger & Gallet',
    image: 'https://www.paranewera.com/modules/tvcmsbrandlist/views/img/LOGO%20ROGER%20G-page-001%20%281%29.jpg',
    searchKey: 'ROGER',
  },
  {
    id: 'vichy',
    name: 'Vichy',
    image: 'https://www.paranewera.com/modules/tvcmsbrandlist/views/img/VVV_20230308013917.png',
    searchKey: 'VICHY',
  },
  {
    id: 'ducray',
    name: 'Ducray',
    image: 'https://www.paranewera.com/modules/tvcmsbrandlist/views/img/IMG_6769.png',
    searchKey: 'DUCRAY',
  },
  {
    id: 'dercos',
    name: 'Dercos',
    image: 'https://www.paranewera.com/modules/tvcmsbrandlist/views/img/DERCCC_20230308013853.png',
    searchKey: 'DERCOS',
  },
  {
    id: 'klorane',
    name: 'Klorane',
    image: 'https://www.paranewera.com/modules/tvcmsbrandlist/views/img/KLOR.png',
    searchKey: 'KLORANE',
  },
  {
    id: 'heliocare',
    name: 'Heliocare',
    image: 'https://www.paranewera.com/modules/tvcmsbrandlist/views/img/HELIOCA.png',
    searchKey: 'HELIOCARE',
  },
];

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    id: 'authenticite',
    title: 'AUTHENTICITÉ GARANTIE',
    description: 'Un shopping en toute confiance avec des produits authentiques',
    image: 'https://www.paranewera.com/modules/tvcmscustomerservices/views/img/GARANTIE.png',
  },
  {
    id: 'paiement',
    title: 'PAIEMENT EN LIGNE',
    description: '100 % Sécurisé',
    image: 'https://www.paranewera.com/modules/tvcmscustomerservices/views/img/PAIEMENT.png',
  },
  {
    id: 'livraison',
    title: 'LIVRAISON PARTOUT AU MAROC',
    description: 'Des livraisons à domicile, Gratuites ou à prix réduits',
    image: 'https://www.paranewera.com/modules/tvcmscustomerservices/views/img/LIVRAISON.png',
  },
  {
    id: 'client',
    title: 'SERVICE À LA CLIENTÈLE',
    description: 'Rejoignez Notre service à la clientèle au: +212777777575',
    image: 'https://www.paranewera.com/modules/tvcmscustomerservices/views/img/CLIENT.png',
    phone: '+212777777575',
  },
];

export const MAGAZINE_ARTICLES: MagazineArticle[] = [
  {
    id: 'protection-solaire',
    day: '09',
    month: 'Jun',
    title: 'Conseils pour choisir la meilleure protection solaire et préserver votre peau',
    excerpt:
      "Meilleure façon de prendre soin de votre peau et de la protéger contre les effets néfastes des rayons UV est d'utiliser une protection solaire...",
    fullContent: [
      "Choisir une protection solaire adaptée à son phototype et à la nature de sa peau (grasse, mixte, sèche ou sensible) est essentiel pour prévenir le photovieillissement, les taches pigmentaires et les dommages cellulaires.",
      "Privilégiez un indice SPF 50+ offrant une large couverture UVA/UVB. Pour les peaux grasses ou sujettes aux imperfections, optez pour une texture fluide toucher sec ou fusion water (comme ISDIN Fusion Water ou Eucerin Oil Control).",
      "Renouvelez l'application toutes les deux heures en cas d'exposition directe, et après chaque baignade.",
    ],
    image: 'https://www.paranewera.com/modules/tvcmsblog/views/img/small-blog-protection-solaire-new-era.png',
    category: 'Solaires & Prévention',
  },
  {
    id: 'griffonia-5htp',
    day: '09',
    month: 'May',
    title: '"Le Griffonia : un antidépresseur naturel efficace et sans effet secondaire"',
    excerpt: 'LE 5-HTP CONTRIBUE À GUÉRIR LA DÉPRESSION',
    fullContent: [
      "Le Griffonia simplicifolia est une plante africaine dont les graines sont naturellement riches en 5-HTP (5-hydroxytryptophane), le précurseur direct de la sérotonine dans l'organisme.",
      "Utilisé en phytothérapie pour soutenir l'équilibre émotionnel, la qualité du sommeil et réduire le stress passager, il s'associe souvent au magnésium marin ou à la mélatonine dans nos formules Sommeil & Sérénité.",
      "Demandez conseil à nos pharmaciens à Guéliz Marrakech avant toute cure, notamment en cas de traitement médical en cours.",
    ],
    image: 'https://www.paranewera.com/modules/tvcmsblog/views/img/small-griffonia-integratore-per-umore.jpg',
    category: 'Compléments & Bien-être',
  },
  {
    id: 'peau-sensible',
    day: '19',
    month: 'Apr',
    title: 'ROUTINE POUR VOTRE PEAU SENSIBLE',
    excerpt: 'UNE CONDITION CUTANÉE QUI SE MANIFESTE PAR UNE RÉACTIVITÉ ACCRUE DE LA PEAU',
    fullContent: [
      "Une peau sensible réagit de façon excessive aux agressions extérieures (vent, calcaire, variations thermiques, cosmétiques irritants) par des tiraillements, rougeurs ou picotements.",
      "Adoptez une routine minimaliste en 3 étapes : nettoyage ultra-doux sans savon, eau thermale apaisante et soin barrière enrichi en panthénol (vitamine B5), céramides ou niacinamide.",
      "Retrouvez chez New Era Parapharmacie les gammes expertes La Roche-Posay Toleriane/Cicaplast, Avène Tolérance et CeraVe.",
    ],
    image: 'https://www.paranewera.com/modules/tvcmsblog/views/img/small-hydrater-peau-sensible-recettes-naturell.jpg',
    category: 'Dermocosmétique',
  },
];
