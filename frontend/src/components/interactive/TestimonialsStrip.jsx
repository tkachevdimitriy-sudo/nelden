import React from "react";

// Simple full-width marquee stripe (as earlier), taller by ~1cm (~38px)
const logos = [
  "https://www.neldenindustry.it/wp-content/uploads/2024/10/coca-cola.jpg",
  "https://www.neldenindustry.it/wp-content/uploads/2024/10/lurisia.jpg",
  "https://www.neldenindustry.it/wp-content/uploads/2024/10/antinori.jpg",
  "https://www.neldenindustry.it/wp-content/uploads/2024/10/san-benedetto.jpg",
  "https://www.neldenindustry.it/wp-content/uploads/2024/10/ogeu.jpg",
  "https://www.neldenindustry.it/wp-content/uploads/2024/10/galvanina.jpg",
];

export const TestimonialsStrip = () => {
  return (
    <section className="py-0" aria-label="Нам доверяют">
      <div className="w-full overflow-hidden border-y border-black/10 bg-white">
        <div className="flex items-center gap-16 h-[78px] animate-[scrolllogos_28s_linear_infinite] hover:[animation-play-state:paused]">
          {[...logos, ...logos].map((src, i) => (
            <picture key={i}>
              <source srcSet={src} type="image/webp" />
              <img src={src} alt="Логотип клиента" loading="lazy" decoding="async" className="h-[60px] w-auto object-contain opacity-90" />
            </picture>
          ))}
        </div>
      </div>
      <style>{`@keyframes scrolllogos{0%{transform:translateX(0)}100%{transform:translateX(-50%)}}`}</style>
    </section>
  );
};
