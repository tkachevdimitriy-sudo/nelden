import React, { useEffect, useRef, useState } from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { equipmentSeries } from '../mockData';
import { Check, ArrowRight } from 'lucide-react';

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
    <section id="equipment" className="py-32 relative overflow-hidden">
      {/* Background with subtle pattern */}
      <div className="absolute inset-0 bg-gradient-to-b from-gray-50 via-white to-gray-50"></div>
      <div 
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1676474508989-40ddb421e426?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzl8MHwxfHNlYXJjaHwxfHxwcm9kdWN0aW9uJTIwZmFjaWxpdHl8ZW58MHx8fHwxNzY0NjY0NTYwfDA&ixlib=rb-4.1.0&q=85')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed'
        }}
      ></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-20 animate-in fade-in slide-in-from-bottom duration-700">
          <div className="inline-block mb-4 px-6 py-2 bg-[#3D8383]/10 rounded-full">
            <span className="text-[#3D8383] font-bold text-sm uppercase tracking-widest">Our Equipment</span>
          </div>
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-black text-[#2A5C5C] mb-6 relative inline-block">
            Основные серии оборудования
            <span className="absolute -bottom-3 left-1/2 transform -translate-x-1/2 w-32 h-1.5 bg-gradient-to-r from-transparent via-[#3D8383] to-transparent"></span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mt-8 leading-relaxed">
            Итальянское качество и инновации для вашего производства
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-7xl mx-auto">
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
              <Card className="equipment-card h-full overflow-hidden hover:shadow-2xl transition-all duration-500 group relative border-0">
                {/* Gradient Border Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#3D8383] via-[#2A5C5C] to-[#3D8383] opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="absolute inset-[2px] bg-white rounded-lg"></div>
                
                <div className="relative z-10">
                  {/* Header with background image and gradient overlay */}
                  <div 
                    className="relative p-8 text-white text-center overflow-hidden transition-all duration-500 group-hover:scale-105"
                    style={{ 
                      minHeight: '200px',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'center'
                    }}
                  >
                    {/* Background Image */}
                    <div 
                      className="absolute inset-0 transition-transform duration-500 group-hover:scale-110"
                      style={{
                        backgroundImage: `url('${series.image}')`,
                        backgroundSize: 'cover',
                        backgroundPosition: 'center'
                      }}
                    ></div>
                    
                    {/* Gradient Overlay */}
                    <div 
                      className="absolute inset-0 transition-opacity duration-500"
                      style={{ 
                        background: `linear-gradient(135deg, ${series.color}ee 0%, ${series.color}cc 100%)`
                      }}
                    ></div>
                    
                    {/* Decorative elements */}
                    <div className="absolute inset-0 opacity-10 group-hover:opacity-20 transition-opacity">
                      <div className="absolute -top-12 -right-12 w-32 h-32 bg-white rounded-full"></div>
                      <div className="absolute -bottom-8 -left-8 w-24 h-24 bg-white rounded-full"></div>
                    </div>
                    
                    <h3 className="text-4xl font-black mb-3 relative z-10 tracking-wider drop-shadow-lg">{series.name}</h3>
                    <p className="text-sm opacity-95 uppercase tracking-widest font-bold relative z-10 drop-shadow-md">{series.subtitle}</p>
                  </div>
                  
                  <div className="p-8">
                    <p className="text-gray-700 mb-8 leading-relaxed text-base">{series.description}</p>
                    
                    <ul className="space-y-4 mb-10">
                      {series.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-3 group/item">
                          <div className="w-6 h-6 rounded-full bg-[#3D8383]/10 flex items-center justify-center flex-shrink-0 mt-0.5 group-hover/item:bg-[#3D8383] transition-colors">
                            <Check className="w-4 h-4 text-[#3D8383] group-hover/item:text-white transition-colors" />
                          </div>
                          <span className="text-gray-700 text-sm leading-relaxed">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    
                    <Button 
                      onClick={scrollToContact}
                      className="w-full bg-[#3D8383] hover:bg-[#2A5C5C] text-white transition-all hover:shadow-xl font-bold py-6 text-base uppercase tracking-wider group/btn"
                    >
                      <span>Запросить каталог</span>
                      <ArrowRight className="ml-2 w-5 h-5 group-hover/btn:translate-x-1 transition-transform" />
                    </Button>
                  </div>
                </div>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
