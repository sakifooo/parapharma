import React, { useState } from 'react';
import {
  Check,
  Heart,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingCart,
  Star,
  Truck,
  X,
} from 'lucide-react';
import type { Product } from '../types/store';

interface QuickViewModalProps {
  product: Product | null;
  isWishlisted: boolean;
  onClose: () => void;
  onAddToCart: (product: Product, quantity: number) => void;
  onToggleWishlist: (product: Product) => void;
}

export const QuickViewModal: React.FC<QuickViewModalProps> = ({
  product,
  isWishlisted,
  onClose,
  onAddToCart,
  onToggleWishlist,
}) => {
  const [quantity, setQuantity] = useState(1);
  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [added, setAdded] = useState(false);

  if (!product) return null;

  const images = product.hoverImage
    ? [product.image, product.hoverImage]
    : [product.image];
  const activeImg = images[selectedImageIdx] || product.image;

  const handleAdd = () => {
    onAddToCart(product, quantity);
    setAdded(true);
    setTimeout(() => {
      setAdded(false);
      onClose();
    }, 800);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/55 backdrop-blur-[2px] flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl max-w-3xl w-full overflow-hidden shadow-2xl border border-gray-200 relative grid grid-cols-1 md:grid-cols-2"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Fermer"
          className="absolute top-3.5 right-3.5 z-10 w-9 h-9 rounded-full bg-white border border-gray-200 text-gray-600 hover:text-[#752f72] flex items-center justify-center transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Left Gallery */}
        <div className="bg-[#FAFAFB] p-6 flex flex-col items-center justify-center border-b md:border-b-0 md:border-r border-gray-100">
          <div className="w-full aspect-square max-h-[300px] flex items-center justify-center relative">
            {product.discount && (
              <span className="absolute top-0 left-0 px-2.5 py-1 text-xs font-bold bg-[#bb0d79] text-white rounded">
                {product.discount}
              </span>
            )}
            <img
              src={activeImg}
              alt={product.name}
              referrerPolicy="no-referrer"
              className="max-h-full max-w-full object-contain"
            />
          </div>
          {images.length > 1 && (
            <div className="flex items-center gap-2.5 mt-4">
              {images.map((img, idx) => (
                <button
                  key={img}
                  type="button"
                  onClick={() => setSelectedImageIdx(idx)}
                  className={`w-14 h-14 rounded-lg border p-1 bg-white cursor-pointer transition-all ${
                    selectedImageIdx === idx
                      ? 'border-[#752f72] ring-2 ring-[#752f72]/20'
                      : 'border-gray-200 hover:border-gray-400'
                  }`}
                >
                  <img
                    src={img}
                    alt={`${product.name} miniature ${idx + 1}`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Details */}
        <div className="p-6 flex flex-col justify-between gap-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between pr-8">
              <span className="text-xs font-bold uppercase tracking-wider text-[#752f72]">
                {product.brand}
              </span>
              <div className="flex items-center gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className="w-3.5 h-3.5 fill-[#F19D76] text-[#F19D76]"
                  />
                ))}
              </div>
            </div>

            <h2 className="font-display text-xl font-bold text-[#222222] leading-snug">
              {product.name}
            </h2>

            <div className="flex items-baseline gap-3 pt-1">
              <span className="text-2xl font-bold text-[#752f72] tabular-nums">
                {product.priceText}
              </span>
              {product.regularPriceText && (
                <span className="text-sm text-gray-400 line-through tabular-nums">
                  {product.regularPriceText}
                </span>
              )}
            </div>

            <div className="text-xs text-gray-600 space-y-1.5 pt-2 border-t border-gray-100">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#008749] shrink-0" />
                <span>Produit 100% authentique — Parapharmacie Guéliz Marrakech</span>
              </div>
              <div className="flex items-center gap-2">
                <Truck className="w-4 h-4 text-[#752f72] shrink-0" />
                <span>
                  Livraison gratuite le même jour à Marrakech · Offerte dès 700 DH hors Marrakech
                </span>
              </div>
            </div>
          </div>

          {/* Quantity & Actions */}
          <div className="space-y-3 pt-3 border-t border-gray-100">
            <div className="flex items-center gap-3">
              <div className="flex items-center border border-gray-200 rounded-lg bg-white">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="p-2.5 text-gray-600 hover:text-[#752f72] cursor-pointer"
                  aria-label="Diminuer la quantité"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="px-3 text-sm font-semibold tabular-nums min-w-[2rem] text-center">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  className="p-2.5 text-gray-600 hover:text-[#752f72] cursor-pointer"
                  aria-label="Augmenter la quantité"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAdd}
                className={`flex-1 py-2.5 px-4 rounded-lg text-sm font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                  added
                    ? 'bg-[#008749] text-white'
                    : 'bg-[#752f72] hover:bg-[#bb0d79] text-white'
                }`}
              >
                {added ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Ajouté au panier</span>
                  </>
                ) : (
                  <>
                    <ShoppingCart className="w-4 h-4" />
                    <span>Ajouter Au Panier</span>
                  </>
                )}
              </button>
            </div>

            <button
              type="button"
              onClick={() => onToggleWishlist(product)}
              className={`w-full py-2 px-4 rounded-lg border text-xs font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                isWishlisted
                  ? 'border-[#bb0d79] bg-[#bb0d79]/5 text-[#bb0d79]'
                  : 'border-gray-200 text-gray-700 hover:border-[#752f72] hover:text-[#752f72]'
              }`}
            >
              <Heart className={`w-3.5 h-3.5 ${isWishlisted ? 'fill-current' : ''}`} />
              <span>
                {isWishlisted
                  ? 'Dans votre liste de souhaits'
                  : 'Ajouter à ma liste de souhaits'}
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
