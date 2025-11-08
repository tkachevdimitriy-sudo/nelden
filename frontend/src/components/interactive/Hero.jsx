import React, { useEffect, useRef, useState } from "react";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { toast } from "sonner";
import { saveMockLead } from "../../mock/mock";
import { ArrowDown, PlayCircle } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Register GSAP plugins once
if (typeof window !== "undefined" && gsap && !gsap.core.globals().ScrollTrigger) {
  gsap.registerPlugin(ScrollTrigger);
}

export const Hero = () => {
  const videoRef = useRef(null);
  const sectionRef = useRef(null);
  const [form, setForm] = useState({ name: "", email: "", phone: "" });
  const [hovering, setHovering] = useState(false);

  useEffect(() => {
    // Parallax on background container
    const ctx = gsap.context(() => {
      gsap.to("#heroOverlay", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "+=60%",
          scrub: true,
        },
        opacity: 0.85,
      });
      gsap.fromTo(
        "#heroTitle",
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power2.out",
          delay: 0.1,
        }
      );
      gsap.fromTo(
        "#heroTiles > div",
        { y: 10, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: "power2.out", stagger: 0.08, delay: 0.2 }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const onSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.phone) return toast.error("Укажите имя и телефон");
    saveMockLead("consult", form);
    toast.success("Заявка отправлена — мы свяжемся с вами");
    setForm({ name: "", email: "", phone: "" });
  };

  const onMouseMoveCTA = (e) => {
    const btn = e.currentTarget;
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    btn.style.transform = `translate(${x * 0.06}px, ${y * 0.06}px)`;
  };
  const resetCTA = (e) => {
    const btn = e.currentTarget;
    btn.style.transform = "translate(0,0)";
  };

  return (
    <section ref={sectionRef} className="relative overflow-hidden">
      {/* Background video with gradient overlay */}
      <div className="absolute inset-0 -z-10">
        <video ref={videoRef} className="w-full h-full object-cover" autoPlay muted loop playsInline>
          <source src="https://storage.googleapis.com/hero-videos/industrial-plant.webm" type="video/webm" />
          <source src="https://storage.googleapis.com/hero-videos/industrial-plant.mp4" type="video/mp4" />
        </video>
        <div id="heroOverlay" className="absolute inset-0 bg-gradient-to-b from-white/70 via-white/70 to-[#F3F5F7]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid lg:grid-cols-2 gap-10 items-center">
        <div>
          <div className="text-[#0F2233] text-sm font-semibold tracking-wider uppercase mb-3">Итальянские линии розлива и упаковки</div>
          <h1 id="heroTitle" className="font-display font-extrabold leading-tight text-[#0F2233]" style={{ fontSize: "clamp(32px, 5vw, 56px)" }}>
            Проектирование, производство и постгарантийный сервис
          </h1>
          <p className="mt-4 text-lg text-[#333] max-w-xl">
            Полные линии и моноблоки розлива жидких продуктов. Под ключ: проектирование, поставка, монтаж и сервис в РФ.
          </p>
          <div className="mt-6 flex flex-wrap gap-3 items-center">
            <button
              onMouseMove={onMouseMoveCTA}
              onMouseLeave={resetCTA}
              onMouseEnter={() => setHovering(true)}
              onBlur={() => setHovering(false)}
              className="relative inline-flex items-center justify-center h-11 px-5 rounded-lg bg-[#0F2233] text-white shadow-sm transition-[background,transform] duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] hover:bg-[#12324E] focus-visible:outline-none"
            >
              Получить консультацию
              <span className="ml-2 transition-opacity" style={{ opacity: hovering ? 1 : 0 }}>
                <PlayCircle size={18} />
              </span>
            </button>
            <a href="#equipment" className="inline-flex items-center h-11 px-5 rounded-lg border border-[#0F2233]/20 text-[#0F2233] bg-white/70 backdrop-blur-xl hover:bg-white/90 transition-colors">
              Смотреть оборудование
            </a>
          </div>
          <div id="heroTiles" className="mt-8 grid grid-cols-2 gap-4">
            {["Негазированные", "Газированные", "Сиропы", "Молочные"].map((t, i) => (
              <div key={i} className="rounded-2xl p-4 border border-black/10 bg-white/70 backdrop-blur-xl shadow-sm">
                <div className="text-[#0F2233] font-semibold mb-1">{t}</div>
                <div className="text-sm text-[#6C757D]">Линии для {t.toLowerCase()} напитков</div>
              </div>
            ))}
          </div>
        </div>
        {/* Lead form with floating labels */}
        <form onSubmit={onSubmit} className="bg-white/70 backdrop-blur-xl rounded-2xl border border-black/10 p-5 grid grid-cols-1 gap-4 shadow-sm">
          <div className="relative group">
            <Input placeholder=" " value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="peer" />
            <Label className="absolute left-3 top-2 text-[#6C757D] transition-all peer-placeholder-shown:top-2 peer-placeholder-shown:text-sm peer-focus:-top-3 peer-focus:text-xs bg-white/70 px-1 rounded">Имя</Label>
          </div>
          <div className="relative group">
            <Input placeholder=" " value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="peer" />
            <Label className="absolute left-3 top-2 text-[#6C757D] transition-all peer-placeholder-shown:top-2 peer-placeholder-shown:text-sm peer-focus:-top-3 peer-focus:text-xs bg-white/70 px-1 rounded">Телефон</Label>
          </div>
          <div className="relative group">
            <Input type="email" placeholder=" " value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="peer" />
            <Label className="absolute left-3 top-2 text-[#6C757D] transition-all peer-placeholder-shown:top-2 peer-placeholder-shown:text-sm peer-focus:-top-3 peer-focus:text-xs bg-white/70 px-1 rounded">E‑mail</Label>
          </div>
          <Button type="submit" className="bg-[#0F2233] hover:bg-[#12324E]">Отправить</Button>
          <div className="text-xs text-[#6C757D]">Отправляя форму, вы соглашаетесь с политикой обработки персональных данных</div>
        </form>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 text-[#0F2233]/70">
        <ArrowDown size={16} />
        <span className="text-xs">Прокрутите вниз</span>
      </div>
    </section>
  );
};
