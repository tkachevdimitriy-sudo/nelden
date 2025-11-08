import React from "react";
import { Factory, Wrench, Truck, Headphones } from "lucide-react";

export const TrustBadges = () => {
  const items = [
    { icon: Factory, text: "15+ лет на рынке" },
    { icon: Wrench, text: "Сервисные инженеры" },
    { icon: Truck, text: "Доставка по РФ" },
    { icon: Headphones, text: "Поддержка 24/7" },
  ];
  return (
    <section className="py-8 bg-white border-y border-black/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {items.map((i, idx) => {
            const I = i.icon;
            return (
              <div key={idx} className="rounded-xl border border-black/10 bg-white/80 backdrop-blur-xl text-[#0F2233] text-sm px-4 py-3 inline-flex items-center gap-2">
                <span className="text-[#0F2233]"><I size={16} /></span>
                {i.text}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
