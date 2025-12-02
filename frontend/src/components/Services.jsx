import React, { useEffect, useRef, useState } from 'react';
import { Card } from './ui/card';
import { services } from '../mockData';
import * as Icons from 'lucide-react';

export const Services = () => {
  const [visibleCards, setVisibleCards] = useState([]);
  const cardsRef = useRef([]);

  useEffect(() => {
    const observers = cardsRef.current.map((card, index) => {
      const observer = new IntersectionObserver(
        (entries) => {
          if (entries[0].isIntersecting) {
            setTimeout(() => {
              setVisibleCards(prev => [...prev, index]);
            }, index * 100);
          }
        },
        { threshold: 0.2 }
      );
      if (card) observer.observe(card);
      return observer;
    });

    return () => observers.forEach(observer => observer.disconnect());
  }, []);

  return (
    <section id="services" className="py-32 relative overflow-hidden">
      {/* Background with pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-white via-[#F5F7F9] to-white"></div>
      <div 
        className="absolute inset-0 opacity-3"
        style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, #3D8383 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }}
      ></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-20">
          <div className="inline-block mb-4 px-6 py-2 bg-[#3D8383]/10 rounded-full">
            <span className="text-[#3D8383] font-bold text-sm uppercase tracking-widest">Our Services</span>
          </div>
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-black text-[#2A5C5C] mb-6 relative inline-block">
            Наши услуги в России
            <span className="absolute -bottom-3 left-1/2 transform -translate-x-1/2 w-32 h-1.5 bg-gradient-to-r from-transparent via-[#3D8383] to-transparent"></span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mt-8 leading-relaxed">
            Комплексная поддержка на всех этапах работы с оборудованием
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {services.map((service, index) => {
            const IconComponent = Icons[service.icon];
            return (
              <div
                key={service.id}
                ref={el => cardsRef.current[index] = el}
                className={`transform transition-all duration-700 ${
                  visibleCards.includes(index) 
                    ? 'opacity-100 translate-y-0' 
                    : 'opacity-0 translate-y-10'
                }`}
              >
                <Card className="service-card h-full p-8 text-center hover:shadow-2xl transition-all duration-500 group relative overflow-hidden border-0 bg-white">
                  {/* Gradient border on hover */}
                  <div className="absolute inset-0 bg-gradient-to-br from-[#3D8383] via-[#6FC0C0] to-[#3D8383] opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="absolute inset-[2px] bg-white rounded-lg"></div>
                  
                  <div className="relative z-10">
                    {/* Icon */}
                    <div className="relative inline-block mb-6">
                      <div className="w-20 h-20 bg-gradient-to-br from-[#3D8383] to-[#2A5C5C] rounded-2xl flex items-center justify-center mx-auto group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-lg">
                        <IconComponent className="w-10 h-10 text-white" />
                      </div>
                      {/* Decorative ring */}
                      <div className="absolute inset-0 border-4 border-[#6FC0C0]/20 rounded-2xl group-hover:scale-125 transition-transform duration-500"></div>
                    </div>

                    <h3 className="text-2xl font-bold text-[#2A5C5C] mb-4 group-hover:text-[#3D8383] transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed text-base">
                      {service.description}
                    </p>

                    {/* Hover indicator */}
                    <div className="mt-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      <div className="w-12 h-1 bg-gradient-to-r from-[#3D8383] to-[#6FC0C0] mx-auto rounded-full"></div>
                    </div>
                  </div>
                </Card>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
