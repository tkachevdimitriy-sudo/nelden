import React from 'react';
import { Card } from './ui/card';
import { services } from '../mockData';
import * as Icons from 'lucide-react';

export const Services = () => {
  return (
    <section id="services" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-[#2A5C5C] mb-4 relative inline-block">
            Наши услуги в России
            <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-20 h-1 bg-[#3D8383] translate-y-4"></span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {services.map((service, index) => {
            const IconComponent = Icons[service.icon];
            return (
              <Card 
                key={service.id} 
                className="p-8 text-center hover:shadow-2xl transition-all duration-300 group border-t-4 border-[#3D8383] hover:-translate-y-2"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="w-16 h-16 bg-[#3D8383]/10 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-[#3D8383] transition-all duration-300">
                  <IconComponent className="w-8 h-8 text-[#3D8383] group-hover:text-white transition-all duration-300" />
                </div>
                <h3 className="text-xl font-bold text-[#2A5C5C] mb-4 group-hover:text-[#3D8383] transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {service.description}
                </p>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};
