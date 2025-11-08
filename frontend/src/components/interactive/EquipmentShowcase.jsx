import React from "react";

export const EquipmentShowcase = () => {
  const cards = [
    {
      title: "Станки ЧПУ",
      desc: "Высокоточное оборудование для металлообработки",
      img: "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?ixlib=rb-4.0.3&auto=format&fit=crop&w=1300&q=80",
    },
    {
      title: "Роботизированные системы",
      desc: "Роботы для сварки, сборки и перемещения",
      img: "https://images.unsplash.com/photo-1504805572947-34fad45aed93?ixlib=rb-4.0.3&auto=format&fit=crop&w=1300&q=80",
    },
    {
      title: "Линии розлива",
      desc: "Комплексные решения для напиточной индустрии",
      img: "https://images.unsplash.com/photo-1584714268709-c3dd9c9c3b43?ixlib=rb-4.0.3&auto=format&fit=crop&w=1300&q=80",
    },
  ];
  return (
    <section className="py-12 bg-white" id="equipment-visual">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl md:text-3xl font-extrabold text-[#0F2233] mb-6">Оборудование</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {cards.map((c, idx) => (
            <div key={idx} className="rounded-2xl border border-black/10 overflow-hidden group">
              <div className="aspect-[16/10] overflow-hidden">
                <img src={c.img} alt={c.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
              </div>
              <div className="p-4">
                <div className="text-[#0F2233] font-semibold">{c.title}</div>
                <div className="text-sm text-[#333] mt-1">{c.desc}</div>
                <a href="#equipment" className="text-sm text-[#0F2233] underline mt-2 inline-block">Подробнее →</a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
