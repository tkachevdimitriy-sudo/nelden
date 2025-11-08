import React from "react";
import { ShieldCheck, Award, BadgeCheck, Star } from "lucide-react";

const items = [
  { icon: ShieldCheck, title: "CE / EAC", desc: "Соответствие европейским и евразийским стандартам" },
  { icon: Award, title: "ISO 9001", desc: "Контроль качества производства и процессов" },
  { icon: BadgeCheck, title: "Официальные поставки", desc: "Прямые контракты с заводом‑изготовителем" },
  { icon: Star, title: "Премиальные проекты", desc: "Флагманские линии для лидеров отрасли" },
];

export const PremiumBadges = () => {
  return (
    <section className="relative py-10">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-transparent to-[#F3F5F7]" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-black/10 bg-white/60 backdrop-blur-xl p-4 md:p-6 shadow-sm">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {items.map((it, i) => {
              const I = it.icon;
              return (
                <div key={i} className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-[#0F2233]/10 text-[#0F2233] grid place-items-center">
                    <I size={18} />
                  </div>
                  <div className="text-sm">
                    <div className="text-[#0F2233] font-semibold leading-tight">{it.title}</div>
                    <div className="text-[#6C757D] leading-snug">{it.desc}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
