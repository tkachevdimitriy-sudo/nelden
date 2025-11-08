import React, { useMemo, useState } from "react";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Textarea } from "../components/ui/textarea";
import { Label } from "../components/ui/label";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "../components/ui/accordion";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { toast } from "sonner";
import { CheckCircle2, Wrench, Truck, Package, ArrowRight, Clock, Shield, Calculator } from "lucide-react";
import { Header } from "../components/layout/Header";
import { Footer } from "../components/layout/Footer";
import { BRAND, ADVANTAGES, EQUIPMENT_CATEGORIES, SERVICES, DELIVERY_ORIGINS, RUSSIA_REGIONS, saveMockLead, mockDeliveryEstimate } from "../mock/mock";

const IconMap = { Wrench, Truck, Package };

function HeroLeadForm() {
  const [form, setForm] = useState({ name: "", email: "", phone: "" });
  const onSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.phone) {
      toast.error("Укажите имя и телефон");
      return;
    }
    saveMockLead("consult", form);
    toast.success("Заявка отправлена — мы свяжемся с вами");
    setForm({ name: "", email: "", phone: "" });
  };
  return (
    <form onSubmit={onSubmit} className="bg-white/70 backdrop-blur-xl rounded-xl border border-black/10 p-4 grid grid-cols-1 md:grid-cols-4 gap-3 shadow-sm">
      <div>
        <Label className="text-xs text-[#6C757D]">Имя</Label>
        <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Ваше имя" />
      </div>
      <div>
        <Label className="text-xs text-[#6C757D]">Телефон</Label>
        <Input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="+7" />
      </div>
      <div>
        <Label className="text-xs text-[#6C757D]">E‑mail</Label>
        <Input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="name@domain.ru" />
      </div>
      <div className="flex items-end">
        <Button type="submit" className="w-full bg-[#0F2233] hover:bg-[#12324E]">Получить консультацию</Button>
      </div>
    </form>
  );
}

