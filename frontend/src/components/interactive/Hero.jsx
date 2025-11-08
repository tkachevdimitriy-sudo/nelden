import React from "react";
import { ArrowRight } from "lucide-react";

export const Hero = () => {
  return (
    <section className="relative overflow-hidden">
      {/* Photo background */}
      <div className="absolute inset-0 -z-10">
        <img
          src="https://images.unsplash.com/photo-1581094794329-cd6d23d67c76?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80"
          alt="Промышленное оборудование"
          className="w-full h-full object-cover"
          loading="eager"
          fetchpriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-white/80 via-white/70 to-[#F3F5F7]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-24">
        <div className="max-w-3xl mx-auto text-center hero-content">
          <h1 className="font-display text-3xl md:text-5xl font-extrabold leading-tight text-[#0F2233]">
            Официальный представитель итальянского промышленного оборудования
          </h1>
          <p className="mt-3 text-base md:text-lg text-[#333]">
            Поставка, сервис и обслуживание оборудования от ведущих производителей Италии. Полный цикл: доставка, пусконаладка, запчасти и поддержка.
          </p>
          <div className="mt-6 flex flex-wrap gap-4 justify-center hero-actions">
            <a href="#equipment" className="inline-flex items-center h-11 px-5 rounded-lg bg-[#0F2233] text-white hover:bg-[#12324E] transition-colors">
              Каталог оборудования <ArrowRight size={16} className="ml-2" />
            </a>
            <a href="#contacts" className="inline-flex items-center h-11 px-5 rounded-lg border border-[#0F2233]/20 text-[#0F2233] bg-white/70 backdrop-blur-xl hover:bg-white/90 transition-colors">
              Техническая консультация
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
