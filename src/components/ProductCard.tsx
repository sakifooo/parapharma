import React, { useState } from 'react';
import { Check, Eye, Heart, ShoppingCart, Star } from 'lucide-react';
import type { Product } from '../types/store';

interface ProductCardProps {
  product: Product;
  isWishlisted: boolean;
  onAddToCart: (product: Product) => void;
  onToggleWishlist: (product: Product) => void;
  onQuickView: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  isWishlisted,
  onAddToCart,
  onToggleWishlist,
  onQuickView,
}) => {
  const [imgError, setImgError] = useState(false);
  const [justAdded, setJustAdded] = useState(false);

  const handleAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    onAddToCart(product);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1100);
  };

  return (
    <article className="group bg-white border border-gray-200/80 rounded-xl overflow-hidden flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:border-[#752f72]/30">
      {/* Image Stage */}
      <div
        onClick={() => onQuickView(product)}
        className="relative aspect-[297/310] bg-white p-4 overflow-hidden cursor-pointer flex items-center justify-center border-b border-gray-100"
      >
        {/* Top-left single flag (Neuf or Discount) */}
        {(product.discount || product.isNew) && (
          <div className="absolute top-2.5 left-2.5 z-10 flex flex-col gap-1 items-start">
            {product.discount && (
              <span className="px-2 py-0.5 text-[11px] font-bold bg-[#bb0d79] text-white rounded">
                {product.discount}
              </span>
            )}
            {product.isNew && (
              <span className="px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide bg-[#752f72] text-white rounded">
                Neuf
              </span>
            )}
          </div>
        )}

        {/* Quick View & Wishlist Buttons */}
        <div className="absolute top-2.5 right-2.5 z-10 flex flex-col gap-1.5 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-200">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleWishlist(product);
            }}
            aria-label="Ajouter aux souhaits"
            title="Liste de souhaits"
            className={`w-8 h-8 rounded-full border shadow-sm flex items-center justify-center transition-colors cursor-pointer ${
              isWishlisted
                ? 'bg-[#bb0d79] border-[#bb0d79] text-white'
                : 'bg-white border-gray-200 text-gray-600 hover:text-[#bb0d79] hover:border-[#bb0d79]'
            }`}
          >
            <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onQuickView(product);
            }}
            aria-label="Aperçu rapide"
            title="Aperçu rapide"
            className="w-8 h-8 rounded-full bg-white border border-gray-200 shadow-sm text-gray-600 hover:text-[#752f72] hover:border-[#752f72] flex items-center justify-center transition-colors cursor-pointer"
          >
            <Eye className="w-4 h-4" />
          </button>
        </div>

        {/* Product Image + Hover Secondary Image */}
        {!imgError ? (
          <>
            <img
              src={product.image}
              alt={product.name}
              referrerPolicy="no-referrer"
              loading="lazy"
              onError={() => setImgError(true)}
              className={`max-h-full max-w-full object-contain transition-opacity duration-300 ${
                product.hoverImage ? 'group-hover:opacity-0' : 'group-hover:scale-105 transition-transform'
              }`}
            />
            {product.hoverImage && (
              <img
                src={product.hoverImage}
                alt={`${product.name} vue secondaire`}
                referrerPolicy="no-referrer"
                loading="lazy"
                className="absolute inset-4 m-auto max-h-[calc(100%-2rem)] max-w-[calc(100%-2rem)] object-contain opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
              />
            )}
          </>
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center bg-[#F7F5F8] text-center p-4 rounded-lg">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#752f72]">
              {product.brand}
            </span>
            <span className="text-xs text-gray-500 mt-1 line-clamp-2">{product.name}</span>
          </div>
        )}
      </div>

      {/* Product Info */}
      <div className="p-3.5 flex flex-col flex-1 justify-between gap-2.5">
        <div>
          {/* Stars & Brand */}
          <div className="flex items-center justify-between gap-2 mb-1">
            <span className="text-[10px] font-semibold uppercase tracking-wider text-gray-400 truncate">
              {product.brand}
            </span>
            <div className="flex items-center gap-0.5 shrink-0" aria-label="Note 5 sur 5">
              {Array.from({ length: 5 }).map((_, idx) => (
                <Star
                  key={idx}
                  className="w-3 h-3 fill-[#F19D76] text-[#F19D76]"
                />
              ))}
            </div>
          </div>

          {/* Title */}
          <button
            type="button"
            onClick={() => onQuickView(product)}
            className="text-left w-full cursor-pointer"
          >
            <h3 className="text-[13px] font-medium text-[#222222] group-hover:text-[#752f72] transition-colors line-clamp-2 min-h-[2.4rem] leading-snug">
              {product.name}
            </h3>
          </button>
        </div>

        {/* Price + Add to Cart */}
        <div className="pt-1 space-y-2.5">
          <div className="flex items-baseline gap-2 flex-wrap">
            <span className="text-[15px] font-bold text-[#752f72] tabular-nums">
              {product.priceText}
            </span>
            {product.regularPriceText && (
              <span className="text-xs text-gray-400 line-through tabular-nums">
                {product.regularPriceText}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={handleAdd}
            className={`w-full py-2 px-3 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-all duration-200 cursor-pointer whitespace-nowrap ${
              justAdded
                ? 'bg-[#008749] text-white'
                : 'bg-[#752f72] hover:bg-[#bb0d79] text-white'
            }`}
          >
            {justAdded ? (
              <>
                <Check className="w-3.5 h-3.5" />
                <span>Ajouté au panier</span>
              </>
            ) : (
              <>
                <ShoppingCart className="w-3.5 h-3.5" />
                <span>Ajouter Au Panier</span>
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
};
