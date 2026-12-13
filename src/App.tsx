import React, { useEffect, useMemo, useState } from 'react';
import { ActiveIngredientsGrid } from './components/ActiveIngredientsGrid';
import { BannerSection } from './components/BannerSection';
import { BrandsCarousel } from './components/BrandsCarousel';
import { CartDrawer } from './components/CartDrawer';
import { CatalogView } from './components/CatalogView';
import { CategoryCircles } from './components/CategoryCircles';
import { FloatingContactWidget } from './components/FloatingContactWidget';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { InfoModal, type ActiveModalType } from './components/InfoModal';
import { MagazineSection } from './components/MagazineSection';
import { ProductCarousel } from './components/ProductCarousel';
import { QuickViewModal } from './components/QuickViewModal';
import { ServicesBar } from './components/ServicesBar';
import { StoreAboutSection } from './components/StoreAboutSection';
import { WishlistDrawer } from './components/WishlistDrawer';
import { PRODUCTS, getProductsBySection } from './data/catalog';
import { ACTIVE_INGREDIENTS, BANNERS, BRAND_ASSETS } from './data/storefront';
import type { CartItem, CatalogFilter, Product } from './types/store';

const CART_STORAGE_KEY = 'paranewera_cart_v1';
const WISHLIST_STORAGE_KEY = 'paranewera_wishlist_v1';

function formatMad(value: number): string {
  return (
    value
      .toFixed(2)
      .replace('.', ',')
      .replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' MAD'
  );
}

