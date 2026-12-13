import React from 'react';
import { ArrowRight } from 'lucide-react';
import { MAGAZINE_ARTICLES } from '../data/storefront';
import type { MagazineArticle } from '../types/store';

interface MagazineSectionProps {
  onSelectArticle: (article: MagazineArticle) => void;
}

export const MagazineSection: React.FC<MagazineSectionProps> = ({
  onSelectArticle,
}) => {
  return (
    <section className="max-w-[1440px] mx-auto px-4 lg:px-8 my-12">
      <div className="flex items-end justify-between mb-6 pb-3 border-b border-gray-200">
        <h2 className="font-display text-2xl sm:text-[28px] font-bold text-[#222222]">
          New Era Magazine
        </h2>
        <span className="text-xs text-gray-500">Conseils &amp; Dermocosmétique</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {MAGAZINE_ARTICLES.map((art) => (
          <article
            key={art.id}
            onClick={() => onSelectArticle(art)}
            className="group bg-white border border-gray-200 rounded-xl overflow-hidden flex flex-col hover:shadow-lg hover:border-[#752f72]/30 transition-all duration-200 cursor-pointer"
          >
            <div className="relative aspect-[16/10] bg-gray-100 overflow-hidden">
              <img
                src={art.image}
                alt={art.title}
                referrerPolicy="no-referrer"
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-xs rounded-lg px-2.5 py-1.5 text-center shadow-sm">
                <div className="text-sm font-bold text-[#752f72] leading-none tabular-nums">
                  {art.day}
                </div>
                <div className="text-[10px] font-semibold uppercase text-gray-600 mt-0.5">
                  {art.month}
                </div>
              </div>
            </div>

            <div className="p-5 flex-1 flex flex-col justify-between gap-3">
              <div>
                <div className="text-[11px] font-semibold text-[#bb0d79] mb-1">
                  {art.category}
                </div>
                <h3 className="font-display text-lg font-bold text-[#222222] group-hover:text-[#752f72] transition-colors leading-snug line-clamp-2">
                  {art.title}
                </h3>
                <p className="text-xs text-gray-600 mt-2 line-clamp-3 leading-relaxed">
                  {art.excerpt}
                </p>
              </div>

              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#752f72] group-hover:text-[#bb0d79]">
                <span>Lire l&apos;article</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};
