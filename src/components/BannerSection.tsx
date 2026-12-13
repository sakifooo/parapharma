
import React, { useEffect } from 'react';
import type { BannerSlide, CatalogFilter } from '../types/store';

interface BannerSectionProps {
  banner: BannerSlide;
  onSelectFilter: (filter: CatalogFilter) => void;
  priority?: boolean;
}

export const BannerSection: React.FC<BannerSectionProps> = ({
  banner,
  onSelectFilter,
  priority = false,
}) => {

  useEffect(() => {
    const container = document.getElementById('ad-banner-728x90');
    if (!container) return;

    container.innerHTML = '';

    const options = document.createElement('script');
    options.innerHTML = `
      atOptions = {
        'key': '8d36ceedbcf7aa7359808e1b6e7770b5',
        'format': 'iframe',
        'height': 90,
        'width': 728,
        'params': {}
      };
    `;

    const adScript = document.createElement('script');
    adScript.src = 'https://czernik.org/22/8d36ceedbcf7aa7359808e1b6e7770b5';
    adScript.setAttribute('data-cfasync', 'false');

    container.appendChild(options);
    container.appendChild(adScript);

    return () => {
      container.innerHTML = '';
    };
  }, []);

  const handleClick = () => {
    if (banner.linkType === 'brand') {
      onSelectFilter({
        type: 'brand',
        value: banner.filterValue,
        label: `Marque : ${banner.filterValue}`,
      });
    } else if (banner.linkType === 'babyshop') {
      onSelectFilter({
        type: 'babyshop',
        value: 'babyshop',
        label: 'BabyShop Boutique — Bébé & Maman',
      });
    } else if (banner.linkType === 'ingredients') {
      const el = document.getElementById('ingredients-actifs');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else {
      onSelectFilter({
        type: 'search',
        value: banner.filterValue,
        label: banner.title,
      });
    }
  };

  return (
    <section className="max-w-[1440px] mx-auto px-4 lg:px-8 my-6">
      <button
        type="button"
        onClick={handleClick}
        className="w-full block overflow-hidden rounded-xl shadow-sm hover:shadow-md transition-shadow duration-200 bg-[#EFEFEF] cursor-pointer group"
        aria-label={banner.title}
      >
        <img
          src={banner.image}
          alt={banner.title}
          referrerPolicy="no-referrer"
          loading={priority ? 'eager' : 'lazy'}
          className="w-full h-auto max-h-[460px] object-cover group-hover:scale-[1.005] transition-transform duration-300"
        />
      </button>

      {/* Advertisement 728x90 */}
      <div className="flex justify-center my-4 overflow-hidden">
        <div
          id="ad-banner-728x90"
          style={{
            width: '728px',
            minHeight: '90px',
            maxWidth: '100%',
          }}
        />
      </div>
    </section>
  );
};
