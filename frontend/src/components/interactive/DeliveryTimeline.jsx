import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, Shield, Truck, Package } from "lucide-react";

if (typeof window !== "undefined" && gsap && !gsap.core.globals().ScrollTrigger) {
  gsap.registerPlugin(ScrollTrigger);
}

export const DeliveryTimeline = () => {
  const ref = useRef(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".timeline-item",
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.15,
          ease: "power2.out",
          scrollTrigger: { trigger: ref.current, start: "top 80%" },
        }
      );
    }, ref);
    return () => ctx.revert();
  }, []);

  const steps = [
    { icon: <ArrowRight size={16} />, t: "Проработка маршрута и Incoterms" },
    { icon: <Shield size={16} />, t: "Страхование и упаковка" },
    { icon: <Package size={16} />, t: "Таможенное оформление" },
    { icon: <Truck size={16} />, t: "Поставка до двери и шеф‑монтаж" },
  ];

  return (
    <ul ref={ref} className="space-y-3">
      {steps.map((s, i) => (
        <li key={i} className="timeline-item flex items-center gap-3 text-[#333]">
          <span className="text-[#0F2233]">{s.icon}</span>
          {s.t}
        </li>
      ))}
    </ul>
  );
};
