import React from "react";

export const GlobalPresence = () => {
  return (
    <section className="py-16 bg-white" id="global-presence">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-8 items-start">
          <div>
            <h2 className="text-2xl md:text-3xl font-extrabold text-[#1a365d] mb-3">Международная экспертиза, локальное присутствие</h2>
            <p className="text-[#333] mb-4">Итальянская инженерия и глубокое понимание требований российского рынка.</p>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="rounded-lg border border-black/10 p-3 bg-[#F3F5F7]"><div className="text-[#1a365d] font-semibold">Милан, Италия</div><div className="text-[#6C757D]">Штаб‑квартира и R&D</div></div>
              <div className="rounded-lg border border-black/10 p-3 bg-[#F3F5F7]"><div className="text-[#1a365d] font-semibold">Москва, РФ</div><div className="text-[#6C757D]">Офис и сервис‑центр</div></div>
              <div className="rounded-lg border border-black/10 p-3 bg-[#F3F5F7]"><div className="text-[#1a365d] font-semibold">Санкт‑Петербург</div><div className="text-[#6C757D]">Региональный хаб</div></div>
              <div className="rounded-lg border border-black/10 p-3 bg-[#F3F5F7]"><div className="text-[#1a365d] font-semibold">Екатеринбург</div><div className="text-[#6C757D]">Сервисная поддержка</div></div>
            </div>
          </div>
          <div className="relative h-72 rounded-2xl border border-black/10 overflow-hidden bg-[url('https://upload.wikimedia.org/wikipedia/commons/8/80/World_map_-_low_resolution.svg')] bg-cover bg-center">
            <div className="absolute left-[45%] top-[40%]">
              <div className="w-3 h-3 rounded-full bg-[#1a365d]"></div>
              <div className="absolute -inset-3 rounded-full border-2 border-[#1a365d33] animate-ping"></div>
              <span className="absolute left-4 top-[-4px] text-xs bg-white/80 px-1 rounded">Италия</span>
            </div>
            <div className="absolute left-[65%] top-[30%]">
              <div className="w-3 h-3 rounded-full bg-[#d4af37]"></div>
              <div className="absolute -inset-3 rounded-full border-2 border-[#d4af3733] animate-ping"></div>
              <span className="absolute left-4 top-[-4px] text-xs bg-white/80 px-1 rounded">Россия</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
