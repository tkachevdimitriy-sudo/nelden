import React from "react";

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
    <section className="py-10 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-[#6C757D] text-sm mb-4">Нам доверяют</div>
        <div className="relative overflow-hidden">
          <div className="flex gap-10 animate-[scrolllogos_30s_linear_infinite] hover:[animation-play-state:paused]">
            {[...logos, ...logos].map((src, i) => (
              <img key={i} src={src} alt="client" className="h-10 w-auto object-contain opacity-80" loading="lazy" />
            ))}
          </div>
        </div>
      </div>
      <style>{`@keyframes scrolllogos{0%{transform:translateX(0)}100%{transform:translateX(-50%)}}`}</style>
    </section>
  );
};
