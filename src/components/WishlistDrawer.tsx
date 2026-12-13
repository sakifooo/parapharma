import React from 'react';
import { Heart, ShoppingCart, Trash2, X } from 'lucide-react';
import type { Product } from '../types/store';

interface WishlistDrawerProps {
  open: boolean;
  products: Product[];
  onClose: () => void;
  onAddToCart: (product: Product) => void;
  onToggleWishlist: (product: Product) => void;
}

export const WishlistDrawer: React.FC<WishlistDrawerProps> = ({
  open,
  products,
  onClose,
  onAddToCart,
  onToggleWishlist,
}) => {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 backdrop-blur-[1px] flex justify-end"
      onClick={onClose}
    >
      <aside
        className="w-full max-w-md bg-white h-full flex flex-col shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-5 py-4 bg-[#EFEFEF] border-b border-gray-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Heart className="w-5 h-5 text-[#bb0d79] fill-current" />
            <h2 className="font-display text-lg font-bold text-[#222222]">
              Ma Liste de souhaits ({products.length})
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-gray-200 text-gray-600 cursor-pointer"
            aria-label="Fermer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5">
          {products.length === 0 ? (
            <div className="text-center py-16 space-y-2">
              <Heart className="w-12 h-12 text-gray-300 mx-auto" />
              <p className="text-sm font-medium text-gray-700">
                Votre liste de souhaits est vide.
              </p>
              <p className="text-xs text-gray-500">
                Cliquez sur le cœur d&apos;un produit pour le sauvegarder ici.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-gray-100">
              {products.map((p) => (
                <div key={p.id} className="py-3.5 flex gap-3.5 items-center">
                  <img
                    src={p.image}
                    alt={p.name}
                    referrerPolicy="no-referrer"
                    className="w-16 h-16 object-contain rounded-lg border border-gray-200 bg-white p-1 shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="text-[10px] font-semibold uppercase text-gray-400">
                      {p.brand}
                    </div>
                    <h4 className="text-xs font-medium text-[#222222] line-clamp-2">
                      {p.name}
                    </h4>
                    <div className="text-xs font-bold text-[#752f72] tabular-nums mt-1">
                      {p.priceText}
                    </div>
                  </div>
                  <div className="flex flex-col gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => onAddToCart(p)}
                      className="p-2 rounded-lg bg-[#752f72] hover:bg-[#bb0d79] text-white cursor-pointer"
                      title="Ajouter au panier"
                    >
                      <ShoppingCart className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onToggleWishlist(p)}
                      className="p-2 rounded-lg border border-gray-200 text-gray-500 hover:text-[#bb0d79] cursor-pointer"
                      title="Retirer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </aside>
    </div>
  );
};
