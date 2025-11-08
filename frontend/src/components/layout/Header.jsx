import React, { useEffect, useState } from "react";
import { Button } from "../../components/ui/button";
import { Menu, Phone, Mail } from "lucide-react";

export const Header = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const nav = [
    { href: "#equipment", label: "Оборудование" },
    { href: "#service", label: "Сервис" },
    { href: "#delivery", label: "Доставка" },
    { href: "#about", label: "О компании" },
    { href: "#contacts", label: "Контакты" },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 border-b ${scrolled ? "border-black/10" : "border-transparent"}`}
      style={{ background: scrolled ? "rgba(255,255,255,0.6)" : "rgba(255,255,255,0.4)", backdropFilter: "blur(10px)" }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <a href="#top" className="font-semibold tracking-tight text-[#0F2233] text-lg">Официальный представитель</a>
        <nav className="hidden md:flex items-center gap-6">
          {nav.map((n) => (
            <a key={n.href} href={n.href} className="text-sm text-[#333] hover:text-[#0F2233] transition-colors">
              {n.label}
            </a>
          ))}
        </nav>
        <div className="hidden md:flex items-center gap-4">
          <a href="tel:+78005553535" className="text-[#0F2233] text-sm inline-flex items-center gap-2"><Phone size={16} /> +7 (800) 555‑35‑35</a>
          <a href="mailto:info@company.ru" className="text-[#0F2233] text-sm inline-flex items-center gap-2"><Mail size={16} /> info@company.ru</a>
          <a href="#equipment"><Button className="bg-[#0F2233] hover:bg-[#12324E] text-white">Каталог</Button></a>
        </div>
        <div className="md:hidden flex items-center gap-3">
          <a href="tel:+78005553535" className="text-[#0F2233]" aria-label="Позвонить"><Phone size={18} /></a>
          <button onClick={() => setOpen((v) => !v)} aria-label="Меню"><Menu /></button>
        </div>
      </div>
      {open && (
        <div className="md:hidden border-t border-black/10" style={{ background: "rgba(255,255,255,0.9)", backdropFilter: "blur(10px)" }}>
          <div className="max-w-7xl mx-auto px-4 py-3 flex flex-col gap-3">
            {nav.map((n) => (
              <a key={n.href} href={n.href} onClick={() => setOpen(false)} className="text-sm text-[#333]">{n.label}</a>
            ))}
            <a href="tel:+78005553535" className="text-[#0F2233] inline-flex items-center gap-2"><Phone size={16} /> +7 (800) 555‑35‑35</a>
            <a href="mailto:info@company.ru" className="text-[#0F2233] inline-flex items-center gap-2"><Mail size={16} /> info@company.ru</a>
            <a href="#equipment" onClick={() => setOpen(false)}><Button className="w-full bg-[#0F2233] hover:bg-[#12324E] text-white">Каталог</Button></a>
          </div>
        </div>
      )}
    </header>
  );
};
