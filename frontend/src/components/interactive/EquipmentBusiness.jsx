import React from "react";
import { Card } from "../../components/ui/card";

export const EquipmentBusiness = () => {
  const items = [
    {
      title: "Моноблоки розлива",
      desc: "Комплексные решения для напиточной индустрии: розлив, укупорка, этикетирование",
      img: "https://www.neldenindustry.it/wp-content/uploads/2024/10/nelden-azienda-stabilimento-produzione-impianti-imbottigliamento.jpg",
      badge: "TOP"
    },
    {
      title: "Роботизированная паллетизация",
      desc: "Автоматизация конца линии: укладка, обвязка, паллеты и логистика",
      img: "https://www.neldenindustry.it/wp-content/uploads/2024/10/riempitrice-bottiglie-vetro-e1730131814395.jpg",
      badge: "NEW"
    }
  ];
  return (
    <section className="py-16 bg-white" id="industrial-equipment">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-6">
          <h2 className="text-2xl md:text-3xl font-extrabold text-[#1a365d]">Решения для промышленного оборудования</h2>
          <p className="text-[#333]">Итальянские технологии для российских предприятий</p>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          {items.map((it, idx) => (
            <Card key={idx} className="equip-card overflow-hidden border-black/10">
              <div className="relative aspect-[16/9]">
                <img src={it.img} alt={it.title} className="w-full h-full object-cover" />
                <div className="absolute top-3 left-3 px-2 py-1 text-xs rounded bg-white/90 border border-black/10">{it.badge}</div>
              </div>
              <div className="p-4">
                <div className="text-[#1a365d] font-semibold">{it.title}</div>
                <div className="text-sm text-[#333] mt-1">{it.desc}</div>
                <div className="mt-3 text-sm text-[#1a365d] underline cursor-pointer">Технические характеристики →</div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
