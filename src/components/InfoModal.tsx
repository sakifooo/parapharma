import React, { useState } from 'react';
import { CheckCircle2, FileText, MapPin, Phone, User, X } from 'lucide-react';
import { STORE_INFO } from '../data/storefront';
import type { MagazineArticle } from '../types/store';

export type ActiveModalType =
  | { kind: 'account' }
  | { kind: 'info'; title: string; slug: string }
  | { kind: 'article'; article: MagazineArticle }
  | null;

interface InfoModalProps {
  modal: ActiveModalType;
  onClose: () => void;
}

export const InfoModal: React.FC<InfoModalProps> = ({ modal, onClose }) => {
  const [submittedMsg, setSubmittedMsg] = useState<string | null>(null);
  const [orderRef, setOrderRef] = useState('');
  const [phoneInput, setPhoneInput] = useState('');

  if (!modal) return null;

  const handleClose = () => {
    setSubmittedMsg(null);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/55 backdrop-blur-[2px] flex items-center justify-center p-4"
      onClick={handleClose}
    >
      <div
        className="bg-white rounded-2xl max-w-xl w-full max-h-[85vh] overflow-y-auto shadow-2xl border border-gray-200 relative p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={handleClose}
          aria-label="Fermer"
          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-600 flex items-center justify-center cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {modal.kind === 'article' && (
          <div className="space-y-4">
            <div className="text-xs font-semibold text-[#752f72]">
              {modal.article.category} · {modal.article.day} {modal.article.month}
            </div>
            <h2 className="font-display text-2xl font-bold text-[#222222] leading-snug pr-8">
              {modal.article.title}
            </h2>
            <img
              src={modal.article.image}
              alt={modal.article.title}
              referrerPolicy="no-referrer"
              className="w-full h-56 object-cover rounded-xl border border-gray-100"
            />
            <div className="space-y-3 text-sm text-gray-700 leading-relaxed">
              {modal.article.fullContent.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>
          </div>
        )}

        {modal.kind === 'account' && (
          <div className="space-y-4">
            <div className="flex items-center gap-2.5 text-[#752f72]">
              <User className="w-6 h-6" />
              <h2 className="font-display text-2xl font-bold text-[#222222]">
                Mon Compte Client
              </h2>
            </div>
            <p className="text-sm text-gray-600">
              Connectez-vous pour suivre vos commandes, consulter vos adresses de livraison ou
              gérer vos produits favoris.
            </p>
            {submittedMsg ? (
              <div className="p-4 rounded-xl bg-[#008749]/10 text-[#008749] text-sm flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 shrink-0" />
                <span>{submittedMsg}</span>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubmittedMsg(
                    'Bienvenue chez New Era Parapharmacie ! Votre session client est prête.'
                  );
                }}
                className="space-y-3"
              >
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">
                    E-mail
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="exemple@email.com"
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#752f72]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">
                    Mot de passe
                  </label>
                  <input
                    type="password"
                    required
                    placeholder="••••••••"
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#752f72]"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-2.5 rounded-lg bg-[#752f72] hover:bg-[#bb0d79] text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  Se connecter
                </button>
              </form>
            )}
          </div>
        )}

        {modal.kind === 'info' && (
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-[#752f72]">
              <FileText className="w-5 h-5" />
              <h2 className="font-display text-2xl font-bold text-[#222222] pr-8">
                {modal.title}
              </h2>
            </div>

            {modal.slug === 'suivi' ? (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubmittedMsg(
                    `Commande ${orderRef || 'NE-1024'} : En cours de préparation à Guéliz, Marrakech.`
                  );
                }}
                className="space-y-3"
              >
                <p className="text-sm text-gray-600">
                  Entrez votre référence de commande pour suivre votre livraison partout au Maroc.
                </p>
                <input
                  type="text"
                  required
                  value={orderRef}
                  onChange={(e) => setOrderRef(e.target.value)}
                  placeholder="Référence commande (ex: NE-104258)"
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#752f72]"
                />
                <button
                  type="submit"
                  className="w-full py-2.5 rounded-lg bg-[#752f72] hover:bg-[#bb0d79] text-white text-sm font-semibold cursor-pointer"
                >
                  Suivre ma commande
                </button>
                {submittedMsg && (
                  <p className="text-xs font-medium text-[#008749] bg-[#008749]/10 p-3 rounded-lg">
                    {submittedMsg}
                  </p>
                )}
              </form>
            ) : modal.slug === 'ordonnance' ? (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubmittedMsg(
                    `Merci ! Un pharmacien New Era vous contactera rapidement au ${phoneInput}.`
                  );
                }}
                className="space-y-3"
              >
                <p className="text-sm text-gray-600">
                  Transmettez votre ordonnance parapharmaceutique à nos pharmaciens à Marrakech pour
                  préparer votre sélection.
                </p>
                <input
                  type="tel"
                  required
                  value={phoneInput}
                  onChange={(e) => setPhoneInput(e.target.value)}
                  placeholder="Votre numéro de téléphone (+212...)"
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#752f72]"
                />
                <input
                  type="file"
                  accept="image/*,.pdf"
                  className="w-full text-xs text-gray-600 file:mr-3 file:py-2 file:px-3 file:rounded-lg file:border-0 file:bg-[#752f72]/10 file:text-[#752f72] file:font-semibold"
                />
                <button
                  type="submit"
                  className="w-full py-2.5 rounded-lg bg-[#752f72] hover:bg-[#bb0d79] text-white text-sm font-semibold cursor-pointer"
                >
                  Envoyer mon ordonnance
                </button>
                {submittedMsg && (
                  <p className="text-xs font-medium text-[#008749] bg-[#008749]/10 p-3 rounded-lg">
                    {submittedMsg}
                  </p>
                )}
              </form>
            ) : (
              <div className="space-y-3 text-sm text-gray-700 leading-relaxed">
                <p>
                  <strong>{STORE_INFO.name}</strong> — Parapharmacie gérée par des pharmaciens à
                  Guéliz, Marrakech.
                </p>
                <ul className="space-y-2 text-xs text-gray-600 bg-[#F7F7F8] p-4 rounded-xl border border-gray-200">
                  <li className="flex items-start gap-2">
                    <MapPin className="w-4 h-4 text-[#752f72] shrink-0 mt-0.5" />
                    <span>{STORE_INFO.address}</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Phone className="w-4 h-4 text-[#752f72] shrink-0" />
                    <span>
                      Téléphone : {STORE_INFO.shortPhone} · WhatsApp : {STORE_INFO.whatsappPhone}
                    </span>
                  </li>
                  <li>
                    <strong>Livraison Marrakech :</strong> Gratuite le même jour.
                  </li>
                  <li>
                    <strong>Livraison Hors Marrakech :</strong> Offerte dès 700,00 MAD d&apos;achat
                    partout au Maroc.
                  </li>
                </ul>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
