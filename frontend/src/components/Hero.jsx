import React, { useEffect, useRef, useState } from 'react';
import { Button } from './ui/button';
import { heroStats } from '../mockData';
import { ArrowRight, PlayCircle } from 'lucide-react';

export const Hero = () => {
  const [animatedStats, setAnimatedStats] = useState(heroStats.map(() => 0));
  const statsRef = useRef(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated) {
          animateStats();
          setHasAnimated(true);
        }
      },
      { threshold: 0.3 }
    );

    if (statsRef.current) {
      observer.observe(statsRef.current);
    }

    return () => observer.disconnect();
  }, [hasAnimated]);

  const animateStats = () => {
    heroStats.forEach((stat, index) => {
      let current = 0;
      const increment = stat.number / 50;
      const timer = setInterval(() => {
        current += increment;
        if (current >= stat.number) {
          current = stat.number;
          clearInterval(timer);
        }
        setAnimatedStats(prev => {
          const newStats = [...prev];
          newStats[index] = Math.floor(current);
          return newStats;
        });
      }, 40);
    });
  };

  const scrollToSection = (e, href) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  return (
    <section 
      id="home" 
      className="relative min-h-screen flex items-center pt-20 overflow-hidden"
      style={{
        background: `linear-gradient(rgba(0, 0, 0, 0.7), rgba(42, 92, 92, 0.8)), url('https://images.unsplash.com/photo-1648142375707-03918153f53e?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Nzh8MHwxfHNlYXJjaHwxfHxpbmR1c3RyaWFsJTIwYm90dGxpbmd8ZW58MHx8fHwxNzY0NjY0NTU1fDA&ixlib=rb-4.1.0&q=85')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}
    >
      <div className="container mx-auto px-4 py-20 text-center text-white relative z-10">
        <div className="max-w-4xl mx-auto animate-in fade-in slide-in-from-bottom duration-700">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
            Официальное представительство <span className="text-[#6FC0C0]">NELDEN</span> в России
          </h1>
          <p className="text-lg md:text-xl lg:text-2xl mb-10 text-gray-100 leading-relaxed max-w-3xl mx-auto">
            Итальянские линии розлива напитков и технологическое оборудование. Полный спектр услуг: поставка, монтаж, сервисное обслуживание, обучение персонала
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button 
              size="lg"
              onClick={(e) => scrollToSection(e, '#contact')}
              className="bg-[#3D8383] hover:bg-[#2A5C5C] text-white px-8 py-6 text-lg font-semibold shadow-2xl hover:shadow-[#3D8383]/50 transition-all hover:scale-105 uppercase tracking-wide"
            >
              Заказать консультацию
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button 
              size="lg"
              variant="outline"
              onClick={(e) => scrollToSection(e, '#equipment')}
              className="border-2 border-white text-white hover:bg-white hover:text-[#3D8383] px-8 py-6 text-lg font-semibold transition-all hover:scale-105 uppercase tracking-wide"
            >
              Смотреть оборудование
            </Button>
          </div>
        </div>

        {/* Stats Section */}
        <div 
          ref={statsRef}
          className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 mt-20 max-w-5xl mx-auto"
        >
          {heroStats.map((stat, index) => (
            <div 
              key={index} 
              className="text-center transform hover:scale-110 transition-transform duration-300"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#6FC0C0] mb-3">
                {animatedStats[index]}{stat.suffix}
              </div>
              <div className="text-sm md:text-base text-gray-200 uppercase tracking-wider font-medium">
                {stat.text}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-white to-transparent"></div>
    </section>
  );
};
