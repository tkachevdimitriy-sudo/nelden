import React, { useMemo, useState } from "react";
import { Card } from "../../components/ui/card";
import { Slider } from "../../components/ui/slider";

export const BusinessValue = () => {
  const [capacity, setCapacity] = useState([6000]); // бут/час
  const [downtime, setDowntime] = useState([8]); // часов простоя/мес
  const [margin, setMargin] = useState([5]); // руб/бут

  const roi = useMemo(() => {
    const prodHours = 30 * 16; // сменность 2х8ч, 30 дней в мес (условно)
    const effectiveHours = Math.max(0, prodHours - downtime[0]);
    const prodUnits = capacity[0] * effectiveHours; // бут/мес
    const gain = prodUnits * margin[0]; // руб/мес
    const monthly = Math.max(0, Math.round(gain));
    const capex = 12000000; // условная стоимость линии, ₽
    const payback = Math.max(1, Math.round(capex / (monthly || 1))); // мес
    return { monthly, payback, prodUnits };
  }, [capacity, downtime, margin]);

  return (
    <section className="py-20 bg-white" id="value-analytics">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-10 items-start">
        <div>
          <h3 className="text-2xl md:text-3xl font-extrabold text-[#0F2233] mb-3">Бизнес‑аналитика: окупаемость</h3>
          <p className="text-[#333] leading-7 mb-4">
            Приближённый расчёт на базе вашей производительности, плановых простоев и маржинальности. Значения примерные и уточняются под конкретный проект.
          </p>
          <ul className="list-disc pl-5 space-y-2 text-[#333]">
            <li>Прозрачная экономическая модель и TCO</li>
            <li>Оценка окупаемости и чувствительности к простоям</li>
            <li>Поддержка финансовых опций (лизинг, поэтапные платежи)</li>
          </ul>
        </div>
        <Card className="p-6 border-black/10 bg-white/70 backdrop-blur-xl">
          <div className="font-semibold text-[#0F2233] mb-2">Параметры (оценка)</div>
          <div className="space-y-5">
            <div>
              <div className="text-xs text-[#6C757D] mb-1">Производительность, бут/час</div>
              <Slider value={capacity} onValueChange={setCapacity} min={2000} max={30000} step={1000} />
              <div className="text-sm text-[#0F2233] mt-1">{capacity[0].toLocaleString()} бут/ч</div>
            </div>
            <div>
              <div className="text-xs text-[#6C757D] mb-1">Плановый простой, часов/мес</div>
              <Slider value={downtime} onValueChange={setDowntime} min={0} max={60} step={1} />
              <div className="text-sm text-[#0F2233] mt-1">{downtime[0]} ч/мес</div>
            </div>
            <div>
              <div className="text-xs text-[#6C757D] mb-1">Маржа на единицу, ₽</div>
              <Slider value={margin} onValueChange={setMargin} min={1} max={20} step={1} />
              <div className="text-sm text-[#0F2233] mt-1">≈ {margin[0]} ₽/бут</div>
            </div>
            <div className="grid grid-cols-3 gap-3">
              <div className="rounded-lg border border-black/10 p-3 bg-[#F3F5F7]"><div className="text-xs text-[#6C757D]">Выпуск/мес</div><div className="text-[#0F2233] font-semibold">{roi.prodUnits.toLocaleString()} бут</div></div>
              <div className="rounded-lg border border-black/10 p-3 bg-[#F3F5F7]"><div className="text-xs text-[#6C757D]">Доп. прибыль/мес</div><div className="text-[#0F2233] font-semibold">≈ {roi.monthly.toLocaleString()} ₽</div></div>
              <div className="rounded-lg border border-black/10 p-3 bg-[#F3F5F7]"><div className="text-xs text-[#6C757D]">Окупаемость</div><div className="text-[#0F2233] font-semibold">≈ {roi.payback} мес</div></div>
            </div>
            <div className="text-xs text-[#6C757D]">Расчёт носит ориентировочный характер и не является офертой.</div>
          </div>
        </Card>
      </div>
    </section>
  );
};
