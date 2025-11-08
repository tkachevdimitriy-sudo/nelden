import React from "react";
import { Header } from "../components/layout/Header";
import { Footer } from "../components/layout/Footer";
import { Hero } from "../components/interactive/Hero";
import { EquipmentCarousel } from "../components/interactive/EquipmentCarousel";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Textarea } from "../components/ui/textarea";
import { Label } from "../components/ui/label";
import { Button } from "../components/ui/button";
import { Calculator, Clock, Copy, CheckCircle2 } from "lucide-react";
import { ADVANTAGES, RUSSIA_REGIONS, saveMockLead, mockDeliveryEstimate } from "../mock/mock";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { toast } from "sonner";
import { DeliveryTimeline } from "../components/interactive/DeliveryTimeline";
import { ScrollProgress } from "../components/interactive/ScrollProgress";
import { AIChatAssistant } from "../components/interactive/AIChatAssistant";
import { EquipmentShowcase } from "../components/interactive/EquipmentShowcase";
import { ServicesGrid } from "../components/interactive/ServicesGrid";
import { BusinessValue } from "../components/interactive/BusinessValue";
import { GlobalPresence } from "../components/interactive/GlobalPresence";
import { TestimonialsStrip } from "../components/interactive/TestimonialsStrip";

export default function Landing() {
  const [region, setRegion] = React.useState("mow");
  const [country, setCountry] = React.useState("italy");
  const [weight, setWeight] = React.useState(100);
  const [loadingDelivery, setLoadingDelivery] = React.useState(false);

  const mappedOrigin = React.useMemo(() => { if (country === 'germany') return 'eu'; if (country === 'china') return 'asia'; return 'italy'; }, [country]);
  const estimate = React.useMemo(() => mockDeliveryEstimate({ origin: mappedOrigin, region, weight: Number(weight) || 0 }), [mappedOrigin, region, weight]);

  const submitDelivery = (e) => { e.preventDefault(); setLoadingDelivery(true); setTimeout(() => { saveMockLead("delivery_quote", { origin: mappedOrigin, region, weight }); setLoadingDelivery(false); toast.success("Запрос на расчёт доставки сохранён"); }, 500); };
  const copyText = async (text) => { try { await navigator.clipboard.writeText(text); toast.success("Скопировано"); } catch { toast.error("Не удалось скопировать"); } };

  return (
    <div id="top" className="min-h-screen" style={{ background: "var(--light-bg)", color: "var(--text-dark)" }}>
      <ScrollProgress />
      <Header />
      <main>
        <Hero />
        <TestimonialsStrip />
        <EquipmentShowcase />
        <ServicesGrid />
        <BusinessValue />
        <GlobalPresence />

        {/* Advantages */}
        <section className="py-12" id="advantages">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-3 gap-6">
            {ADVANTAGES.map((a, idx) => (
              <Card key={idx} className="border-black/10">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg" style={{ backgroundColor: "#1E3A5C1A", color: "var(--primary-navy)" }}>
                      <div className="w-full h-full grid place-items-center"><CheckCircle2 size={18} /></div>
                    </div>
                    <CardTitle className="text-base" style={{ color: "var(--primary-navy)" }}>{a.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="text-sm leading-6">{a.desc}</CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Delivery */}
        <section id="delivery" className="py-12" style={{ background: "var(--light-bg)" }}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-8">
              <div>
                <h3 className="text-2xl font-bold" style={{ color: "var(--primary-navy)" }}>Доставка и таможенное оформление</h3>
                <p className="leading-7 mb-6">Организуем доставку оборудования из Италии, Германии, Китая и др. Таможенное оформление "под ключ", прозрачные сроки и стоимость.</p>
                <div className="mb-4"><DeliveryTimeline /></div>
              </div>
              <form onSubmit={submitDelivery} className="bg-white/80 backdrop-blur-xl border border-black/10 rounded-2xl p-6 shadow-sm">
                <div className="flex items-center gap-2 mb-4" style={{ color: "var(--primary-navy)" }}><Calculator size={18} /><h4 className="font-semibold">Калькулятор доставки (оценка)</h4></div>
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
                  <div className="rounded-lg p-3 border border-black/10" style={{ background: "var(--light-bg)" }}><div className="text-xs text-[#6C757D]">Сроки</div><div className="font-semibold flex items-center gap-2" style={{ color: "var(--primary-navy)" }}><Clock size={16} /> {estimate.days[0]}–{estimate.days[1]} дней</div></div>
                  <div className="rounded-lg p-3 border border-black/10" style={{ background: "var(--light-bg)" }}><div className="text-xs text-[#6C757D]">Стоимость, €</div><div className="font-semibold" style={{ color: "var(--primary-navy)" }}>≈ {estimate.cost}</div></div>
                </div>
                <div className="mt-4"><Button disabled={loadingDelivery} type="submit" className="text-white" style={{ backgroundColor: "var(--primary-navy)" }}>{loadingDelivery ? "Расчёт..." : "Запросить точный расчёт"}</Button></div>
              </form>
            </div>
          </div>
        </section>

        {/* Contacts */}
        <section id="contacts" className="py-12" style={{ background: "var(--light-bg)" }}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h3 className="text-2xl font-bold mb-4" style={{ color: "var(--primary-navy)" }}>Контакты</h3>
            <ul className="space-y-2 mb-6">
              <li className="flex items-center gap-2">Тел.: +7 (495) 123‑45‑67 <button onClick={() => copyText("+74951234567")} className="text-xs underline" style={{ color: "var(--primary-navy)" }}>Копировать</button></li>
              <li className="flex items-center gap-2">E‑mail: info@italmach.ru <button onClick={() => copyText("info@italmach.ru")} className="text-xs underline" style={{ color: "var(--primary-navy)" }}>Копировать</button></li>
              <li>Адрес: Москва, РФ</li>
            </ul>
          </div>
        </section>
      </main>
      <Footer />
      <AIChatAssistant />
    </div>
  );
}
