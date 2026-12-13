import React, { useMemo, useState } from 'react';
import {
  ChevronDown,
  Heart,
  Menu,
  Phone,
  Search,
  ShoppingBag,
  Truck,
  User,
  X,
} from 'lucide-react';
import { MEGA_MENU } from '../data/navigation';
import { BRAND_ASSETS, BRAND_LOGOS, STORE_INFO } from '../data/storefront';
import type { CatalogFilter, Product } from '../types/store';

interface HeaderProps {
  products: Product[];
  cartCount: number;
  cartSubtotalText: string;
  wishlistCount: number;
  activeFilter: CatalogFilter | null;
  onSelectFilter: (filter: CatalogFilter | null) => void;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
  onOpenAccount: () => void;
  onQuickViewProduct: (product: Product) => void;
}

export const Header: React.FC<HeaderProps> = ({
  products,
  cartCount,
  cartSubtotalText,
  wishlistCount,
  activeFilter,
  onSelectFilter,
  onOpenCart,
  onOpenWishlist,
  onOpenAccount,
  onQuickViewProduct,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const [hoveredCat, setHoveredCat] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [expandedMobileCat, setExpandedMobileCat] = useState<string | null>(null);

  const liveSearchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (q.length < 2) return { products: [], brands: [] };
    const matchedProducts = products
      .filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.categorySlug.toLowerCase().includes(q)
      )
      .slice(0, 6);
    const matchedBrands = BRAND_LOGOS.filter((b) =>
      b.name.toLowerCase().includes(q)
    ).slice(0, 4);
    return { products: matchedProducts, brands: matchedBrands };
  }, [searchQuery, products]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    if (!q) {
      onSelectFilter(null);
      return;
    }
    setSearchFocused(false);
    onSelectFilter({ type: 'search', value: q, label: `Recherche : "${q}"` });
  };

  const handleCategoryClick = (label: string, slug: string) => {
    setHoveredCat(null);
    setMobileMenuOpen(false);
    if (slug === 'produits-coreens') {
      onSelectFilter({ type: 'category', value: 'koreanCorner', label: 'Produits Coréens' });
      return;
    }
    if (slug === 'promos') {
      onSelectFilter({ type: 'promo', value: 'promo', label: 'Promotions & Offres' });
      return;
    }
    if (slug === 'brands') {
      const el = document.getElementById('nos-marques');
      if (el) {
        onSelectFilter(null);
        setTimeout(() => el.scrollIntoView({ behavior: 'smooth' }), 60);
      }
      return;
    }
    onSelectFilter({ type: 'category', value: slug, label });
  };

  return (
    <header className="w-full bg-white shadow-xs relative z-40">
      {/* Top Announcement & Utility Bar */}
      <div className="bg-[#EFEFEF] border-b border-gray-200 text-xs">
        <div className="max-w-[1440px] mx-auto px-4 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2">
          {/* Phone Support */}
          <a
            href={`tel:${STORE_INFO.shortPhone.replace(/\s+/g, '')}`}
            className="flex items-center gap-1.5 text-[#222222] hover:text-[#752f72] transition-colors whitespace-nowrap shrink-0"
          >
            <Phone className="w-3.5 h-3.5 text-[#752f72]" />
            <span className="text-gray-600 hidden sm:inline">24/7 Support</span>
            <span className="font-semibold tabular-nums">{STORE_INFO.shortPhone}</span>
          </a>

          {/* Delivery Banner */}
          <div className="flex items-center justify-center gap-2 text-[11px] sm:text-xs font-medium italic text-center order-3 lg:order-2 w-full lg:w-auto">
            <Truck className="w-3.5 h-3.5 text-[#752f72] shrink-0 hidden sm:inline" />
            <span>
              <strong className="text-black">LIVRAISON</strong>{' '}
              <strong className="text-[#bb0d79]">GRATUITE LE MÊME JOUR</strong>{' '}
              <span className="text-gray-700">--&gt; Marrakech</span>
            </span>
            <span className="text-gray-400 hidden sm:inline">|</span>
            <span className="hidden sm:inline">
              <strong className="text-black">LIVRAISON</strong>{' '}
              <strong className="text-[#8f28fe]">OFFERTE</strong>{' '}
              <span className="text-gray-700">dès 700 DH d&apos;achat --&gt; Hors Marrakech</span>
            </span>
          </div>

          {/* BabyShop Switcher */}
          <button
            type="button"
            onClick={() =>
              onSelectFilter({
                type: 'babyshop',
                value: 'babyshop',
                label: 'BabyShop Boutique — Bébé & Maman',
              })
            }
            className="flex items-center gap-1.5 text-[11px] font-semibold tracking-wide text-[#222222] hover:text-[#752f72] transition-colors whitespace-nowrap shrink-0 order-2 lg:order-3 cursor-pointer"
          >
            <span>BABYSHOP BOUTIQUE</span>
            <svg
              viewBox="0 0 256 256"
              className="w-4 h-4 fill-current"
              aria-hidden="true"
            >
              <path d="M236,167.3c-5.5,0-10-4.5-10-10l0.3-58.8c0-11.1-8.7-19.7-19.7-19.7H59.2l34.5,31.3l-14.1,14.2L19.8,69l52.1-56.1l13.9,13.9L56,59.2h150.7c22,0,39.3,15.9,39.3,38v60.1C246,162.8,241.5,167.3,236,167.3z M29.7,108.3V128v39.3c0,10.9,8.8,19.7,19.7,19.7h153.2l-32.4-32.4l13.9-13.9l49.2,49.2l-49.2,53.2l-13.9-13.9l22.9-22.5H49.3C27.6,206.7,10,189,10,167.3V128v-9.8v-9.8c0-5.4,4.4-9.8,9.8-9.8C25.3,98.5,29.7,102.9,29.7,108.3z" />
            </svg>
          </button>
        </div>
      </div>

      {/* Main Header: Logo + Search + Actions */}
      <div className="max-w-[1440px] mx-auto px-4 lg:px-8 py-3.5 flex items-center justify-between gap-4 lg:gap-8">
        {/* Mobile menu trigger + Logo */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="lg:hidden p-2 -ml-2 text-[#222222] hover:text-[#752f72] transition-colors"
            aria-label="Ouvrir le menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              onSelectFilter(null);
            }}
            className="flex items-center focus:outline-none cursor-pointer"
            title="New Era Parapharmacie — Accueil"
          >
            <img
              src={BRAND_ASSETS.logo}
              alt="New Era Parapharmacie"
              referrerPolicy="no-referrer"
              className="h-9 sm:h-11 w-auto object-contain"
            />
          </button>
        </div>

        {/* Search Bar with Live Autocomplete (Jolisearch style) */}
        <div className="hidden md:block flex-1 max-w-xl relative">
          <form
            onSubmit={handleSearchSubmit}
            className="flex items-center bg-[#F5F5F7] border border-gray-200 focus-within:border-[#752f72] focus-within:bg-white rounded-full px-4 py-2 transition-colors"
          >
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setSearchFocused(true)}
              onBlur={() => setTimeout(() => setSearchFocused(false), 180)}
              placeholder="Rechercher un produit, une marque (ISDIN, CeraVe, Nuxe...)"
              className="w-full bg-transparent text-sm text-[#222222] placeholder-gray-500 focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="p-1 text-gray-400 hover:text-gray-700"
                aria-label="Effacer la recherche"
              >
                <X className="w-4 h-4" />
              </button>
            )}
            <button
              type="submit"
              className="ml-2 p-1.5 rounded-full bg-[#752f72] text-white hover:bg-[#5c2259] transition-colors cursor-pointer"
              aria-label="Rechercher"
            >
              <Search className="w-4 h-4" />
            </button>
          </form>

          {/* Live Search Dropdown */}
          {searchFocused &&
            searchQuery.trim().length >= 2 &&
            (liveSearchResults.products.length > 0 ||
              liveSearchResults.brands.length > 0) && (
              <div className="absolute left-0 right-0 top-full mt-2 bg-white border border-gray-200 rounded-xl shadow-xl overflow-hidden z-50">
                {liveSearchResults.brands.length > 0 && (
                  <div className="px-4 py-2.5 bg-gray-50 border-b border-gray-100">
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-gray-500 mb-1.5">
                      Nos marques
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {liveSearchResults.brands.map((b) => (
                        <button
                          key={b.id}
                          type="button"
                          onMouseDown={() => {
                            setSearchFocused(false);
                            onSelectFilter({
                              type: 'brand',
                              value: b.searchKey,
                              label: `Marque : ${b.name}`,
                            });
                          }}
                          className="text-xs font-medium px-2.5 py-1 bg-white border border-gray-200 rounded-md hover:border-[#752f72] hover:text-[#752f72] transition-colors"
                        >
                          {b.name}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
                {liveSearchResults.products.length > 0 && (
                  <div className="divide-y divide-gray-100">
                    <div className="px-4 py-2 text-[11px] font-semibold uppercase tracking-wider text-gray-500">
                      Nos produits
                    </div>
                    {liveSearchResults.products.map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        onMouseDown={() => {
                          setSearchFocused(false);
                          onQuickViewProduct(p);
                        }}
                        className="w-full px-4 py-2.5 flex items-center gap-3 hover:bg-gray-50 text-left transition-colors"
                      >
                        <img
                          src={p.image}
                          alt={p.name}
                          referrerPolicy="no-referrer"
                          className="w-11 h-11 object-contain rounded border border-gray-100 bg-white shrink-0"
                        />
                        <div className="min-w-0 flex-1">
                          <div className="text-xs font-medium text-[#222222] truncate">
                            {p.name}
                          </div>
                          <div className="text-xs font-semibold text-[#752f72] tabular-nums mt-0.5">
                            {p.priceText}
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                )}
                <button
                  type="button"
                  onMouseDown={() => {
                    const q = searchQuery.trim();
                    setSearchFocused(false);
                    onSelectFilter({ type: 'search', value: q, label: `Recherche : "${q}"` });
                  }}
                  className="w-full py-2.5 text-center text-xs font-semibold text-[#752f72] bg-[#752f72]/5 hover:bg-[#752f72]/10 transition-colors"
                >
                  Montrer tous les résultats &raquo;
                </button>
              </div>
            )}
        </div>

        {/* Account, Wishlist, Cart Actions */}
        <div className="flex items-center gap-3 sm:gap-5 shrink-0">
          <button
            type="button"
            onClick={onOpenWishlist}
            className="relative flex items-center gap-1.5 text-sm text-[#222222] hover:text-[#752f72] transition-colors p-1.5 cursor-pointer"
            title="Liste de souhaits"
          >
            <Heart className="w-5 h-5" />
            <span className="hidden xl:inline text-xs font-medium whitespace-nowrap">
              Souhaits
            </span>
            {wishlistCount > 0 && (
              <span className="inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded-full bg-[#bb0d79] text-white text-[10px] font-bold tabular-nums">
                {wishlistCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={onOpenAccount}
            className="flex items-center gap-1.5 text-sm text-[#222222] hover:text-[#752f72] transition-colors p-1.5 cursor-pointer"
            title="Mon compte"
          >
            <User className="w-5 h-5" />
            <span className="hidden xl:inline text-xs font-medium whitespace-nowrap">
              Mon compte
            </span>
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            className="flex items-center gap-2 bg-[#752f72] hover:bg-[#5c2259] text-white px-3.5 py-2 rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <div className="relative">
              <ShoppingBag className="w-4 h-4" />
              <span className="absolute -top-2 -right-2 min-w-[16px] h-4 px-1 rounded-full bg-[#bb0d79] text-white text-[10px] font-bold flex items-center justify-center tabular-nums">
                {cartCount}
              </span>
            </div>
            <span className="text-xs font-semibold tabular-nums hidden sm:inline">
              {cartSubtotalText}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Search Bar */}
      <div className="md:hidden px-4 pb-3">
        <form
          onSubmit={handleSearchSubmit}
          className="flex items-center bg-[#F5F5F7] border border-gray-200 rounded-full px-3.5 py-2"
        >
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Rechercher un produit, une marque..."
            className="w-full bg-transparent text-sm text-[#222222] focus:outline-none"
          />
          <button type="submit" className="text-[#752f72] p-1" aria-label="Rechercher">
            <Search className="w-4 h-4" />
          </button>
        </form>
      </div>

      {/* Desktop Sticky Mega Menu Bar (#EFEFEF) */}
      <nav
        className="hidden lg:block bg-[#EFEFEF] border-y border-gray-200 sticky top-0 z-30"
        onMouseLeave={() => setHoveredCat(null)}
      >
        <div className="max-w-[1440px] mx-auto px-4 lg:px-8 relative">
          <ul className="flex items-center justify-between gap-1 overflow-x-auto no-scrollbar">
            {MEGA_MENU.map((cat) => {
              const isActive =
                activeFilter?.type === 'category' && activeFilter.value === cat.slug;
              const isPromo = cat.slug === 'promos';
              return (
                <li
                  key={cat.slug}
                  onMouseEnter={() => setHoveredCat(cat.slug)}
                  className="shrink-0"
                >
                  <button
                    type="button"
                    onClick={() => handleCategoryClick(cat.label, cat.slug)}
                    className={`px-2.5 py-3 text-[11.5px] font-semibold tracking-wide uppercase flex items-center gap-1 transition-colors whitespace-nowrap cursor-pointer border-b-2 ${
                      isActive
                        ? 'border-[#752f72] text-[#752f72]'
                        : isPromo
                        ? 'border-transparent text-[#bb0d79] hover:text-[#752f72]'
                        : 'border-transparent text-[#222222] hover:text-[#752f72]'
                    }`}
                  >
                    <span>{cat.label}</span>
                    {cat.subcategories.length > 0 && (
                      <ChevronDown className="w-3 h-3 opacity-60" />
                    )}
                  </button>
                </li>
              );
            })}
          </ul>

          {/* Mega Menu Dropdown Panel */}
          {hoveredCat &&
            (() => {
              const activeCat = MEGA_MENU.find((c) => c.slug === hoveredCat);
              if (!activeCat || activeCat.subcategories.length === 0) return null;
              return (
                <div className="absolute left-4 right-4 top-full bg-white border border-gray-200 shadow-2xl rounded-b-xl p-6 z-50 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                  {activeCat.subcategories.map((sub) => (
                    <div key={sub.slug}>
                      <button
                        type="button"
                        onClick={() => handleCategoryClick(sub.label, sub.slug)}
                        className="text-xs font-bold uppercase tracking-wide text-[#752f72] hover:text-[#bb0d79] mb-2 block text-left cursor-pointer"
                      >
                        {sub.label}
                      </button>
                      {sub.items.length > 0 && (
                        <ul className="space-y-1.5">
                          {sub.items.map((item) => (
                            <li key={item.slug}>
                              <button
                                type="button"
                                onClick={() =>
                                  handleCategoryClick(item.label, item.slug)
                                }
                                className="text-xs text-gray-600 hover:text-[#752f72] hover:translate-x-0.5 transition-all text-left cursor-pointer"
                              >
                                {item.label}
                              </button>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>
              );
            })()}
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-200 max-h-[75vh] overflow-y-auto px-4 py-3 space-y-1 shadow-lg">
          {MEGA_MENU.map((cat) => (
            <div key={cat.slug} className="border-b border-gray-100 last:border-b-0">
              <div className="flex items-center justify-between py-2.5">
                <button
                  type="button"
                  onClick={() => handleCategoryClick(cat.label, cat.slug)}
                  className={`text-xs font-semibold uppercase tracking-wide text-left ${
                    cat.slug === 'promos' ? 'text-[#bb0d79]' : 'text-[#222222]'
                  }`}
                >
                  {cat.label}
                </button>
                {cat.subcategories.length > 0 && (
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedMobileCat(
                        expandedMobileCat === cat.slug ? null : cat.slug
                      )
                    }
                    className="p-1 text-gray-500"
                    aria-label="Déplier"
                  >
                    <ChevronDown
                      className={`w-4 h-4 transition-transform ${
                        expandedMobileCat === cat.slug ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                )}
              </div>
              {expandedMobileCat === cat.slug && cat.subcategories.length > 0 && (
                <div className="pl-3 pb-3 space-y-2">
                  {cat.subcategories.map((sub) => (
                    <div key={sub.slug}>
                      <button
                        type="button"
                        onClick={() => handleCategoryClick(sub.label, sub.slug)}
                        className="text-xs font-semibold text-[#752f72] block py-0.5"
                      >
                        {sub.label}
                      </button>
                      {sub.items.length > 0 && (
                        <div className="pl-2.5 flex flex-wrap gap-x-3 gap-y-1 mt-1">
                          {sub.items.map((it) => (
                            <button
                              key={it.slug}
                              type="button"
                              onClick={() => handleCategoryClick(it.label, it.slug)}
                              className="text-[11px] text-gray-600 hover:text-[#752f72]"
                            >
                              {it.label}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </header>
  );
};
