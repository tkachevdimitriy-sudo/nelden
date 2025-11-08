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
    <section className="py-20 bg-white services-section" id="services">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="section-title text-2xl md:text-3xl font-extrabold text-[#1a365d] mb-12 text-center">Наши услуги</h2>
        <div className="services-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 items-stretch">
          {items.map((i, idx) => {
            const I = i.icon;
            return (
              <div key={idx} className="service-card h-full flex flex-col rounded-2xl border border-[#e2e8f0] p-8 shadow-sm bg-white">
                <div className="service-icon w-16 h-16 mx-auto mb-6 flex items-center justify-center rounded-xl bg-[#f7fafc]">
                  <I size={22} className="text-[#1a365d]" />
                </div>
                <div className="text-[#1a365d] font-semibold text-center">{i.title}</div>
                <div className="text-sm text-[#333] mt-2 text-center">{i.desc}</div>
                <div className="mt-auto pt-6 text-center">
                  <a href="#service" className="text-sm text-[#1a365d] underline">Подробнее</a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
