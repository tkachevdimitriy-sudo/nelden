import React, { useEffect, useRef, useState } from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { equipmentSeries } from '../mockData';
import { Check } from 'lucide-react';

export const Equipment = () => {
  const [visibleCards, setVisibleCards] = useState([]);
  const cardsRef = useRef([]);

  useEffect(() => {
    const observers = cardsRef.current.map((card, index) => {
      const observer = new IntersectionObserver(
        (entries) => {
          if (entries[0].isIntersecting) {
            setTimeout(() => {
              setVisibleCards(prev => [...prev, index]);
            }, index * 200);
          }
        },
        { threshold: 0.2 }
      );
      if (card) observer.observe(card);
      return observer;
    });

    return () => observers.forEach(observer => observer.disconnect());
  }, []);

  const scrollToContact = (e) => {
    e.preventDefault();
    const element = document.querySelector('#contact');
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  return (
    <section id="equipment" className="py-20 bg-[#F5F7F9]">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-in fade-in slide-in-from-bottom duration-700">
          <h2 className="text-4xl md:text-5xl font-bold text-[#2A5C5C] mb-4 relative inline-block">
            Основные серии оборудования
            <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-20 h-1 bg-[#3D8383] translate-y-4"></span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {equipmentSeries.map((series, index) => (
            <div
              key={series.id}
              ref={el => cardsRef.current[index] = el}
              className={`transform transition-all duration-700 ${
                visibleCards.includes(index) 
                  ? 'opacity-100 translate-y-0' 
                  : 'opacity-0 translate-y-10'
              }`}
            >
              <Card className="h-full overflow-hidden hover:shadow-2xl transition-all duration-300 group border-t-4 hover:scale-105" style={{ borderTopColor: series.color }}>
                <div 
                  className="p-6 text-white text-center transition-all duration-300 group-hover:brightness-110"
                  style={{ backgroundColor: series.color }}
                >
                  <h3 className="text-3xl font-bold mb-2">{series.name}</h3>
                  <p className="text-sm opacity-90 uppercase tracking-wide">{series.subtitle}</p>
                </div>
                
                <div className="p-8">
                  <p className="text-gray-700 mb-6 leading-relaxed">{series.description}</p>
                  
                  <ul className="space-y-3 mb-8">
                    {series.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <Check className="w-5 h-5 text-[#3D8383] flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700 text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  
                  <Button 
                    onClick={scrollToContact}
                    className="w-full bg-[#3D8383] hover:bg-[#2A5C5C] text-white transition-all hover:shadow-lg"
                  >
                    Запросить каталог
                  </Button>
                </div>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
