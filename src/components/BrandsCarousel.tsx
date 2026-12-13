import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { BRAND_LOGOS } from '../data/storefront';
import type { CatalogFilter } from '../types/store';

interface BrandsCarouselProps {
  onSelectFilter: (filter: CatalogFilter) => void;
}

export const BrandsCarousel: React.FC<BrandsCarouselProps> = ({ onSelectFilter }) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: 'left' | 'right') => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({
      left: dir === 'left' ? -450 : 450,
      behavior: 'smooth',
    });
  };

  return (
    <section id="nos-marques" className="max-w-[1440px] mx-auto px-4 lg:px-8 my-12">
      <div className="flex items-end justify-between mb-5 pb-3 border-b border-gray-200">
        <h2 className="font-display text-2xl sm:text-[28px] font-bold text-[#222222]">
          Nos Marques
        </h2>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => scroll('left')}
            aria-label="Marques précédentes"
            className="w-8 h-8 rounded-full border border-gray-200 bg-white hover:border-[#752f72] hover:text-[#752f72] flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => scroll('right')}
            aria-label="Marques suivantes"
            className="w-8 h-8 rounded-full border border-gray-200 bg-white hover:border-[#752f72] hover:text-[#752f72] flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div
        ref={scrollRef}
        className="flex items-center gap-4 overflow-x-auto no-scrollbar scroll-smooth py-2"
      >
        {BRAND_LOGOS.map((brand) => (
          <button
            key={brand.id}
            type="button"
            onClick={() =>
              onSelectFilter({
                type: 'brand',
                value: brand.searchKey,
                label: `Marque : ${brand.name}`,
              })
            }
            title={`Voir les produits ${brand.name}`}
            className="shrink-0 w-[140px] sm:w-[160px] h-[84px] bg-white border border-gray-200 rounded-xl p-3 flex items-center justify-center hover:border-[#752f72] hover:shadow-sm transition-all cursor-pointer"
          >
            <img
              src={brand.image}
              alt={brand.name}
              referrerPolicy="no-referrer"
              loading="lazy"
              className="max-h-full max-w-full object-contain"
            />
          </button>
        ))}
      </div>
    </section>
  );
};
