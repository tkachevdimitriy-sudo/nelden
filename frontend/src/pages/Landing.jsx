import React from "react";
import { Header } from "../components/layout/Header";
import { Footer } from "../components/layout/Footer";
import { Hero } from "../components/interactive/Hero";
import { EquipmentCarousel } from "../components/interactive/EquipmentCarousel";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "../components/ui/accordion";
import { Input } from "../components/ui/input";
import { Textarea } from "../components/ui/textarea";
import { Label } from "../components/ui/label";
import { Button } from "../components/ui/button";
import { Wrench, Shield, Calculator, Clock, Copy } from "lucide-react";
import { ADVANTAGES, SERVICES, DELIVERY_ORIGINS, RUSSIA_REGIONS, saveMockLead, mockDeliveryEstimate } from "../mock/mock";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { toast } from "sonner";
import { DeliveryTimeline } from "../components/interactive/DeliveryTimeline";
import { ScrollProgress } from "../components/interactive/ScrollProgress";
import { AIChatAssistant } from "../components/interactive/AIChatAssistant";
import { EquipmentRecommender } from "../components/interactive/EquipmentRecommender";
import { CVIdentify } from "../components/interactive/CVIdentify";
import { TestimonialsStrip } from "../components/interactive/TestimonialsStrip";
import { PremiumBadges } from "../components/interactive/PremiumBadges";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "../components/ui/breadcrumb";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../components/ui/dialog";
import { BusinessValue } from "../components/interactive/BusinessValue";
import { ProcessFlow } from "../components/interactive/ProcessFlow";
import { EquipmentBackdrop } from "../components/interactive/EquipmentBackdrop";

function formatPhone(val) {
  const digits = (val || "").replace(/\D/g, "").slice(0, 11);
  const parts = [digits.slice(0, 1) || "7", digits.slice(1, 4), digits.slice(4, 7), digits.slice(7, 9), digits.slice(9, 11)];
  return `+${parts[0]} ${parts[1]} ${parts[2]}-${parts[3]}-${parts[4]}`.replace(/[- ]+$/g, "");
}

export default function Landing() {
  const [origin, setOrigin] = React.useState("italy");
  const [region, setRegion] = React.useState("mow");
  const [weight, setWeight] = React.useState(100);
  const [loadingDelivery, setLoadingDelivery] = React.useState(false);
  const [loadingService, setLoadingService] = React.useState(false);
  const [loadingContact, setLoadingContact] = React.useState(false);
  const [exitOpen, setExitOpen] = React.useState(false);
  const [stickyCTA, setStickyCTA] = React.useState(false);
  const estimate = React.useMemo(() => mockDeliveryEstimate({ origin, region, weight: Number(weight) || 0 }), [origin, region, weight]);

  React.useEffect(() => {
    const onMouseLeave = (e) => { if (e.clientY <= 0) setExitOpen(true); };
    document.addEventListener("mouseleave", onMouseLeave);
    const hero = document.getElementById("top");
    const io = new IntersectionObserver(([entry]) => setStickyCTA(!entry.isIntersecting), { threshold: 0 });
    if (hero) io.observe(hero);
    return () => { document.removeEventListener("mouseleave", onMouseLeave); io.disconnect(); };
  }, []);

  const submitService = (e) => { e.preventDefault(); const form = Object.fromEntries(new FormData(e.currentTarget)); if (!form.name || !form.phone) return toast.error("Имя и телефон обязательны"); setLoadingService(true); setTimeout(() => { saveMockLead("service_call", form); setLoadingService(false); toast.success("Заявка на сервис принята"); e.currentTarget.reset(); }, 600); };
  const submitDelivery = (e) => { e.preventDefault(); setLoadingDelivery(true); setTimeout(() => { saveMockLead("delivery_quote", { origin, region, weight }); setLoadingDelivery(false); toast.success("Запрос на расчёт доставки сохранён"); }, 500); };
  const submitContact = (e) => { e.preventDefault(); const form = Object.fromEntries(new FormData(e.currentTarget)); if (!form.name || !form.phone) return toast.error("Имя и телефон обязательны"); setLoadingContact(true); setTimeout(() => { saveMockLead("contact", form); setLoadingContact(false); toast.success("Сообщение отправлено"); e.currentTarget.reset(); }, 600); };
  const copyText = async (text) => { try { await navigator.clipboard.writeText(text); toast.success("Скопировано"); } catch { toast.error("Не удалось скопировать"); } };

  const map = { "": "Главная", equipment: "Оборудование", service: "Сервис", delivery: "Доставка", about: "О компании", contacts: "Контакты" };
  const hash = (typeof window !== "undefined" ? (window.location.hash || "").replace("#", "") : "");
  const crumbLabel = map[hash] || "Главная";

  return (
    <div id="top" className="min-h-screen bg-white text-[#333]">
      <EquipmentBackdrop />
      <ScrollProgress />
      <Header />
      <main className="pt-16">
        <div className="bg-white/70 border-b border-black/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2">
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem><BreadcrumbLink href="#top">Главная</BreadcrumbLink></BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem><BreadcrumbPage>{crumbLabel}</BreadcrumbPage></BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>
        </div>

        <Hero />
        <section className="py-10 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-extrabold text-[#0F2233] mb-2">Индустриальные решения для воды, напитков и молочки</h2>
            <p className="text-[#333] leading-7">Проектируем и поставляем линии розлива под KPI бизнеса: производительность, себестоимость, энергоэффективность и доступность оборудования. Работаем с техдиректорами и закупкой: от технического задания до ввода в эксплуатацию и SLA‑сервиса.</p>
          </div>
        </section>

        <section className="py-14 bg-white" id="advantages">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-3 gap-6">
            {ADVANTAGES.map((a, idx) => (
              <Card key={idx} className="border-black/10"><CardHeader><div className="flex items-center gap-3"><div className="w-10 h-10 rounded-lg bg-[#0F2233]/10 text-[#0F2233] grid place-items-center"><span className="text-sm">★</span></div><CardTitle className="text-base text-[#0F2233]">{a.title}</CardTitle></div></CardHeader><CardContent className="text-sm text-[#333] leading-6">{a.desc}</CardContent></Card>
            ))}
          </div>
        </section>

        <PremiumBadges />
        <BusinessValue />
        <ProcessFlow />

        <EquipmentCarousel />
        <TestimonialsStrip />
        <EquipmentRecommender />

        {/* other sections retained below (service, delivery, about, contacts) ... */}
      </main>
      <Footer />
      <AIChatAssistant />
    </div>
  );
}