export default function App() {
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as CartItem[]) : [];
    } catch {
      return [];
    }
  });

  const [wishlistIds, setWishlistIds] = useState<Set<string>>(() => {
    try {
      const saved = localStorage.getItem(WISHLIST_STORAGE_KEY);
      return saved ? new Set(JSON.parse(saved) as string[]) : new Set();
    } catch {
      return new Set();
    }
  });

  const [activeFilter, setActiveFilter] = useState<CatalogFilter | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [activeModal, setActiveModal] = useState<ActiveModalType>(null);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // ignore storage errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(
        WISHLIST_STORAGE_KEY,
        JSON.stringify(Array.from(wishlistIds))
      );
    } catch {
      // ignore storage errors
    }
  }, [wishlistIds]);

  const winterDeals = useMemo(() => getProductsBySection('winterDealsIsdin'), []);
  const nouveautes = useMemo(() => getProductsBySection('nouveautes'), []);
  const meilleuresVentes = useMemo(() => getProductsBySection('meilleuresVentes'), []);
  const offresDuMois = useMemo(() => getProductsBySection('offresDuMois'), []);
  const koreanCorner = useMemo(() => getProductsBySection('koreanCorner'), []);
  const sommeilStress = useMemo(() => getProductsBySection('sommeilStress'), []);

  const filteredProducts = useMemo(() => {
    if (!activeFilter) return [];
    const val = activeFilter.value.toLowerCase();

    if (activeFilter.type === 'all') return PRODUCTS;
    if (activeFilter.type === 'promo') {
      return PRODUCTS.filter(
        (p) => Boolean(p.discount) || p.sections.includes('offresDuMois')
      );
    }
    if (activeFilter.type === 'new') {
      return PRODUCTS.filter(
        (p) => p.isNew || p.sections.includes('nouveautes')
      );
    }
    if (activeFilter.type === 'brand') {
      return PRODUCTS.filter(
        (p) =>
          p.brand.toLowerCase().includes(val) ||
          p.name.toLowerCase().includes(val)
      );
    }
    if (activeFilter.type === 'ingredient') {
      const ing = ACTIVE_INGREDIENTS.find((i) => i.id === activeFilter.value);
      const kws = ing ? ing.keywords : [val];
      const matches = PRODUCTS.filter((p) => {
        const hay = `${p.name} ${p.brand} ${p.categorySlug}`.toLowerCase();
        return kws.some((k) => hay.includes(k));
      });
      return matches.length > 0 ? matches : nouveautes.slice(0, 12);
    }
    if (activeFilter.type === 'babyshop') {
      const babyMatches = PRODUCTS.filter((p) => {
        const hay = `${p.name} ${p.categorySlug}`.toLowerCase();
        return (
          hay.includes('bébé') ||
          hay.includes('bebe') ||
          hay.includes('enfant') ||
          hay.includes('maman') ||
          hay.includes('grossesse') ||
          hay.includes('allaitement')
        );
      });
      return babyMatches.length > 0 ? babyMatches : PRODUCTS.slice(0, 15);
    }
    if (activeFilter.type === 'category') {
      if (activeFilter.value in { winterDealsIsdin: 1, nouveautes: 1, meilleuresVentes: 1, offresDuMois: 1, koreanCorner: 1, sommeilStress: 1 }) {
        return getProductsBySection(activeFilter.value);
      }
      const matches = PRODUCTS.filter((p) => {
        const hay = `${p.categorySlug} ${p.name} ${p.brand}`.toLowerCase();
        if (val === 'visage-corps') {
          return hay.includes('visage') || hay.includes('corps') || hay.includes('peau');
        }
        if (val === 'dents' || val === 'hygiene-buccodentaire') {
          return hay.includes('dent') || hay.includes('bucc') || hay.includes('gum') || hay.includes('bitvae');
        }
        if (val === 'complements-alimentaires' || val.includes('sommeil') || val.includes('stress')) {
          return (
            p.categorySlug.includes('complement') ||
            p.sections.includes('sommeilStress')
          );
        }
        return hay.includes(val.replace(/-/g, ' ')) || p.categorySlug.includes(val);
      });
      return matches.length > 0 ? matches : PRODUCTS.slice(0, 20);
    }
    // Search
    const terms = val.split(/\s+/).filter(Boolean);
    return PRODUCTS.filter((p) => {
      const hay = `${p.name} ${p.brand} ${p.categorySlug}`.toLowerCase();
      return terms.every((t) => hay.includes(t));
    });
  }, [activeFilter, nouveautes]);

  const handleSelectFilter = (filter: CatalogFilter | null) => {
    setActiveFilter(filter);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddToCart = (product: Product, quantity = 1) => {
    setCart((prev) => {
      const idx = prev.findIndex((i) => i.product.id === product.id);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { ...next[idx], quantity: next[idx].quantity + quantity };
        return next;
      }
      return [...prev, { product, quantity }];
    });
  };

  const handleUpdateQty = (productId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((it) =>
          it.product.id === productId
            ? { ...it, quantity: Math.max(0, it.quantity + delta) }
            : it
        )
        .filter((it) => it.quantity > 0)
    );
  };

  const handleRemoveCartItem = (productId: string) => {
    setCart((prev) => prev.filter((it) => it.product.id !== productId));
  };

  const handleToggleWishlist = (product: Product) => {
    setWishlistIds((prev) => {
      const next = new Set(prev);
      if (next.has(product.id)) {
        next.delete(product.id);
      } else {
        next.add(product.id);
      }
      return next;
    });
  };

  const cartCount = cart.reduce((sum, it) => sum + it.quantity, 0);
  const cartSubtotal = cart.reduce(
    (sum, it) => sum + it.product.price * it.quantity,
    0
  );
  const wishlistProducts = useMemo(
    () => PRODUCTS.filter((p) => wishlistIds.has(p.id)),
    [wishlistIds]
  );

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#222222]">
      <Header
        products={PRODUCTS}
        cartCount={cartCount}
        cartSubtotalText={formatMad(cartSubtotal)}
        wishlistCount={wishlistIds.size}
        activeFilter={activeFilter}
        onSelectFilter={handleSelectFilter}
        onOpenCart={() => setCartOpen(true)}
        onOpenWishlist={() => setWishlistOpen(true)}
        onOpenAccount={() => setActiveModal({ kind: 'account' })}
        onQuickViewProduct={(p) => setQuickViewProduct(p)}
      />

      <main className="flex-1">
        {activeFilter ? (
          <CatalogView
            filter={activeFilter}
            products={filteredProducts}
            wishlistIds={wishlistIds}
            onResetFilter={() => handleSelectFilter(null)}
            onAddToCart={(p) => handleAddToCart(p, 1)}
            onToggleWishlist={handleToggleWishlist}
            onQuickView={(p) => setQuickViewProduct(p)}
          />
        ) : (
          <>
            {/* 1. Hero Slider Banner (Offre Hiver ISDIN) */}
            <BannerSection
              banner={BANNERS.heroIsdin}
              onSelectFilter={handleSelectFilter}
              priority
            />

            {/* 2. Category Chain Carousel (11 Circular Categories) */}
            <CategoryCircles onSelectFilter={handleSelectFilter} />

            {/* 3. ISDIN Acniben Banner */}
            <BannerSection
              banner={BANNERS.isdinAcniben}
              onSelectFilter={handleSelectFilter}
            />

            {/* 4. WINTER DEALS ISDIN */}
            <ProductCarousel
              title="WINTER DEALS ISDIN"
              products={winterDeals}
              wishlistIds={wishlistIds}
              onViewAll={() =>
                handleSelectFilter({
                  type: 'category',
                  value: 'winterDealsIsdin',
                  label: 'WINTER DEALS ISDIN',
                })
              }
              onAddToCart={(p) => handleAddToCart(p, 1)}
              onToggleWishlist={handleToggleWishlist}
              onQuickView={(p) => setQuickViewProduct(p)}
            />

            {/* 5. Offre Hivernale ISDIN Sérum Banner */}
            <BannerSection
              banner={BANNERS.isdinSerum}
              onSelectFilter={handleSelectFilter}
            />

            {/* 6. Nouveautés */}
            <ProductCarousel
              title="Nouveautés"
              products={nouveautes}
              wishlistIds={wishlistIds}
              onViewAll={() =>
                handleSelectFilter({
                  type: 'category',
                  value: 'nouveautes',
                  label: 'Nouveautés',
                })
              }
              onAddToCart={(p) => handleAddToCart(p, 1)}
              onToggleWishlist={handleToggleWishlist}
              onQuickView={(p) => setQuickViewProduct(p)}
            />

            {/* 7. Offre Filorga sur Fond Noir */}
            <BannerSection
              banner={BANNERS.filorgaBlack}
              onSelectFilter={handleSelectFilter}
            />

            {/* 8. Meilleures Ventes */}
            <ProductCarousel
              title="Meilleures Ventes"
              products={meilleuresVentes}
              wishlistIds={wishlistIds}
              onViewAll={() =>
                handleSelectFilter({
                  type: 'category',
                  value: 'meilleuresVentes',
                  label: 'Meilleures Ventes',
                })
              }
              onAddToCart={(p) => handleAddToCart(p, 1)}
              onToggleWishlist={handleToggleWishlist}
              onQuickView={(p) => setQuickViewProduct(p)}
            />

            {/* 9. LES OFFRES DU MOIS */}
            <ProductCarousel
              title="LES OFFRES DU MOIS"
              products={offresDuMois}
              wishlistIds={wishlistIds}
              onViewAll={() =>
                handleSelectFilter({
                  type: 'category',
                  value: 'offresDuMois',
                  label: 'LES OFFRES DU MOIS',
                })
              }
              onAddToCart={(p) => handleAddToCart(p, 1)}
              onToggleWishlist={handleToggleWishlist}
              onQuickView={(p) => setQuickViewProduct(p)}
            />

            {/* 10. KOREAN CORNER */}
            <ProductCarousel
              title="KOREAN CORNER"
              products={koreanCorner}
              leadingBannerImage={BRAND_ASSETS.koreanCornerBanner}
              leadingBannerAlt="K-Beauty — Produits Coréens"
              onLeadingBannerClick={() =>
                handleSelectFilter({
                  type: 'category',
                  value: 'koreanCorner',
                  label: 'KOREAN CORNER — Produits Coréens',
                })
              }
              wishlistIds={wishlistIds}
              onViewAll={() =>
                handleSelectFilter({
                  type: 'category',
                  value: 'koreanCorner',
                  label: 'KOREAN CORNER',
                })
              }
              onAddToCart={(p) => handleAddToCart(p, 1)}
              onToggleWishlist={handleToggleWishlist}
              onQuickView={(p) => setQuickViewProduct(p)}
            />

            {/* 11. Bébé & Maman Banner */}
            <BannerSection
              banner={BANNERS.bebeMaman}
              onSelectFilter={handleSelectFilter}
            />

            {/* 12. Ingrédients Actifs Banner + 6-Card Grid */}
            <BannerSection
              banner={BANNERS.ingredientsActifs}
              onSelectFilter={handleSelectFilter}
            />
            <ActiveIngredientsGrid onSelectFilter={handleSelectFilter} />

            {/* 13. Sommeil & Magnésium Carousel (with Dormir la nuit banner card) */}
            <ProductCarousel
              title="Sommeil, Magnésium & Sérénité"
              products={sommeilStress}
              leadingBannerImage={BRAND_ASSETS.sleepBanner}
              leadingBannerAlt="Dormir la nuit — Compléments Sommeil & Magnésium"
              onLeadingBannerClick={() =>
                handleSelectFilter({
                  type: 'category',
                  value: 'sommeilStress',
                  label: 'Sommeil, Magnésium & Sérénité',
                })
              }
              wishlistIds={wishlistIds}
              onViewAll={() =>
                handleSelectFilter({
                  type: 'category',
                  value: 'sommeilStress',
                  label: 'Sommeil, Magnésium & Sérénité',
                })
              }
              onAddToCart={(p) => handleAddToCart(p, 1)}
              onToggleWishlist={handleToggleWishlist}
              onQuickView={(p) => setQuickViewProduct(p)}
            />

            {/* 14. Nos Marques (21 Brand Logos) */}
            <BrandsCarousel onSelectFilter={handleSelectFilter} />

            {/* 15. Customer Services (4 Guarantees) */}
            <ServicesBar />

            {/* 16. New Era Magazine (3 Editorial Articles) */}
            <MagazineSection
              onSelectArticle={(article) =>
                setActiveModal({ kind: 'article', article })
              }
            />

            {/* 17. Para New Era Store & Guéliz Marrakech Info */}
            <StoreAboutSection />
          </>
        )}
      </main>

      <Footer
        onOpenInfo={(title, slug) =>
          setActiveModal({ kind: 'info', title, slug })
        }
        onOpenAccount={() => setActiveModal({ kind: 'account' })}
        onOpenWishlist={() => setWishlistOpen(true)}
      />

      <FloatingContactWidget />

      <QuickViewModal
        key={quickViewProduct?.id ?? 'closed'}
        product={quickViewProduct}
        isWishlisted={
          quickViewProduct ? wishlistIds.has(quickViewProduct.id) : false
        }
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={(p, q) => handleAddToCart(p, q)}
        onToggleWishlist={handleToggleWishlist}
      />

      <CartDrawer
        open={cartOpen}
        items={cart}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveCartItem}
        onClearCart={() => setCart([])}
      />

      <WishlistDrawer
        open={wishlistOpen}
        products={wishlistProducts}
        onClose={() => setWishlistOpen(false)}
        onAddToCart={(p) => handleAddToCart(p, 1)}
        onToggleWishlist={handleToggleWishlist}
      />

      <InfoModal
        modal={activeModal}
        onClose={() => setActiveModal(null)}
      />
    </div>
  );
}
