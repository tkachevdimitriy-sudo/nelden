import React, { useEffect, useState } from "react";

export const ServicesDashboard = () => {
  const [days, setDays] = useState(7);
  const [diag, setDiag] = useState(24);
  useEffect(() => {
    const i = setInterval(() => {
      setDays((d) => (d === 7 ? 14 : 7));
      setDiag((v) => (v === 24 ? 12 : 24));
    }, 3000);
    return () => clearInterval(i);
  }, []);
  return (
    <section className="py-16" style={{ background: "linear-gradient(180deg,#0a0a0f 0%, #101018 100%)" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-[#e0e0e0] text-2xl md:text-3xl font-bold mb-6">Контрольный центр услуг</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="rounded-2xl border border-[#00f0ff33] bg-[#1a1a1a]/70 p-5 shadow-[0_0_30px_#00f0ff22]">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-[#e0e0e0] font-semibold">Экспресс‑доставка</h3>
              <span className="text-xs px-2 py-0.5 rounded bg-[#ff073a22] text-[#ff073a] border border-[#ff073a44]">LIVE</span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-lg border border-[#00f0ff22] p-3">
                <div className="text-2xl font-extrabold text-[#00f0ff]">{days}–14</div>
                <div className="text-xs text-[#e0e0e0]/70">дней из Европы</div>
              </div>
              <div className="rounded-lg border border-[#00f0ff22] p-3">
                <div className="text-2xl font-extrabold text-[#00f0ff]">48–72</div>
                <div className="text-xs text-[#e0e0e0]/70">часов авиадоставка</div>
              </div>
            </div>
            <div className="mt-4 text-sm text-[#e0e0e0]/80">Инкотермс, страхование, таможня — под ключ</div>
          </div>

          <div className="rounded-2xl border border-[#00f0ff33] bg-[#1a1a1a]/70 p-5 shadow-[0_0_30px_#00f0ff22]">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-[#e0e0e0] font-semibold">AI сервис</h3>
              <span className="text-xs px-2 py-0.5 rounded bg-[#00f0ff22] text-[#00f0ff] border border-[#00f0ff44]">AI ACTIVE</span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-lg border border-[#00f0ff22] p-3">
                <div className="text-2xl font-extrabold text-[#00f0ff]">{diag}/7</div>
                <div className="text-xs text-[#e0e0e0]/70">диагностика</div>
              </div>
              <div className="rounded-lg border border-[#00f0ff22] p-3">
                <div className="text-2xl font-extrabold text-[#00f0ff]">24/7</div>
                <div className="text-xs text-[#e0e0e0]/70">поддержка</div>
              </div>
            </div>
            <div className="mt-4 text-sm text-[#e0e0e0]/80">Удалённые консультации инженеров и ускоренный запуск</div>
          </div>
        </div>
      </div>
    </section>
  );
};
