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
    <header className={`fixed top-0 left-0 right-0 z-50 border-b ${scrolled ? "border-black/10" : "border-transparent"}`} style={{ background: scrolled ? "rgba(10,10,15,0.6)" : "rgba(10,10,15,0.4)", backdropFilter: "blur(10px)" }}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <a href="#top" className="font-semibold tracking-tight text-[#00f0ff] text-lg flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#00f0ff] animate-pulse"></span> ITALMACH
        </a>
        <nav className="hidden md:flex items-center gap-6">
          {nav.map((n) => (
            <a key={n.href} href={n.href} className="text-sm text-[#e0e0e0] hover:text-[#00f0ff] transition-colors relative">
              <span className="absolute inset-x-0 -bottom-1 h-px bg-[#00f0ff] opacity-0 group-hover:opacity-100" />
              {n.label}
            </a>
          ))}
        </nav>
        <div className="hidden md:flex items-center gap-4">
          <a href="tel:+78005553535" className="text-[#e0e0e0] text-sm inline-flex items-center gap-2"><Phone size={16} /> +7 (800) 555‑35‑35</a>
          <a href="mailto:info@company.ru" className="text-[#e0e0e0] text-sm inline-flex items-center gap-2"><Mail size={16} /> info@company.ru</a>
          <a href="#equipment"><Button className="bg-[#00f0ff] hover:bg-[#09e1ef] text-[#0a0a0f]">Каталог</Button></a>
        </div>
        <div className="md:hidden flex items-center gap-3">
          <a href="tel:+78005553535" className="text-[#e0e0e0]" aria-label="Позвонить"><Phone size={18} /></a>
          <button onClick={() => setOpen((v) => !v)} aria-label="Меню"><Menu color="#e0e0e0" /></button>
        </div>
      </div>
      {open && (
        <div className="md:hidden border-t border-black/10" style={{ background: "rgba(10,10,15,0.9)", backdropFilter: "blur(10px)" }}>
          <div className="max-w-7xl mx-auto px-4 py-3 flex flex-col gap-3">
            {nav.map((n) => (<a key={n.href} href={n.href} onClick={() => setOpen(false)} className="text-sm text-[#e0e0e0]">{n.label}</a>))}
            <a href="tel:+78005553535" className="text-[#e0e0e0] inline-flex items-center gap-2"><Phone size={16} /> +7 (800) 555‑35‑35</a>
            <a href="mailto:info@company.ru" className="text-[#e0e0e0] inline-flex items-center gap-2"><Mail size={16} /> info@company.ru</a>
            <a href="#equipment" onClick={() => setOpen(false)}><Button className="w-full bg-[#00f0ff] hover:bg-[#09e1ef] text-[#0a0a0f]">Каталог</Button></a>
          </div>
        </div>
      )}
    </header>
  );
};
