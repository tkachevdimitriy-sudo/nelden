import React from "react";

export const Industries = () => {
  const items = [
    { title: "Вода и напитки", img: "https://images.unsplash.com/photo-1516214104703-30fb915cdf9b?auto=format&fit=crop&w=1200&q=80" },
    { title: "Молочная продукция", img: "https://images.unsplash.com/photo-1580910051074-3eb694886505?auto=format&fit=crop&w=1200&q=80" },
    { title: "Пивоварение", img: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=1200&q=80" },
    { title: "Сиропы и соусы", img: "https://images.unsplash.com/photo-1558944351-cf21f2a3a2ad?auto=format&fit=crop&w=1200&q=80" },
  ];
  return (
    <section className="py-16 bg-white" id="industries">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl md:text-3xl font-extrabold text-[#0F2233] mb-6 text-center">Отрасли, с которыми мы работаем</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((i, idx) => (
            <div key={idx} className="rounded-2xl overflow-hidden border border-black/10 equip-card">
              <div className="aspect-[4/3] overflow-hidden">
                <img src={i.img} alt={i.title} className="w-full h-full object-cover" loading="lazy" />
              </div>
              <div className="p-4 text-[#0F2233] font-semibold text-center">{i.title}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
