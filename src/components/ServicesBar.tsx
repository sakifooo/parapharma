import React from 'react';
import { SERVICE_PILLARS } from '../data/storefront';

export const ServicesBar: React.FC = () => {
  return (
    <section className="bg-[#F7F7F8] border-y border-gray-200 py-10 my-10">
      <div className="max-w-[1440px] mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICE_PILLARS.map((svc) => (
            <div
              key={svc.id}
              className="bg-white border border-gray-200/80 rounded-xl p-5 flex items-start gap-4 shadow-xs"
            >
              <img
                src={svc.image}
                alt={svc.title}
                referrerPolicy="no-referrer"
                loading="lazy"
                className="w-12 h-12 object-contain shrink-0"
              />
              <div className="min-w-0">
                <h3 className="text-xs font-bold uppercase tracking-wide text-[#752f72]">
                  {svc.title}
                </h3>
                <p className="text-xs text-gray-600 mt-1 leading-relaxed">
                  {svc.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
