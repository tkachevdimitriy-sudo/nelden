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
import { BusinessValue } from "../components/interactive/BusinessValue";
import { ProcessFlow } from "../components/interactive/ProcessFlow";
import { EquipmentBackdrop } from "../components/interactive/EquipmentBackdrop";
import { TrustBadges } from "../components/interactive/TrustBadges";

function formatPhone(val) {
  const digits = (val || "").replace(/\D/g, "").slice(0, 11);
  const parts = [digits.slice(0, 1) || "7", digits.slice(1, 4), digits.slice(4, 7), digits.slice(7, 9), digits.slice(9, 11)];
  return `+${parts[0]} ${parts[1]} ${parts[2]}-${parts[3]}-${parts[4]}`.replace(/[- ]+$/g, "");
}

export default function Landing() {
  const [origin, setOrigin] = React.useState("italy");
  const [region, setRegion] = React.useState("mow");
  const [country, setCountry] = React.useState("italy");
  const [weight, setWeight] = React.useState(100);
  const [loadingDelivery, setLoadingDelivery] = React.useState(false);
  const [loadingService, setLoadingService] = React.useState(false);
  const [loadingContact, setLoadingContact] = React.useState(false);

  const mappedOrigin = React.useMemo(() => {
    if (country === 'germany') return 'eu';
    if (country === 'china') return 'asia';
    return 'italy';
  }, [country]);

  const estimate = React.useMemo(() => mockDeliveryEstimate({ origin: mappedOrigin, region, weight: Number(weight) || 0 }), [mappedOrigin, region, weight]);

  const submitService = (e) => { e.preventDefault(); const form = Object.fromEntries(new FormData(e.currentTarget)); if (!form.name || !form.phone) return toast.error("Имя и телефон обязательны"); setLoadingService(true); setTimeout(() => { saveMockLead("service_call", form); setLoadingService(false); toast.success("Заявка на сервис принята"); e.currentTarget.reset(); }, 600); };
  const submitDelivery = (e) => { e.preventDefault(); setLoadingDelivery(true); setTimeout(() => { saveMockLead("delivery_quote", { origin: mappedOrigin, region, weight }); setLoadingDelivery(false); toast.success("Запрос на расчёт доставки сохранён"); }, 500); };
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
        <TrustBadges />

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

        <section className="relative py-16" id="service">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-white to-[#F3F5F7]" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-8 items-start">
            <div className="bg-white/60 backdrop-blur-xl border border-black/10 rounded-2xl p-6">
              <h3 className="text-2xl font-bold text-[#0F2233] mb-4">Сервисное обслуживание</h3>
              <p className="text-[#333] mb-6 leading-7">Сертифицированные специалисты в РФ. Гарантия и постгарантийная поддержка, оригинальные запчасти на складе.</p>
              <Accordion type="single" collapsible className="w-full">
                {SERVICES.map((s, idx) => (
                  <AccordionItem key={idx} value={`item-${idx}`}>
                    <AccordionTrigger className="text-left text-[#0F2233]">{s.title}</AccordionTrigger>
                    <AccordionContent className="text-sm text-[#333] leading-6">
                      {s.content}
                      <div className="mt-3"><a href="#contacts" className="text-[#0F2233] underline">Подробнее</a></div>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
            <form onSubmit={submitService} className="bg-white/70 backdrop-blur-xl border border-black/10 rounded-2xl p-6 shadow-sm">
              <div className="flex items-center gap-2 mb-4 text-[#0F2233]"><Wrench size={18} /><h4 className="font-semibold">Онлайн‑заявка на выезд инженера</h4></div>
              <div className="grid grid-cols-1 gap-4">
                <div><Label className="text-xs text-[#6C757D]">Имя</Label><Input name="name" placeholder="Ваше имя" required /></div>
                <div><Label className="text-xs text-[#6C757D]">Телефон</Label><Input name="phone" placeholder="+7 900 000-00-00" onChange={(e) => (e.currentTarget.value = formatPhone(e.currentTarget.value))} required /></div>
                <div><Label className="text-xs text-[#6C757D]">Комментарий</Label><Textarea name="notes" placeholder="Опишите проблему или оборудование" /></div>
                <div className="flex gap-3"><Button disabled={loadingService} type="submit" className="bg-[#0F2233] hover:bg-[#12324E]">{loadingService ? "Отправка..." : "Отправить заявку"}</Button><div className="text-xs text-[#6C757D] flex items-center gap-2"><Shield size={14} /> Данные защищены</div></div>
              </div>
            </form>
          </div>
        </section>

        <section id="delivery" className="py-16 bg-[#F3F5F7]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-8">
              <div>
                <h3 className="text-2xl font-bold text-[#0F2233] mb-4">Доставка и таможенное оформление</h3>
                <p className="text-[#333] leading-7 mb-6">Организуем доставку оборудования из Италии, Германии, Китая и др. Таможенное оформление "под ключ", прозрачные сроки и стоимость.</p>
                <DeliveryTimeline />
              </div>
              <form onSubmit={submitDelivery} className="bg-white/70 backdrop-blur-xl border border-black/10 rounded-2xl p-6 shadow-sm">
                <div className="flex items-center gap-2 mb-4 text-[#0F2233]"><Calculator size={18} /><h4 className="font-semibold">Калькулятор доставки (оценка)</h4></div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label className="text-xs text-[#6C757D]">Страна отправки</Label>
                    <Select value={country} onValueChange={setCountry}>
                      <SelectTrigger className="w-full"><SelectValue placeholder="Выберите" /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="italy">Италия</SelectItem>
                        <SelectItem value="germany">Германия</SelectItem>
                        <SelectItem value="china">Китай</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label className="text-xs text-[#6C757D]">Регион РФ</Label>
                    <Select value={region} onValueChange={setRegion}>
                      <SelectTrigger className="w-full"><SelectValue placeholder="Выберите" /></SelectTrigger>
                      <SelectContent>
                        {RUSSIA_REGIONS.map((r) => (<SelectItem key={r.value} value={r.value}>{r.label}</SelectItem>))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label className="text-xs text-[#6C757D]">Масса партии, кг</Label>
                    <Input type="number" min={1} value={weight} onChange={(e) => setWeight(e.target.value)} />
                  </div>
                  <div className="rounded-lg border border-dashed border-black/10 p-3 text-sm text-[#6C757D]">Рассчёт примерный и не является офертой</div>
                </div>
                <div className="mt-4 grid grid-cols-2 gap-4">
                  <div className="bg-[#F3F5F7] rounded-lg p-3 border border-black/10"><div className="text-xs text-[#6C757D]">Сроки</div><div className="text-[#0F2233] font-semibold flex items-center gap-2"><Clock size={16} /> {estimate.days[0]}–{estimate.days[1]} дней</div></div>
                  <div className="bg-[#F3F5F7] rounded-lg p-3 border border-black/10"><div className="text-xs text-[#6C757D]">Стоимость, €</div><div className="text-[#0F2233] font-semibold">≈ {estimate.cost}</div></div>
                </div>
                <div className="mt-4"><Button disabled={loadingDelivery} type="submit" className="bg-[#0F2233] hover:bg-[#12324E]">{loadingDelivery ? "Расчёт..." : "Запросить точный расчёт"}</Button></div>
              </form>
            </div>
          </div>
        </section>

        <section id="contacts" className="py-16 bg-[#F3F5F7]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-8 items-stretch">
            <div>
              <h3 className="text-2xl font-bold text-[#0F2233] mb-4">Контакты</h3>
              <ul className="text-[#333] space-y-2 mb-6">
                <li className="flex items-center gap-2">Тел.: +7 (800) 555‑35‑35 <button onClick={() => copyText("+78005553535")} className="text-xs text-[#0F2233] inline-flex items-center gap-1"><Copy size={14} />Копировать</button></li>
                <li className="flex items-center gap-2">E‑mail: info@company.ru <button onClick={() => copyText("info@company.ru")} className="text-xs text-[#0F2233] inline-flex items-center gap-1"><Copy size={14} />Копировать</button></li>
                <li>Адрес: Москва, РФ</li>
              </ul>
              <div className="rounded-2xl border border-black/10 bg-white h-64 grid place-items-center text-[#6C757D]">Карта будет добавлена после выбора платформы (Яндекс/2ГИС)</div>
            </div>
            <div className="rounded-2xl overflow-hidden border border-black/10 bg-white/60 backdrop-blur-xl">
              <img src="https://www.neldenindustry.it/wp-content/uploads/2024/10/imbottigliatrice-riempitrice-lattine.jpg" alt="Производственная линия" className="w-full h-full object-cover" />
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <AIChatAssistant />
    </div>
  );
}