function Advantages() {
  return (
    <section className="py-14 bg-white" id="advantages">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-6">
          {ADVANTAGES.map((a) => {
            const Ico = IconMap[a.icon] || CheckCircle2;
            return (
              <Card key={a.title} className="border-black/10">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-[#1B365D]/10 text-[#0F2233] grid place-items-center">
                      <Ico size={18} />
                    </div>
                    <CardTitle className="text-base text-[#0F2233]">{a.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="text-sm text-[#333] leading-6">{a.desc}</CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Equipment() {
  return (
    <section className="py-16 bg-[#F3F5F7]" id="equipment">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-[#0F2233]">Основные категории оборудования</h2>
          <a href="#contacts" className="text-[#0F2233] text-sm hover:underline">Запросить цену и сроки</a>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {EQUIPMENT_CATEGORIES.map((c) => (
            <Card key={c.key} className="overflow-hidden group border-black/10">
              <div className="aspect-[4/3] overflow-hidden">
                <img src={c.img} alt={c.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
              </div>
              <CardHeader>
                <CardTitle className="text-base text-[#0F2233]">{c.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-[#333] leading-6 mb-3">{c.desc}</p>
                <a href="#contacts">
                  <Button variant="outline" className="border-[#C8102E] text-[#0F2233] hover:bg-[#C8102E] hover:text-white">
                    Запросить предложение
                  </Button>
                </a>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

function Service() {
  const [form, setForm] = useState({ name: "", phone: "", notes: "" });
  const submit = (e) => {
    e.preventDefault();
    if (!form.name || !form.phone) return toast.error("Имя и телефон обязательны");
    saveMockLead("service_call", form);
    toast.success("Заявка на сервис принята");
    setForm({ name: "", phone: "", notes: "" });
  };
  return (
    <section className="relative py-16" id="service">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-white to-[#F3F5F7]" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-8 items-start">
        <div className="bg-white/60 backdrop-blur-xl border border-black/10 rounded-2xl p-6">
          <h3 className="text-2xl font-bold text-[#0F2233] mb-4">Сервисное обслуживание</h3>
          <p className="text-[#333] mb-6 leading-7">
            Сертифицированные специалисты в РФ. Гарантия и постгарантийная поддержка, оригинальные запчасти на складе.
          </p>
          <Accordion type="single" collapsible className="w-full">
            {SERVICES.map((s, idx) => (
              <AccordionItem key={idx} value={`item-${idx}`}>
                <AccordionTrigger className="text-left text-[#0F2233]">{s.title}</AccordionTrigger>
                <AccordionContent className="text-sm text-[#333] leading-6">{s.content}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
        <form onSubmit={submit} className="bg-white/70 backdrop-blur-xl border border-black/10 rounded-2xl p-6 shadow-sm">
          <div className="flex items-center gap-2 mb-4 text-[#0F2233]">
            <Wrench size={18} />
            <h4 className="font-semibold">Онлайн‑заявка на выезд инженера</h4>
          </div>
          <div className="grid grid-cols-1 gap-4">
            <div>
              <Label className="text-xs text-[#6C757D]">Имя</Label>
              <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Ваше имя" />
            </div>
            <div>
              <Label className="text-xs text-[#6C757D]">Телефон</Label>
              <Input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="+7" />
            </div>
            <div>
              <Label className="text-xs text-[#6C757D]">Комментарий</Label>
              <Textarea value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} placeholder="Опишите проблему или оборудование" />
            </div>
            <div className="flex gap-3">
              <Button type="submit" className="bg-[#0F2233] hover:bg-[#12324E]">Отправить заявку</Button>
              <div className="text-xs text-[#6C757D] flex items-center gap-2"><Shield size={14} /> Данные защищены</div>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}

function Delivery() {
  const [origin, setOrigin] = useState("italy");
  const [region, setRegion] = useState("mow");
  const [weight, setWeight] = useState(100);
  const estimate = useMemo(() => mockDeliveryEstimate({ origin, region, weight: Number(weight) || 0 }), [origin, region, weight]);
  const submit = (e) => {
    e.preventDefault();
    saveMockLead("delivery_quote", { origin, region, weight });
    toast.success("Запрос на расчёт доставки сохранён");
  };
  return (
    <section id="delivery" className="py-16 bg-[#F3F5F7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-8">
          <div>
            <h3 className="text-2xl font-bold text-[#0F2233] mb-4">Доставка и таможенное оформление</h3>
            <p className="text-[#333] leading-7 mb-6">
              Организуем доставку оборудования из Италии, ЕС, Азии и США. Таможенное оформление "под ключ", прозрачные сроки и стоимость.
            </p>
            <ul className="space-y-3">
              {[
                { t: "Проработка маршрута и Incoterms", i: <ArrowRight size={16} /> },
                { t: "Страхование и упаковка", i: <Shield size={16} /> },
                { t: "Поставка до двери и шеф‑монтаж", i: <Truck size={16} /> },
              ].map((s, idx) => (
                <li key={idx} className="flex items-center gap-3 text-[#333]"><span className="text-[#0F2233]">{s.i}</span>{s.t}</li>
              ))}
            </ul>
          </div>
          <form onSubmit={submit} className="bg-white/70 backdrop-blur-xl border border-black/10 rounded-2xl p-6 shadow-sm">
            <div className="flex items-center gap-2 mb-4 text-[#0F2233]">
              <Calculator size={18} />
              <h4 className="font-semibold">Калькулятор доставки (оценка)</h4>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label className="text-xs text-[#6C757D]">Регион отправки</Label>
                <Select value={origin} onValueChange={setOrigin}>
                  <SelectTrigger className="w-full"><SelectValue placeholder="Выберите" /></SelectTrigger>
                  <SelectContent>
                    {DELIVERY_ORIGINS.map((o) => (
                      <SelectItem key={o.value} value={o.value}>{o.label}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label className="text-xs text-[#6C757D]">Регион РФ</Label>
                <Select value={region} onValueChange={setRegion}>
                  <SelectTrigger className="w-full"><SelectValue placeholder="Выберите" /></SelectTrigger>
                  <SelectContent>
                    {RUSSIA_REGIONS.map((r) => (
                      <SelectItem key={r.value} value={r.value}>{r.label}</SelectItem>
                    ))}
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
              <div className="bg-[#F3F5F7] rounded-lg p-3 border border-black/10">
                <div className="text-xs text-[#6C757D]">Сроки</div>
                <div className="text-[#0F2233] font-semibold flex items-center gap-2"><Clock size={16} /> {estimate.days[0]}–{estimate.days[1]} дней</div>
              </div>
              <div className="bg-[#F3F5F7] rounded-lg p-3 border border-black/10">
                <div className="text-xs text-[#6C757D]">Стоимость, €</div>
                <div className="text-[#0F2233] font-semibold">≈ {estimate.cost}</div>
              </div>
            </div>
            <div className="mt-4">
              <Button type="submit" className="bg-[#0F2233] hover:bg-[#12324E]">Запросить точный расчёт</Button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-8 items-center">
        <div>
          <h3 className="text-2xl font-bold text-[#0F2233] mb-4">О компании</h3>
          <p className="text-[#333] leading-7 mb-4">
            Итальянская компания с опытом в напиточной индустрии с 2002 года. Специализация — моноблоки розлива и
            полные линии розлива и упаковки жидких продуктов.
          </p>
          <ul className="grid grid-cols-2 gap-3 text-sm">
            <li className="bg-[#F3F5F7] rounded-lg p-3 border border-black/10">
              <div className="text-[#0F2233] font-semibold">2002</div>
              <div className="text-[#6C757D]">год основания</div>
            </li>
            <li className="bg-[#F3F5F7] rounded-lg p-3 border border-black/10">
              <div className="text-[#0F2233] font-semibold">20+ стран</div>
              <div className="text-[#6C757D]">география поставок</div>
            </li>
            <li className="bg-[#F3F5F7] rounded-lg p-3 border border-black/10">
              <div className="text-[#0F2233] font-semibold">Сервис РФ</div>
              <div className="text-[#6C757D]">сертифицированные инженеры</div>
            </li>
            <li className="bg-[#F3F5F7] rounded-lg p-3 border border-black/10">
              <div className="text-[#0F2233] font-semibold">Запчасти</div>
              <div className="text-[#6C757D]">оригинальные комплектующие</div>
            </li>
          </ul>
        </div>
        <div className="rounded-2xl overflow-hidden border border-black/10 shadow-sm">
          <img src="https://www.neldenindustry.it/wp-content/uploads/2024/10/mappa-nelden-nel-mondo-scaled.jpg" alt="География поставок" className="w-full h-full object-cover" />
        </div>
      </div>
    </section>
  );
}

function Contacts() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", notes: "" });
  const submit = (e) => {
    e.preventDefault();
    if (!form.name || !form.phone) return toast.error("Имя и телефон обязательны");
    saveMockLead("contact", form);
    toast.success("Сообщение отправлено");
    setForm({ name: "", email: "", phone: "", notes: "" });
  };
  return (
    <section id="contacts" className="py-16 bg-[#F3F5F7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-8 items-start">
        <div>
          <h3 className="text-2xl font-bold text-[#0F2233] mb-4">Контакты</h3>
          <ul className="text-[#333] space-y-2 mb-6">
            <li>Тел.: +7 (000) 000‑00‑00</li>
            <li>E‑mail: info@company.ru</li>
            <li>Адрес: Москва, РФ</li>
          </ul>
          <div className="rounded-2xl border border-black/10 bg-white h-64 grid place-items-center text-[#6C757D]">
            Карта будет добавлена после выбора платформы (Яндекс/2ГИС)
          </div>
        </div>
        <form onSubmit={submit} className="bg-white/70 backdrop-blur-xl border border-black/10 rounded-2xl p-6 shadow-sm">
          <h4 className="font-semibold text-[#0F2233] mb-4">Напишите нам</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label className="text-xs text-[#6C757D]">Имя</Label>
              <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            </div>
            <div>
              <Label className="text-xs text-[#6C757D]">Телефон</Label>
              <Input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
            </div>
            <div className="md:col-span-2">
              <Label className="text-xs text-[#6C757D]">E‑mail</Label>
              <Input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
            </div>
            <div className="md:col-span-2">
              <Label className="text-xs text-[#6C757D]">Сообщение</Label>
              <Textarea value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} placeholder="Расскажите о вашей задаче" />
            </div>
          </div>
          <div className="mt-4">
            <Button type="submit" className="bg-[#0F2233] hover:bg-[#12324E]">Отправить</Button>
          </div>
        </form>
      </div>
    </section>
  );
}

export default function Landing() {
  return (
    <div id="top" className="min-h-screen bg-white text-[#333]">
      <Header />
      <main className="pt-24">
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 -z-10">
            <div className="absolute inset-0 bg-[#F3F5F7]" />
            <div className="absolute -top-20 -right-20 w-[480px] h-[480px] rounded-full bg-[#1B365D]/5 blur-3xl" />
          </div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <div className="text-[#0F2233] text-sm font-semibold tracking-wider uppercase mb-3">{BRAND.tagline}</div>
              <h1 className="text-3xl md:text-5xl font-extrabold text-[#0F2233] leading-tight">
                {BRAND.sub}
              </h1>
              <p className="mt-4 text-lg text-[#333] max-w-xl">
                Полные линии и моноблоки розлива жидких продуктов. Под ключ: проектирование, поставка, монтаж и сервис в РФ.
              </p>
              <div className="mt-6"><HeroLeadForm /></div>
              <div className="mt-3 text-xs text-[#6C757D]">Отправляя форму, вы соглашаетесь с политикой обработки персональных данных</div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {["Негазированные", "Газированные", "Сиропы", "Молочные"].map((t, i) => (
                <div key={i} className="rounded-2xl p-4 border border-black/10 bg-white/60 backdrop-blur-xl shadow-sm">
                  <div className="text-[#0F2233] font-semibold mb-1">{t}</div>
                  <div className="text-sm text-[#6C757D]">Линии для {t.toLowerCase()} напитков</div>
                </div>
              ))}
            </div>
          </div>
        </section>
        <Advantages />
        <Equipment />
        <Service />
        <Delivery />
        <About />
        <Contacts />
      </main>
      <Footer />
    </div>
  );
}
