import React, { useMemo, useState } from 'react';
import { ArrowLeft, SlidersHorizontal } from 'lucide-react';
import type { CatalogFilter, Product } from '../types/store';
import { ProductCard } from './ProductCard';

interface CatalogViewProps {
  filter: CatalogFilter;
  products: Product[];
  wishlistIds: Set<string>;
  onResetFilter: () => void;
  onAddToCart: (product: Product) => void;
  onToggleWishlist: (product: Product) => void;
  onQuickView: (product: Product) => void;
}

type SortOption = 'relevance' | 'price-asc' | 'price-desc' | 'discount';

export const CatalogView: React.FC<CatalogViewProps> = ({
  filter,
  products,
  wishlistIds,
  onResetFilter,
  onAddToCart,
  onToggleWishlist,
  onQuickView,
}) => {
  const [sortBy, setSortBy] = useState<SortOption>('relevance');
  const [selectedBrand, setSelectedBrand] = useState<string>('ALL');

  const availableBrands = useMemo(() => {
    const set = new Set(products.map((p) => p.brand));
    return ['ALL', ...Array.from(set).sort()];
  }, [products]);

  const sortedProducts = useMemo(() => {
    const base =
      selectedBrand === 'ALL'
        ? [...products]
        : products.filter((p) => p.brand === selectedBrand);

    if (sortBy === 'price-asc') {
      base.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      base.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'discount') {
      base.sort((a, b) => {
        const da = a.regularPrice ? (a.regularPrice - a.price) / a.regularPrice : 0;
        const db = b.regularPrice ? (b.regularPrice - b.price) / b.regularPrice : 0;
        return db - da;
      });
    }
    return base;
  }, [products, selectedBrand, sortBy]);

  return (
    <section className="max-w-[1440px] mx-auto px-4 lg:px-8 py-8 min-h-[60vh]">
      {/* Breadcrumb & Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 mb-6 border-b border-gray-200">
        <div>
          <button
            type="button"
            onClick={onResetFilter}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#752f72] hover:text-[#bb0d79] mb-2 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Retour à la page d&apos;accueil</span>
          </button>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#222222]">
            {filter.label}
          </h1>
          <p className="text-xs text-gray-500 mt-1 tabular-nums">
            {sortedProducts.length} produit{sortedProducts.length > 1 ? 's' : ''} trouvé
            {sortedProducts.length > 1 ? 's' : ''}
          </p>
        </div>

        {/* Filters & Sort */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 text-xs text-gray-600">
            <SlidersHorizontal className="w-4 h-4 text-[#752f72]" />
            <label htmlFor="brand-filter" className="sr-only">
              Filtrer par marque
            </label>
            <select
              id="brand-filter"
              value={selectedBrand}
              onChange={(e) => setSelectedBrand(e.target.value)}
              className="border border-gray-200 rounded-lg px-3 py-2 text-xs bg-white text-[#222222] focus:outline-none focus:border-[#752f72]"
            >
              {availableBrands.map((b) => (
                <option key={b} value={b}>
                  {b === 'ALL' ? 'Toutes les marques' : b}
                </option>
              ))}
            </select>
          </div>

          <select
            aria-label="Trier les produits"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortOption)}
            className="border border-gray-200 rounded-lg px-3 py-2 text-xs bg-white text-[#222222] focus:outline-none focus:border-[#752f72]"
          >
            <option value="relevance">Trier : Pertinence</option>
            <option value="price-asc">Prix : Croissant</option>
            <option value="price-desc">Prix : Décroissant</option>
            <option value="discount">Meilleures remises</option>
          </select>
        </div>
      </div>

      {sortedProducts.length === 0 ? (
        <div className="bg-[#F7F7F8] border border-gray-200 rounded-2xl p-10 text-center max-w-lg mx-auto my-12">
          <h2 className="font-display text-xl font-bold text-[#222222] mb-2">
            Aucun produit trouvé dans cette sélection
          </h2>
          <p className="text-sm text-gray-600 mb-6">
            Essayez un autre mot-clé ou parcourez nos offres phares et nouveautés.
          </p>
          <button
            type="button"
            onClick={onResetFilter}
            className="px-6 py-2.5 rounded-lg bg-[#752f72] hover:bg-[#bb0d79] text-white text-sm font-semibold transition-colors cursor-pointer"
          >
            Voir tout le catalogue
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-5">
          {sortedProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              isWishlisted={wishlistIds.has(product.id)}
              onAddToCart={onAddToCart}
              onToggleWishlist={onToggleWishlist}
              onQuickView={onQuickView}
            />
          ))}
        </div>
      )}
    </section>
  );
};
