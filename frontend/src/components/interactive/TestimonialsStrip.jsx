import React from "react";

// Static full-width trust bar (no animation)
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
      <div className="w-full border-y border-black/10 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-center md:justify-between gap-8 py-4">
            {logos.map((src, i) => (
              <picture key={i}>
                <source srcSet={src} type="image/webp" />
                <img src={src} alt="Логотип клиента" loading="lazy" decoding="async" className="h-[48px] md:h-[56px] w-auto object-contain opacity-90" />
              </picture>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
