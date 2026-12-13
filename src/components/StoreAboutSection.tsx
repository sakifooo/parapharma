import React from 'react';
import { MapPin } from 'lucide-react';
import { BRAND_ASSETS, STORE_INFO } from '../data/storefront';

export const StoreAboutSection: React.FC = () => {
  return (
    <section
      className="relative bg-[#F5F2F6] border-t border-gray-200 py-14 bg-cover bg-center"
      style={{ backgroundImage: `url('${BRAND_ASSETS.advanceBg}')` }}
    >
      <div className="max-w-[1440px] mx-auto px-4 lg:px-8">
        <div className="bg-white/95 backdrop-blur-xs border border-gray-200 rounded-2xl p-6 sm:p-10 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#752f72]">
              Para New Era
            </h2>
            <p className="text-sm sm:text-base font-semibold text-[#222222]">
              Notre site web est accessible aux clients 24H/24 7J/7
            </p>
            <p className="text-sm text-gray-600 leading-relaxed">
              Nous proposons des prix bas toute l&apos;année avec un catalogue de plus de
              10 000 produits et plusieurs marques des plus grands laboratoires. Bénéficiez
              de nos nombreuses offres promotionnelles sur les produits de parapharmacie,
              les produits naturels et les produits bio. Retrouvez-nous dans notre
              parapharmacie située à l&apos;immeuble nakhil 3 rue roda Guéliz en face de
              l&apos;ancienne prison boulemharz. Découvrez nos gammes de compléments
              alimentaires, de produits pour la santé, de produits minceur, de crèmes
              hydratantes, de soins du corps, d&apos;anti-âge, de produits solaires,
              d&apos;hygiène et de beauté, mais aussi une sélection de produits pour bébés
              et futures mamans et produits bio.
            </p>

            <div className="pt-2">
              <a
                href={STORE_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#752f72] hover:bg-[#bb0d79] text-white text-xs font-semibold transition-colors"
              >
                <MapPin className="w-4 h-4" />
                <span>Maps — Guéliz, Marrakech</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-center">
            <img
              src={BRAND_ASSETS.advanceSideImg}
              alt="Parapharmacie New Era Guéliz Marrakech"
              referrerPolicy="no-referrer"
              loading="lazy"
              className="max-h-[320px] w-auto object-contain rounded-xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
