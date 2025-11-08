import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FileText, Settings, ClipboardList, Truck, Wrench, CheckCircle2 } from "lucide-react";

if (typeof window !== "undefined" && gsap && !gsap.core.globals().ScrollTrigger) {
  gsap.registerPlugin(ScrollTrigger);
}

const STEPS = [
  { icon: FileText, title: "Бриф", desc: "Сбор исходных данных: продукт, тара, производительность, стандарты" },
  { icon: Settings, title: "Теханализ", desc: "Инжиниринг, подбор конфигурации, 3D‑схема линии" },
  { icon: ClipboardList, title: "Коммерческое предложение", desc: "Стоимость, сроки, условия — TCO/ROI расчёты" },
  { icon: Truck, title: "Поставка и логистика", desc: "Доставка, страхование, таможенное оформление" },
  { icon: Wrench, title: "Шеф‑монтаж и ПНР", desc: "Запуск, обучение персонала, документация" },
  { icon: CheckCircle2, title: "Сервис / SLA", desc: "ТО, аварийные выезды, склад запчастей в РФ" },
];

export const ProcessFlow = () => {
  const ref = useRef(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".flow-step",
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: "power2.out", stagger: 0.12, scrollTrigger: { trigger: ref.current, start: "top 80%" } }
      );
      gsap.fromTo(
        "#flowLine",
        { scaleX: 0 },
        { scaleX: 1, transformOrigin: "left center", duration: 1, ease: "power2.out", scrollTrigger: { trigger: ref.current, start: "top 85%" } }
      );
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section className="py-20 bg-white" id="process">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h3 className="text-3xl md:text-4xl font-extrabold text-[#0F2233] mb-8">Как мы работаем</h3>
        <div ref={ref} className="relative">
          <div id="flowLine" className="hidden md:block absolute top-10 left-0 right-0 h-1 bg-[#0F2233]/10 rounded" />
          <div className="grid md:grid-cols-6 gap-6">
            {STEPS.map((s, i) => {
              const I = s.icon;
              return (
                <div key={i} className="flow-step bg-[#F3F5F7] rounded-2xl p-4 border border-black/10">
                  <div className="w-10 h-10 rounded-lg bg-[#0F2233]/10 text-[#0F2233] grid place-items-center mb-2"><I size={18} /></div>
                  <div className="text-[#0F2233] font-semibold mb-1">{s.title}</div>
                  <div className="text-sm text-[#6C757D] leading-6">{s.desc}</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
