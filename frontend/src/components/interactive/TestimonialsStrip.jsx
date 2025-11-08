import React from "react";

const imageLogos = [
  "https://www.neldenindustry.it/wp-content/uploads/2024/10/coca-cola.jpg",
  "https://www.neldenindustry.it/wp-content/uploads/2024/10/lurisia.jpg",
  "https://www.neldenindustry.it/wp-content/uploads/2024/10/antinori.jpg",
  "https://www.neldenindustry.it/wp-content/uploads/2024/10/san-benedetto.jpg",
  "https://www.neldenindustry.it/wp-content/uploads/2024/10/ogeu.jpg",
  "https://www.neldenindustry.it/wp-content/uploads/2024/10/galvanina.jpg",
];

const textBrands = ["Хмель и солод", "Шишкин лес", "Очаково", "и многие другие"];

export const TestimonialsStrip = () => {
  return (
    <section className="py-14 bg-white" aria-label="Нам доверяют">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h3 className="text-xl md:text-2xl font-bold text-[#0F2233] mb-6">Нам доверяют</h3>
        <div className="relative overflow-hidden rounded-2xl border border-black/10 bg-white/70 backdrop-blur-xl p-4">
          <div className="flex items-center gap-10 animate-[scrolllogos_28s_linear_infinite] hover:[animation-play-state:paused]">
            {[...imageLogos, ...imageLogos].map((src, i) => (
              <picture key={`img-${i}`}>
                <source srcSet={src} type="image/webp" />
                <img src={src} alt="Логотип клиента" loading="lazy" decoding="async" className="h-14 w-auto object-contain opacity-90" />
              </picture>
            ))}
            {textBrands.map((name, i) => (
              <div key={`txt-${i}`} className="h-14 grid place-items-center">
                <div className="px-4 py-2 rounded-full border border-black/10 bg-[#F3F5F7] text-[#0F2233] text-sm font-medium opacity-90 whitespace-nowrap">
                  {name}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <style>{`@keyframes scrolllogos{0%{transform:translateX(0)}100%{transform:translateX(-50%)}}`}</style>
    </section>
  );
};
