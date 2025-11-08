import React, { useMemo, useState } from "react";
import { Card } from "../../components/ui/card";
import { Slider } from "../../components/ui/slider";
import { Button } from "../../components/ui/button";

export const BusinessValue = () => {
  const [capacity, setCapacity] = useState([6000]); // бут/час
  const [downtime, setDowntime] = useState([8]); // часов простоя/мес
  const [margin, setMargin] = useState([5]); // руб/бут

  const roi = useMemo(() => {
    const prod = capacity[0] * (30 * 16 - downtime[0]);
    const gain = prod * (margin[0]);
    const monthly = Math.max(0, Math.round(gain));
    const payback = Math.max(1, Math.round(12000000 / (monthly || 1))); // условная цена 12млн
    return { monthly, payback };
  }, [capacity, downtime, margin]);

  return (
    <section className="py-20 bg-white" id="value">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-10 items-start">
        <div>
          <h3 className="text-3xl md:text-4xl font-extrabold text-[#0F2233] mb-4">Бизнес‑ценность и результат</h3>
          <p className="text-[#333] leading-7 mb-4">Мы работаем для промышленных предприятий и закупочных подразделений. Наша команда берёт на себя инжиниринг и поставку технологических линий с полной ответственностью за сроки, бюджет и соблюдение отраслевых стандартов (CE/EAC, ISO). Предоставляем прозрачное TCO и прогноз окупаемости, предлагаем SLA‑соглашения и сервис в РФ.</p>
          <ul className="list-disc pl-5 space-y-2 text-[#333]">
            <li>Снижение TCO за счёт оптимального подбора узлов и энергопрофиля</li>
            <li>Гарантированные SLA по доступности и времени реакции</li>
            <li>Склад оригинальных запчастей и инженеры в регионах РФ</li>
            <li>Финансовые опции: лизинг, отсрочка, поэтапные платежи</li>
          </ul>
          <div className="mt-4"><a href="#contacts"><Button className="bg-[#0F2233] hover:bg-[#12324E]">Получить коммерческое</Button></a></div>
        </div>
        <Card className="p-6 border-black/10 bg-white/70 backdrop-blur-xl">
          <div className="font-semibold text-[#0F2233] mb-2">Оценка ROI (приближённо)</div>
          <div className="space-y-5">
            <div>
              <div className="text-xs text-[#6C757D] mb-1">Производительность, бут/час</div>
              <Slider value={capacity} onValueChange={setCapacity} min={2000} max={24000} step={1000} />
              <div className="text-sm text-[#0F2233] mt-1">{capacity[0].toLocaleString()} бут/ч</div>
            </div>
            <div>
              <div className="text-xs text-[#6C757D] mb-1">Простой в месяц, часов</div>
              <Slider value={downtime} onValueChange={setDowntime} min={0} max={40} step={1} />
              <div className="text-sm text-[#0F2233] mt-1">{downtime[0]} ч/мес</div>
            </div>
            <div>
              <div className="text-xs text-[#6C757D] mb-1">Маржа на единицу, ₽</div>
              <Slider value={margin} onValueChange={setMargin} min={1} max={15} step={1} />
              <div className="text-sm text-[#0F2233] mt-1">≈ {margin[0]} ₽/бут</div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-lg border border-black/10 p-3 bg-[#F3F5F7]"><div className="text-xs text-[#6C757D]">Доп. прибыль/мес</div><div className="text-[#0F2233] font-semibold">≈ {roi.monthly.toLocaleString()} ₽</div></div>
              <div className="rounded-lg border border-black/10 p-3 bg-[#F3F5F7]"><div className="text-xs text-[#6C757D]">Окупаемость</div><div className="text-[#0F2233] font-semibold">≈ {roi.payback} мес</div></div>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
};
