import React from "react";
import { Truck, Wrench, BookOpen, Package } from "lucide-react";

export const ServicesGrid = () => {
  const items = [
    { icon: Truck, title: "Поставка оборудования", desc: "Прямые поставки от итальянских производителей" },
    { icon: Wrench, title: "Сервисное обслуживание", desc: "Гарантийный и постгарантийный ремонт" },
    { icon: BookOpen, title: "Обучение персонала", desc: "Подготовка операторов и техперсонала" },
    { icon: Package, title: "Запчасти и расходники", desc: "Оригинальные комплектующие в наличии" },
  ];
  return (
    <section className="py-12 bg-white" id="services">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl md:text-3xl font-extrabold text-[#0F2233] mb-6">Наши услуги</h2>
        <div className="grid md:grid-cols-4 gap-6">
          {items.map((i, idx) => {
            const I = i.icon;
            return (
              <div key={idx} className="rounded-2xl border border-black/10 p-5 bg-white/70 backdrop-blur-xl">
                <div className="w-10 h-10 rounded-lg bg-[#0F2233]/10 text-[#0F2233] grid place-items-center mb-2"><I size={18} /></div>
                <div className="text-[#0F2233] font-semibold">{i.title}</div>
                <div className="text-sm text-[#333] mt-1">{i.desc}</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
