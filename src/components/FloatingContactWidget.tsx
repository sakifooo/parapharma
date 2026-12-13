import React, { useState } from 'react';
import { MessageCircle, Phone, X } from 'lucide-react';
import { STORE_INFO } from '../data/storefront';

export const FloatingContactWidget: React.FC = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2.5">
      {open && (
        <div className="bg-white border border-gray-200 rounded-2xl shadow-2xl p-3 w-56 space-y-2">
          <a
            href={STORE_INFO.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-gray-50 transition-colors"
          >
            <span className="w-9 h-9 rounded-full bg-[#79da00] text-white flex items-center justify-center shrink-0">
              <MessageCircle className="w-4 h-4" />
            </span>
            <div>
              <div className="text-xs font-bold text-[#222222]">Whatsapp</div>
              <div className="text-[11px] text-gray-500">{STORE_INFO.whatsappPhone}</div>
            </div>
          </a>
          <a
            href={`tel:${STORE_INFO.callbackPhone}`}
            className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-gray-50 transition-colors"
          >
            <span className="w-9 h-9 rounded-full bg-[#53c3ff] text-white flex items-center justify-center shrink-0">
              <Phone className="w-4 h-4" />
            </span>
            <div>
              <div className="text-xs font-bold text-[#222222]">Appelez-nous</div>
              <div className="text-[11px] text-gray-500">05 24 44 78 35</div>
            </div>
          </a>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-2 px-4 py-3 rounded-full bg-[#c6426e] hover:bg-[#bb0d79] text-white shadow-lg transition-all cursor-pointer"
        aria-label="Contactez nous"
      >
        {open ? (
          <X className="w-5 h-5" />
        ) : (
          <MessageCircle className="w-5 h-5" />
        )}
        <span className="text-xs font-semibold whitespace-nowrap">Contactez nous</span>
      </button>
    </div>
  );
};
