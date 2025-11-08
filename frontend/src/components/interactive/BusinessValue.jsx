import React from "react";
import { Card } from "../../components/ui/card";

export const BusinessValue = () => {
  return (
    <section className="py-20 bg-white" id="value">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-10 items-start">
        <div>
          <h3 className="text-3xl md:text-4xl font-extrabold text-[#0F2233] mb-4">Бизнес‑ценность и итог для заказчика</h3>
          <p className="text-[#333] leading-7 mb-4">
            Мы работаем для промышленных предприятий. Берём на себя инжиниринг и поставку технологических линий с полной
            ответственностью за сроки, бюджет и соответствие стандартам CE/EAC, ISO. Ориентируемся на KPI бизнеса —
            производительность, себестоимость, энергоэффективность и доступность оборудования.
          </p>
          <h4 className="text-[#0F2233] font-semibold mt-6 mb-2">Почему с нами удобно работать</h4>
          <ul className="list-disc pl-5 space-y-2 text-[#333]">
            <li>Снижение совокупной стоимости владения (TCO) за счёт оптимального подбора узлов</li>
            <li>Прозрачный бюджет и календарный план; контроль сроков и рисков</li>
            <li>Склад оригинальных запчастей и сертифицированные инженеры в РФ</li>
            <li>Сервисные соглашения (SLA) и поддержка по всему жизненному циклу</li>
          </ul>

          <h4 className="text-[#0F2233] font-semibold mt-6 mb-2">Участие в выставках</h4>
          <div className="flex flex-wrap gap-2 text-sm">
            {['drinktec', 'BrauBeviale', 'CibusTec', 'CMPL Moscow'].map((t) => (
              <span key={t} className="px-3 py-1 rounded-full border border-black/10 bg-[#F3F5F7] text-[#0F2233]">{t}</span>
            ))}
          </div>
        </div>
        <Card className="p-6 border-black/10 bg-white/70 backdrop-blur-xl">
          <div className="grid sm:grid-cols-3 gap-4">
            <div className="rounded-lg border border-black/10 p-4 bg-[#F3F5F7]">
              <div className="text-xs text-[#6C757D]">Снижение TCO</div>
              <div className="text-[#0F2233] font-semibold text-lg">до 12%</div>
              <div className="text-xs text-[#6C757D] mt-1">за счёт инженерных решений</div>
            </div>
            <div className="rounded-lg border border-black/10 p-4 bg-[#F3F5F7]">
              <div className="text-xs text-[#6C757D]">Запуск в срок</div>
              <div className="text-[#0F2233] font-semibold text-lg">≈ 98%</div>
              <div className="text-xs text-[#6C757D] mt-1">по календарному плану</div>
            </div>
            <div className="rounded-lg border border-black/10 p-4 bg-[#F3F5F7]">
              <div className="text-xs text-[#6C757D]">SLA реакция</div>
              <div className="text-[#0F2233] font-semibold text-lg">24 часа</div>
              <div className="text-xs text-[#6C757D] mt-1">приоритетные выезды</div>
            </div>
          </div>
          <div className="mt-4 text-xs text-[#6C757D]">
            Показатели приведены для типовых проектов и уточняются под конкретную задачу.
          </div>
        </Card>
      </div>
    </section>
  );
};
