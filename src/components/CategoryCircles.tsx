import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { CATEGORY_CIRCLES } from '../data/storefront';
import type { CatalogFilter } from '../types/store';

interface CategoryCirclesProps {
  onSelectFilter: (filter: CatalogFilter) => void;
}

export const CategoryCircles: React.FC<CategoryCirclesProps> = ({ onSelectFilter }) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: 'left' | 'right') => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({
      left: dir === 'left' ? -420 : 420,
      behavior: 'smooth',
    });
  };

  return (
    <section className="max-w-[1440px] mx-auto px-4 lg:px-8 my-8 relative">
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-display text-xl sm:text-2xl font-bold text-[#222222]">
          Nos Catégories
        </h2>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => scroll('left')}
            aria-label="Catégories précédentes"
            className="w-8 h-8 rounded-full border border-gray-200 bg-white hover:border-[#752f72] hover:text-[#752f72] flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => scroll('right')}
            aria-label="Catégories suivantes"
            className="w-8 h-8 rounded-full border border-gray-200 bg-white hover:border-[#752f72] hover:text-[#752f72] flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div
        ref={scrollRef}
        className="flex items-start gap-5 sm:gap-7 overflow-x-auto no-scrollbar scroll-smooth py-2"
      >
        {CATEGORY_CIRCLES.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() =>
              onSelectFilter({
                type: cat.filterKey === 'promo' ? 'promo' : 'category',
                value: cat.filterKey,
                label: cat.name,
              })
            }
            className="group flex flex-col items-center shrink-0 w-[124px] sm:w-[152px] cursor-pointer focus:outline-none"
          >
            <div className="w-[116px] h-[116px] sm:w-[148px] sm:h-[148px] rounded-full overflow-hidden border-2 border-gray-100 group-hover:border-[#752f72] shadow-xs group-hover:shadow-md transition-all duration-200 bg-[#F7F7F8] flex items-center justify-center">
              <img
                src={cat.image}
                alt={cat.name}
                referrerPolicy="no-referrer"
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <span className="mt-2.5 text-xs sm:text-sm font-semibold text-[#222222] group-hover:text-[#752f72] text-center leading-tight transition-colors">
              {cat.name}
            </span>
            <span className="text-[11px] text-gray-500 tabular-nums mt-0.5">
              {cat.count} produits
            </span>
          </button>
        ))}
      </div>
    </section>
  );
};
