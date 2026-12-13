import React from 'react';
import { ACTIVE_INGREDIENTS } from '../data/storefront';
import type { CatalogFilter } from '../types/store';

interface ActiveIngredientsGridProps {
  onSelectFilter: (filter: CatalogFilter) => void;
}

export const ActiveIngredientsGrid: React.FC<ActiveIngredientsGridProps> = ({
  onSelectFilter,
}) => {
  return (
    <section id="ingredients-actifs" className="max-w-[1440px] mx-auto px-4 lg:px-8 my-8">
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        {ACTIVE_INGREDIENTS.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() =>
              onSelectFilter({
                type: 'ingredient',
                value: item.id,
                label: `Actif : ${item.name}`,
              })
            }
            className="group relative rounded-xl overflow-hidden border border-gray-200 bg-white shadow-xs hover:shadow-md hover:border-[#752f72]/40 transition-all duration-200 cursor-pointer"
          >
            <img
              src={item.image}
              alt={item.name}
              referrerPolicy="no-referrer"
              loading="lazy"
              className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-300"
            />
          </button>
        ))}
      </div>
    </section>
  );
};
