import React, { useState } from 'react';
import {
  CheckCircle2,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  Truck,
  X,
} from 'lucide-react';
import { STORE_INFO } from '../data/storefront';
import type { CartItem } from '../types/store';

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
}

function formatMad(value: number): string {
  return (
    value
      .toFixed(2)
      .replace('.', ',')
      .replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' MAD'
  );
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}) => {
  const [checkoutStep, setCheckoutStep] = useState<'cart' | 'form' | 'confirmed'>('cart');
  const [cityType, setCityType] = useState<'marrakech' | 'hors-marrakech'>('marrakech');
  const [paymentMethod, setPaymentMethod] = useState<'cod' | 'card'>('cod');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');
  const [orderNumber, setOrderNumber] = useState('');

  if (!open) return null;

  const subtotal = items.reduce(
    (sum, it) => sum + it.product.price * it.quantity,
    0
  );
  const shippingCost =
    items.length === 0
      ? 0
      : cityType === 'marrakech'
      ? 0
      : subtotal >= STORE_INFO.freeDeliveryThreshold
      ? 0
      : 35;
  const total = subtotal + shippingCost;
  const remainingForFree = Math.max(0, STORE_INFO.freeDeliveryThreshold - subtotal);
  const progressPct = Math.min(100, (subtotal / STORE_INFO.freeDeliveryThreshold) * 100);

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const id = 'NE-' + Math.floor(100000 + Math.random() * 900000);
    setOrderNumber(id);
    setCheckoutStep('confirmed');
    onClearCart();
  };

  const handleClose = () => {
    if (checkoutStep === 'confirmed') {
      setCheckoutStep('cart');
    }
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 backdrop-blur-[1px] flex justify-end"
      onClick={handleClose}
    >
      <aside
        className="w-full max-w-md bg-white h-full flex flex-col shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="px-5 py-4 bg-[#EFEFEF] border-b border-gray-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-[#752f72]" />
            <h2 className="font-display text-lg font-bold text-[#222222]">
              {checkoutStep === 'confirmed'
                ? 'Commande confirmée'
                : checkoutStep === 'form'
                ? 'Finaliser la commande'
                : `Mon Panier (${items.reduce((s, i) => s + i.quantity, 0)})`}
            </h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            className="p-1.5 rounded-full hover:bg-gray-200 text-gray-600 cursor-pointer"
            aria-label="Fermer le panier"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free Delivery Progress Bar */}
        {checkoutStep === 'cart' && items.length > 0 && (
          <div className="px-5 py-3 bg-[#752f72]/5 border-b border-[#752f72]/15">
            <div className="flex items-center gap-2 text-xs text-[#222222] mb-1.5">
              <Truck className="w-4 h-4 text-[#752f72] shrink-0" />
              {remainingForFree === 0 ? (
                <span className="font-medium text-[#008749]">
                  Livraison gratuite partout au Maroc débloquée !
                </span>
              ) : (
                <span>
                  Livraison gratuite à Marrakech · Plus que{' '}
                  <strong className="text-[#752f72] tabular-nums">
                    {formatMad(remainingForFree)}
                  </strong>{' '}
                  pour la livraison offerte hors Marrakech
                </span>
              )}
            </div>
            <div className="w-full h-1.5 bg-gray-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-[#752f72] transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        )}

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto p-5">
          {checkoutStep === 'confirmed' ? (
            <div className="text-center py-8 space-y-4">
              <CheckCircle2 className="w-14 h-14 text-[#008749] mx-auto" />
              <h3 className="font-display text-2xl font-bold text-[#222222]">
                Merci {customerName || 'cher client'} !
              </h3>
              <p className="text-sm text-gray-600">
                Votre commande <strong className="text-[#752f72]">{orderNumber}</strong> a été
                enregistrée par notre équipe de pharmaciens à Guéliz, Marrakech.
              </p>
              <div className="bg-[#F7F7F8] border border-gray-200 rounded-xl p-4 text-left text-xs space-y-1.5">
                <div>
                  <strong>Zone :</strong>{' '}
                  {cityType === 'marrakech'
                    ? 'Marrakech (Livraison le même jour)'
                    : 'Hors Marrakech (24h–48h)'}
                </div>
                <div>
                  <strong>Adresse :</strong> {customerAddress}
                </div>
                <div>
                  <strong>Téléphone :</strong> {customerPhone}
                </div>
                <div>
                  <strong>Mode de paiement :</strong>{' '}
                  {paymentMethod === 'cod'
                    ? 'Paiement à la livraison (Espèces)'
                    : 'Paiement en ligne sécurisé'}
                </div>
              </div>
              <button
                type="button"
                onClick={handleClose}
                className="w-full py-3 rounded-lg bg-[#752f72] hover:bg-[#bb0d79] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                Continuer mes achats
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="text-center py-16 space-y-3">
              <ShoppingBag className="w-12 h-12 text-gray-300 mx-auto" />
              <p className="text-sm font-medium text-gray-700">
                Il n&apos;y a plus d&apos;articles dans votre panier.
              </p>
              <p className="text-xs text-gray-500">
                Découvrez nos promotions ISDIN, soins visage et compléments alimentaires.
              </p>
            </div>
          ) : checkoutStep === 'cart' ? (
            <div className="divide-y divide-gray-100">
              {items.map(({ product, quantity }) => (
                <div key={product.id} className="py-3.5 flex gap-3.5">
                  <img
                    src={product.image}
                    alt={product.name}
                    referrerPolicy="no-referrer"
                    className="w-16 h-16 object-contain rounded-lg border border-gray-200 bg-white p-1 shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="text-[11px] font-semibold uppercase text-gray-400">
                      {product.brand}
                    </div>
                    <h4 className="text-xs font-medium text-[#222222] line-clamp-2 leading-snug">
                      {product.name}
                    </h4>
                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center border border-gray-200 rounded-md">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(product.id, -1)}
                          className="p-1.5 text-gray-600 hover:text-[#752f72] cursor-pointer"
                          aria-label="Diminuer"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-2 text-xs font-semibold tabular-nums">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(product.id, 1)}
                          className="p-1.5 text-gray-600 hover:text-[#752f72] cursor-pointer"
                          aria-label="Augmenter"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <div className="flex items-center gap-2.5">
                        <span className="text-xs font-bold text-[#752f72] tabular-nums">
                          {formatMad(product.price * quantity)}
                        </span>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(product.id)}
                          className="text-gray-400 hover:text-[#bb0d79] cursor-pointer"
                          aria-label="Supprimer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <form id="checkout-form" onSubmit={handleSubmitOrder} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Nom complet *
                </label>
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Ex: Salma Benali"
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#752f72]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Téléphone *
                </label>
                <input
                  type="tel"
                  required
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder="06 XX XX XX XX"
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#752f72]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                  Zone de livraison
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setCityType('marrakech')}
                    className={`p-2.5 rounded-lg border text-xs font-semibold text-left cursor-pointer ${
                      cityType === 'marrakech'
                        ? 'border-[#752f72] bg-[#752f72]/5 text-[#752f72]'
                        : 'border-gray-200 text-gray-600'
                    }`}
                  >
                    <div>Marrakech</div>
                    <div className="text-[11px] font-normal text-[#008749]">
                      Gratuit le même jour
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => setCityType('hors-marrakech')}
                    className={`p-2.5 rounded-lg border text-xs font-semibold text-left cursor-pointer ${
                      cityType === 'hors-marrakech'
                        ? 'border-[#752f72] bg-[#752f72]/5 text-[#752f72]'
                        : 'border-gray-200 text-gray-600'
                    }`}
                  >
                    <div>Hors Marrakech</div>
                    <div className="text-[11px] font-normal text-gray-500">
                      {subtotal >= 700 ? 'Gratuit (≥700 DH)' : '35,00 MAD'}
                    </div>
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Adresse de livraison complète *
                </label>
                <textarea
                  required
                  rows={2}
                  value={customerAddress}
                  onChange={(e) => setCustomerAddress(e.target.value)}
                  placeholder="Rue, résidence, quartier, ville..."
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#752f72]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                  Mode de paiement
                </label>
                <div className="space-y-2">
                  <label className="flex items-center gap-2.5 p-2.5 border border-gray-200 rounded-lg cursor-pointer text-xs">
                    <input
                      type="radio"
                      name="payment"
                      checked={paymentMethod === 'cod'}
                      onChange={() => setPaymentMethod('cod')}
                      className="accent-[#752f72]"
                    />
                    <span className="font-medium">Paiement à la livraison (Cash on Delivery)</span>
                  </label>
                  <label className="flex items-center gap-2.5 p-2.5 border border-gray-200 rounded-lg cursor-pointer text-xs">
                    <input
                      type="radio"
                      name="payment"
                      checked={paymentMethod === 'card'}
                      onChange={() => setPaymentMethod('card')}
                      className="accent-[#752f72]"
                    />
                    <span className="font-medium">Carte bancaire (CMI 100% Sécurisé)</span>
                  </label>
                </div>
              </div>
            </form>
          )}
        </div>

        {/* Drawer Footer */}
        {items.length > 0 && checkoutStep !== 'confirmed' && (
          <div className="p-5 bg-[#FAFAFB] border-t border-gray-200 space-y-3">
            <div className="space-y-1 text-xs">
              <div className="flex justify-between text-gray-600">
                <span>Sous-total</span>
                <span className="font-semibold tabular-nums">{formatMad(subtotal)}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Livraison ({cityType === 'marrakech' ? 'Marrakech' : 'Maroc'})</span>
                <span className="font-semibold text-[#008749] tabular-nums">
                  {shippingCost === 0 ? 'Gratuit' : formatMad(shippingCost)}
                </span>
              </div>
              <div className="flex justify-between text-base font-bold text-[#222222] pt-2 border-t border-gray-200">
                <span>Total TTC</span>
                <span className="text-[#752f72] tabular-nums">{formatMad(total)}</span>
              </div>
            </div>

            {checkoutStep === 'cart' ? (
              <button
                type="button"
                onClick={() => setCheckoutStep('form')}
                className="w-full py-3 rounded-lg bg-[#752f72] hover:bg-[#bb0d79] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                Commander maintenant
              </button>
            ) : (
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setCheckoutStep('cart')}
                  className="px-4 py-3 rounded-lg border border-gray-300 text-xs font-semibold text-gray-700 hover:bg-gray-100 cursor-pointer"
                >
                  Retour
                </button>
                <button
                  type="submit"
                  form="checkout-form"
                  className="flex-1 py-3 rounded-lg bg-[#752f72] hover:bg-[#bb0d79] text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  Confirmer la commande
                </button>
              </div>
            )}
          </div>
        )}
      </aside>
    </div>
  );
};
