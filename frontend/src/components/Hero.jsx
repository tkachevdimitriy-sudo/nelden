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
      className="hero-section relative min-h-screen flex items-center pt-20 overflow-hidden"
    >
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1648142375707-03918153f53e?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Nzh8MHwxfHNlYXJjaHwxfHxpbmR1c3RyaWFsJTIwYm90dGxpbmd8ZW58MHx8fHwxNzY0NjY0NTU1fDA&ixlib=rb-4.1.0&q=85')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed'
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-[#1a2332]/95 via-[#2A5C5C]/90 to-[#1a2332]/95"></div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute inset-0 z-0 opacity-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-[#6FC0C0] rounded-full filter blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#3D8383] rounded-full filter blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 py-20 text-center text-white relative z-10">
        <div className="max-w-5xl mx-auto">
          {/* Main Heading */}
          <div className="mb-8 animate-in fade-in slide-in-from-bottom duration-700">
            <div className="inline-block mb-4 px-6 py-2 bg-[#3D8383]/20 backdrop-blur-sm rounded-full border border-[#6FC0C0]/30">
              <span className="text-[#6FC0C0] font-semibold text-sm uppercase tracking-wider">Italian Excellence in Russia</span>
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold mb-6 leading-tight">
              <span className="block mb-2">Официальное представительство</span>
              <span className="text-[#6FC0C0] block relative inline-block">
                NELDEN
                <span className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#6FC0C0] to-transparent"></span>
              </span>
              <span className="block mt-2">в России</span>
            </h1>
          </div>

          <p className="text-xl md:text-2xl lg:text-3xl mb-12 text-gray-100 leading-relaxed max-w-4xl mx-auto font-light">
            Итальянские линии розлива напитков и технологическое оборудование. <br className="hidden md:block" />
            <span className="text-[#6FC0C0] font-medium">Полный спектр услуг премиум-класса</span>
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-20">
            <Button 
              size="lg"
              onClick={(e) => scrollToSection(e, '#contact')}
              className="hero-cta-primary bg-[#3D8383] hover:bg-[#2A5C5C] text-white px-10 py-7 text-lg font-bold shadow-2xl hover:shadow-[#3D8383]/50 transition-all hover:scale-105 uppercase tracking-wider border-2 border-[#6FC0C0]/30"
            >
              <span>Заказать консультацию</span>
              <ArrowRight className="ml-3 w-6 h-6" />
            </Button>
            <Button 
              size="lg"
              variant="outline"
              onClick={(e) => scrollToSection(e, '#equipment')}
              className="hero-cta-secondary border-2 border-[#6FC0C0] text-[#6FC0C0] hover:bg-[#6FC0C0] hover:text-[#1a2332] px-10 py-7 text-lg font-bold transition-all hover:scale-105 uppercase tracking-wider backdrop-blur-sm bg-white/5"
            >
              Смотреть оборудование
            </Button>
          </div>
        </div>

        {/* Stats Section with Enhanced Design */}
        <div 
          ref={statsRef}
          className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 max-w-6xl mx-auto"
        >
          {heroStats.map((stat, index) => (
            <div 
              key={index} 
              className="stat-card relative group"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="relative z-10 text-center transform transition-all duration-500 group-hover:scale-110">
                <div className="text-5xl md:text-6xl lg:text-7xl font-black text-[#6FC0C0] mb-3 drop-shadow-2xl">
                  {animatedStats[index]}{stat.suffix}
                </div>
                <div className="text-sm md:text-base text-gray-200 uppercase tracking-widest font-semibold">
                  {stat.text}
                </div>
              </div>
              {/* Glow effect */}
              <div className="absolute inset-0 bg-[#3D8383]/10 rounded-xl backdrop-blur-sm border border-[#6FC0C0]/20 group-hover:border-[#6FC0C0]/50 transition-all"></div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Gradient */}
      <div className="absolute bottom-0 left-0 w-full h-48 bg-gradient-to-t from-white via-white/50 to-transparent z-10"></div>
      
      {/* Animated scroll indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-20 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/70 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};
