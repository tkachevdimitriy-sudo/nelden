import React from "react";

export const TrustBadges = () => {
  const items = [
    { t: "Доставка из любой точки мира" },
    { t: "Сервисные инженеры" },
    { t: "Вылет за 24 часа" },
    { t: "Круглосуточная поддержка" },
  ];
  return (
    <section className="py-8 bg-white border-y border-black/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-4 gap-3">
        {items.map((i, idx) => (
          <div key={idx} className="rounded-xl border border-black/10 bg-white/70 backdrop-blur-xl text-[#0F2233] text-sm px-4 py-3">
            {i.t}
          </div>
        ))}
      </div>
    </section>
  );
};
