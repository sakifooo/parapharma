import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { Product } from '../types/store';
import { ProductCard } from './ProductCard';

interface ProductCarouselProps {
  id?: string;
  title?: string;
  subtitle?: string;
  products: Product[];
  leadingBannerImage?: string;
  leadingBannerAlt?: string;
  onLeadingBannerClick?: () => void;
  onViewAll?: () => void;
  wishlistIds: Set<string>;
  onAddToCart: (product: Product) => void;
  onToggleWishlist: (product: Product) => void;
  onQuickView: (product: Product) => void;
}

export const ProductCarousel: React.FC<ProductCarouselProps> = ({
  id,
  title,
  subtitle,
  products,
  leadingBannerImage,
  leadingBannerAlt,
  onLeadingBannerClick,
  onViewAll,
  wishlistIds,
  onAddToCart,
  onToggleWishlist,
  onQuickView,
}) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: 'left' | 'right') => {
    if (!scrollRef.current) return;
    const width = scrollRef.current.clientWidth;
    scrollRef.current.scrollBy({
      left: dir === 'left' ? -width * 0.78 : width * 0.78,
      behavior: 'smooth',
    });
  };

  return (
    <section id={id} className="max-w-[1440px] mx-auto px-4 lg:px-8 my-10">
      {/* Section Header */}
      {(title || onViewAll) && (
        <div className="flex items-end justify-between gap-4 mb-5 pb-3 border-b border-gray-200">
          <div>
            {title && (
              <h2 className="font-display text-2xl sm:text-[28px] font-bold text-[#222222] tracking-tight">
                {title}
              </h2>
            )}
            {subtitle && (
              <p className="text-xs sm:text-sm text-gray-500 mt-0.5">{subtitle}</p>
            )}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {onViewAll && (
              <button
                type="button"
                onClick={onViewAll}
                className="text-xs font-semibold text-[#752f72] hover:text-[#bb0d79] underline-offset-4 hover:underline mr-2 cursor-pointer whitespace-nowrap"
              >
                Voir tout ({products.length})
              </button>
            )}
            <button
              type="button"
              onClick={() => scroll('left')}
              aria-label="Produits précédents"
              className="w-9 h-9 rounded-full border border-gray-200 bg-white hover:border-[#752f72] hover:text-[#752f72] flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => scroll('right')}
              aria-label="Produits suivants"
              className="w-9 h-9 rounded-full border border-gray-200 bg-white hover:border-[#752f72] hover:text-[#752f72] flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Carousel Track */}
      <div
        ref={scrollRef}
        className="flex gap-4 overflow-x-auto no-scrollbar scroll-smooth pb-2 snap-x snap-mandatory"
      >
        {leadingBannerImage && (
          <div className="w-[215px] sm:w-[230px] shrink-0 snap-start">
            <button
              type="button"
              onClick={onLeadingBannerClick}
              className="w-full h-full min-h-[340px] rounded-xl overflow-hidden border border-gray-200 bg-[#F7F5F8] hover:shadow-md transition-shadow cursor-pointer block"
            >
              <img
                src={leadingBannerImage}
                alt={leadingBannerAlt || 'Sélection spéciale'}
                referrerPolicy="no-referrer"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </button>
          </div>
        )}

        {products.map((product) => (
          <div
            key={product.id}
            className="w-[210px] sm:w-[225px] lg:w-[235px] shrink-0 snap-start flex"
          >
            <div className="w-full flex flex-col">
              <ProductCard
                product={product}
                isWishlisted={wishlistIds.has(product.id)}
                onAddToCart={onAddToCart}
                onToggleWishlist={onToggleWishlist}
                onQuickView={onQuickView}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
