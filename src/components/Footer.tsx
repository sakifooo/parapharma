import React from 'react';
import { ArrowUp, Mail, MapPin, Phone } from 'lucide-react';
import { BRAND_ASSETS, STORE_INFO } from '../data/storefront';

interface FooterProps {
  onOpenInfo: (title: string, slug: string) => void;
  onOpenAccount: () => void;
  onOpenWishlist: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenInfo,
  onOpenAccount,
  onOpenWishlist,
}) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      className="bg-[#1F1A20] text-gray-300 bg-cover bg-center border-t border-[#752f72]/30"
      style={{ backgroundImage: `url('${BRAND_ASSETS.footerBg}')` }}
    >
      <div className="bg-[#1B161C]/90">
        <div className="max-w-[1440px] mx-auto px-4 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Column 1: Informations */}
          <div className="space-y-4">
            <h3 className="font-display text-lg font-bold text-white border-b border-white/10 pb-2.5">
              Informations
            </h3>
            <ul className="space-y-3 text-xs leading-relaxed">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#c6426e] shrink-0 mt-0.5" />
                <a
                  href={STORE_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  {STORE_INFO.name}
                  <br />
                  {STORE_INFO.address}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#c6426e] shrink-0" />
                <a
                  href={`mailto:${STORE_INFO.email}`}
                  className="hover:text-white transition-colors"
                >
                  {STORE_INFO.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#c6426e] shrink-0" />
                <a
                  href={`tel:${STORE_INFO.shortPhone.replace(/\s+/g, '')}`}
                  className="hover:text-white transition-colors font-semibold tabular-nums"
                >
                  {STORE_INFO.shortPhone}
                </a>
              </li>
            </ul>
          </div>

          {/* Column 2: LIENS UTILES */}
          <div className="space-y-4">
            <h3 className="font-display text-lg font-bold text-white border-b border-white/10 pb-2.5">
              LIENS UTILES
            </h3>
            <ul className="space-y-2.5 text-xs">
              <li>
                <button
                  type="button"
                  onClick={() =>
                    onOpenInfo('Conditions de livraison et de retour', 'livraison')
                  }
                  className="hover:text-white transition-colors text-left cursor-pointer"
                >
                  Conditions de livraison et de retour
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenInfo('Mentions légales', 'mentions')}
                  className="hover:text-white transition-colors text-left cursor-pointer"
                >
                  Mentions légales
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenInfo('Conditions générales de vente', 'cgv')}
                  className="hover:text-white transition-colors text-left cursor-pointer"
                >
                  Conditions générales de vente
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenInfo('Suivi de ma commande', 'suivi')}
                  className="hover:text-white transition-colors text-left cursor-pointer"
                >
                  Suivi de ma commande
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenInfo('Déposer une ordonnance', 'ordonnance')}
                  className="hover:text-white transition-colors text-left cursor-pointer"
                >
                  Déposer une ordonnance
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenInfo('Contactez-nous', 'contact')}
                  className="hover:text-white transition-colors text-left cursor-pointer"
                >
                  Contactez-nous
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Votre compte */}
          <div className="space-y-4">
            <h3 className="font-display text-lg font-bold text-white border-b border-white/10 pb-2.5">
              Votre compte
            </h3>
            <ul className="space-y-2.5 text-xs">
              <li>
                <button
                  type="button"
                  onClick={onOpenAccount}
                  className="hover:text-white transition-colors text-left cursor-pointer"
                >
                  Informations personnelles
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenInfo('Suivi de ma commande', 'suivi')}
                  className="hover:text-white transition-colors text-left cursor-pointer"
                >
                  Commandes
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenAccount}
                  className="hover:text-white transition-colors text-left cursor-pointer"
                >
                  Avoirs
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenAccount}
                  className="hover:text-white transition-colors text-left cursor-pointer"
                >
                  Adresses
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenWishlist}
                  className="hover:text-white transition-colors text-left cursor-pointer"
                >
                  Mes listes de souhaits
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenAccount}
                  className="hover:text-white transition-colors text-left cursor-pointer"
                >
                  Mes alertes
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Socials, Payment & Copyright Bar */}
        <div className="border-t border-white/10">
          <div className="max-w-[1440px] mx-auto px-4 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <a
                href={STORE_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-medium hover:text-white transition-colors"
              >
                Facebook
              </a>
              <span className="text-white/20">·</span>
              <a
                href={STORE_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-medium hover:text-white transition-colors"
              >
                Instagram
              </a>
            </div>

            <p className="text-xs text-gray-400 text-center">
              © 2019 - Ecommerce software PARANEWERA
            </p>

            <div className="flex items-center gap-4">
              <img
                src={BRAND_ASSETS.paymentBadge}
                alt="Paiement en ligne sécurisé"
                referrerPolicy="no-referrer"
                loading="lazy"
                className="h-7 w-auto object-contain bg-white/95 rounded px-2 py-0.5"
              />
              <button
                type="button"
                onClick={scrollToTop}
                title="Aller en haut"
                aria-label="Aller en haut"
                className="w-9 h-9 rounded-full bg-[#752f72] hover:bg-[#bb0d79] text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <ArrowUp className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
