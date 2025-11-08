import React, { useEffect, useRef } from "react";
import { ArrowDown, BadgeCheck, ShieldCheck, Rocket } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined" && gsap && !gsap.core.globals().ScrollTrigger) {
  gsap.registerPlugin(ScrollTrigger);
}

export const Hero = () => {
  const videoRef = useRef(null);
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to("#heroOverlay", { scrollTrigger: { trigger: sectionRef.current, start: "top top", end: "+=60%", scrub: true }, opacity: 0.85 });
      gsap.fromTo("#heroTitle", { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: "power2.out", delay: 0.1 });
      gsap.fromTo("#heroSub", { y: 10, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: "power2.out", delay: 0.2 });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <video ref={videoRef} className="w-full h-full object-cover" autoPlay muted loop playsInline poster="https://www.neldenindustry.it/wp-content/uploads/2024/10/nelden-azienda-stabilimento-produzione-impianti-imbottigliamento.jpg">
          <source src="https://storage.googleapis.com/hero-videos/industrial-plant.webm" type="video/webm" />
          <source src="https://storage.googleapis.com/hero-videos/industrial-plant.mp4" type="video/mp4" />
        </video>
        <div id="heroOverlay" className="absolute inset-0 bg-gradient-to-b from-white/70 via-white/70 to-[#F3F5F7]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="max-w-3xl">
          <h1 id="heroTitle" className="font-display font-extrabold leading-tight text-[#0F2233]" style={{ fontSize: "clamp(36px, 6vw, 60px)" }}>
            Линии розлива и машины
          </h1>
          <p id="heroSub" className="mt-3 text-lg md:text-xl text-[#0F2233]/80">
            Производство, монтаж и постпродажный сервис. Сделано в Италии.
          </p>
          <div className="mt-6 flex flex-wrap gap-3 items-center">
            <a href="#equipment" className="inline-flex items-center h-11 px-5 rounded-lg bg-[#0F2233] text-white hover:bg-[#12324E] transition-colors">Каталог оборудования</a>
            <a href="#about" className="inline-flex items-center h-11 px-5 rounded-lg border border-[#0F2233]/20 text-[#0F2233] bg-white/70 backdrop-blur-xl hover:bg-white/90 transition-colors">О компании</a>
          </div>
          {/* Social proof in hero */}
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="rounded-lg border border-black/10 bg-white/70 backdrop-blur-xl text-[#0F2233] text-sm px-3 py-2 inline-flex items-center gap-2"><BadgeCheck size={16} /> Официальный представитель</div>
            <div className="rounded-lg border border-black/10 bg-white/70 backdrop-blur-xl text-[#0F2233] text-sm px-3 py-2 inline-flex items-center gap-2"><ShieldCheck size={16} /> Гарантия 24 месяца</div>
            <div className="rounded-lg border border-black/10 bg-white/70 backdrop-blur-xl text-[#0F2233] text-sm px-3 py-2 inline-flex items-center gap-2"><Rocket size={16} /> Доставка 7–14 дней</div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 text-[#0F2233]/70"><ArrowDown size={16} /><span className="text-xs">Прокрутите вниз</span></div>
    </section>
  );
};
