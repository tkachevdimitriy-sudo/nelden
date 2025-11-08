import React, { useEffect, useState } from "react";
import { Button } from "../../components/ui/button";
import { Menu, Phone, Mail, ChevronDown } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "../../components/ui/dropdown-menu";
import { EQUIPMENT_CATEGORIES } from "../../mock/mock";

export const Header = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const nav = [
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
    <header className={`fixed top-0 left-0 right-0 z-50`}>
      {/* Top contact bar */}
      <div
        className={`border-b ${scrolled ? "border-black/10" : "border-black/10"}`}
        style={{ background: scrolled ? "rgba(255,255,255,0.8)" : "rgba(255,255,255,0.8)", backdropFilter: "blur(10px)" }}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-10 flex items-center justify-between">
          <a href="#top" className="font-semibold tracking-tight text-[#0F2233] text-sm sm:text-base whitespace-nowrap leading-none">
            Официальный представитель
          </a>
          <div className="hidden md:flex items-center gap-8 header-contacts">
            <div className="flex items-center gap-2 contact-item">
              <span className="text-xs text-[#6C757D] contact-label">Москва:</span>
              <a href="tel:+74951234567" className="text-sm text-[#0F2233] contact-link inline-flex items-center gap-2 leading-none"><Phone size={16} /> +7 (495) 123‑45‑67</a>
            </div>
            <div className="flex items-center gap-2 contact-item">
              <span className="text-xs text-[#6C757D] contact-label">Бесплатный:</span>
              <a href="tel:+88001234567" className="text-sm text-[#0F2233] contact-link inline-flex items-center gap-2 leading-none"><Phone size={16} /> 8 (800) 123‑45‑67</a>
            </div>
            <div className="hidden lg:flex items-center gap-2 contact-item">
              <span className="text-xs text-[#6C757D] contact-label">Email:</span>
              <a href="mailto:info@italmach.ru" className="text-sm text-[#0F2233] contact-link inline-flex items-center gap-2 leading-none"><Mail size={16} /> info@italmach.ru</a>
            </div>
            <a href="#contacts" className="contact-cta">
              <Button className="bg-[#0F2233] hover:bg-[#12324E] text-white h-8 px-3 leading-none">Заказать звонок</Button>
            </a>
          </div>
          <div className="md:hidden flex items-center gap-3">
            <a href="tel:+74951234567" className="text-[#0F2233]" aria-label="Позвонить"><Phone size={18} /></a>
            <button onClick={() => setOpen((v) => !v)} aria-label="Меню"><Menu /></button>
          </div>
        </div>
      </div>

      {/* Main nav bar */}
      <div className="border-b border-black/10 bg-white/85 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between">
          <div className="hidden md:block" />
          <nav className="hidden md:flex items-center gap-6">
            <DropdownMenu>
              <DropdownMenuTrigger className="text-sm text-[#333] hover:text-[#0F2233] inline-flex items-center gap-1 h-8 leading-none">
                Оборудование <ChevronDown size={14} />
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                {EQUIPMENT_CATEGORIES.map((c) => (
                  <DropdownMenuItem key={c.key} asChild>
                    <a href="#equipment">{c.title}</a>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
            {nav.map((n) => (
              <a key={n.href} href={n.href} className="text-sm text-[#333] hover:text-[#0F2233] transition-colors leading-none">
                {n.label}
              </a>
            ))}
          </nav>
          <div className="md:hidden" />
        </div>
      </div>

      {open && (
        <div className="md:hidden border-t border-black/10" style={{ background: "rgba(255,255,255,0.95)", backdropFilter: "blur(10px)" }}>
          <div className="max-w-7xl mx-auto px-4 py-3 flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-[#333]">Оборудование</span>
              <a href="#equipment" className="text-sm text-[#0F2233] underline">Смотреть</a>
            </div>
            {nav.map((n) => (
              <a key={n.href} href={n.href} onClick={() => setOpen(false)} className="text-sm text-[#333] leading-none">{n.label}</a>
            ))}
            <div className="flex items-center gap-8 header-contacts">
              <div className="flex items-center gap-2 contact-item"><span className="text-xs text-[#6C757D] contact-label">Москва:</span><a href="tel:+74951234567" className="text-sm text-[#0F2233] contact-link inline-flex items-center gap-2 leading-none"><Phone size={16} /> +7 (495) 123‑45‑67</a></div>
              <div className="flex items-center gap-2 contact-item"><span className="text-xs text-[#6C757D] contact-label">Бесплатный:</span><a href="tel:+88001234567" className="text-sm text-[#0F2233] contact-link inline-flex items-center gap-2 leading-none"><Phone size={16} /> 8 (800) 123‑45‑67</a></div>
            </div>
            <a href="#contacts" onClick={() => setOpen(false)}><Button className="w-full bg-[#0F2233] hover:bg-[#12324E] text-white h-9 leading-none">Заказать звонок</Button></a>
          </div>
        </div>
      )}
    </header>
  );
};
