export interface Product {
  id: string;
  name: string;
  brand: string;
  price: number;
  priceText: string;
  regularPrice: number | null;
  regularPriceText: string | null;
  discount: string | null;
  isNew: boolean;
  image: string;
  hoverImage: string | null;
  url: string;
  categorySlug: string;
  sections: string[];
}

export interface MegaMenuSubItem {
  label: string;
  url: string;
  slug: string;
}

export interface MegaMenuCategory {
  label: string;
  url: string;
  slug: string;
  subcategories: {
    label: string;
    url: string;
    slug: string;
    items: MegaMenuSubItem[];
  }[];
}

export interface CategoryCircleItem {
  id: string;
  name: string;
  count: number;
  image: string;
  slug: string;
  filterKey: string;
}

export interface BannerSlide {
  id: string;
  title: string;
  image: string;
  linkType: 'brand' | 'search' | 'category' | 'babyshop' | 'ingredients';
  filterValue: string;
}

export interface ActiveIngredientCard {
  id: string;
  name: string;
  slug: string;
  image: string;
  keywords: string[];
}

export interface BrandLogo {
  id: string;
  name: string;
  image: string;
  searchKey: string;
}

export interface ServicePillar {
  id: string;
  title: string;
  description: string;
  image: string;
  phone?: string;
}

export interface MagazineArticle {
  id: string;
  day: string;
  month: string;
  title: string;
  excerpt: string;
  fullContent: string[];
  image: string;
  category: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface CatalogFilter {
  type: 'all' | 'category' | 'brand' | 'search' | 'ingredient' | 'promo' | 'new' | 'babyshop';
  value: string;
  label: string;
}
