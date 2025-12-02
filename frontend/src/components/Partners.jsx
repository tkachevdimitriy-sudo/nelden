import React from 'react';
import { partners } from '../mockData';

export const Partners = () => {
  return (
    <section className="py-20 bg-[#F5F7F9]">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-[#2A5C5C] mb-4 relative inline-block">
            Наши партнеры в России
            <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-20 h-1 bg-[#3D8383] translate-y-4"></span>
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 max-w-6xl mx-auto">
          {partners.map((partner) => (
            <div
              key={partner.id}
              className="bg-white p-6 rounded-lg flex items-center justify-center h-32 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-2 group"
            >
              <div className="text-xl font-bold text-gray-400 group-hover:text-[#3D8383] transition-colors text-center">
                {partner.name}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
