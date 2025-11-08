import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { EQUIPMENT_CATEGORIES } from "../../mock/mock";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

export const EquipmentCarousel = () => {
  return (
    <section className="py-20 bg-[#F3F5F7]" id="equipment">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-8">
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#0F2233]">Основные категории оборудования</h2>
          <a href="#contacts" className="text-[#0F2233] text-sm hover:underline">Запросить цену и сроки</a>
        </div>

        <div className="relative">
          <Swiper
            modules={[Autoplay, Pagination, Navigation]}
            spaceBetween={20}
            slidesPerView={1.05}
            breakpoints={{ 640: { slidesPerView: 1.4 }, 900: { slidesPerView: 2.1 }, 1200: { slidesPerView: 3.1 } }}
            autoplay={{ delay: 3500, disableOnInteraction: true, pauseOnMouseEnter: true }}
            loop
            pagination={{ clickable: true, dynamicBullets: true }}
            navigation={{ nextEl: ".equip-next", prevEl: ".equip-prev" }}
            style={{ paddingBottom: 28 }}
          >
            {EQUIPMENT_CATEGORIES.map((c) => (
              <SwiperSlide key={c.key} style={{ height: "100%" }}>
                <Card className="h-full flex flex-col overflow-hidden group border-black/10 pb-5 shadow-sm">
                  <div className="aspect-video overflow-hidden flex-shrink-0">
                    <picture>
                      <source srcSet={`${c.img}`} type="image/webp" />
                      <source srcSet={c.img} type="image/jpeg" />
                      <img loading="lazy" decoding="async" src={c.img} alt={c.title} width="960" height="540" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                    </picture>
                  </div>
                  <CardHeader className="pb-2 min-h-[64px]">
                    <CardTitle className="text-lg text-[#0F2233] leading-snug">{c.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="flex-1 flex flex-col pt-0">
                    <p className="text-sm text-[#333] leading-6 mb-4 min-h-[76px]">{c.desc}</p>
                    <div className="mt-auto">
                      <a href="#contacts">
                        <Button variant="outline" className="w-full h-11 border-[#0F2233] text-[#0F2233] hover:bg-[#0F2233] hover:text-white">
                          Запросить предложение
                        </Button>
                      </a>
                    </div>
                  </CardContent>
                </Card>
              </SwiperSlide>
            ))}
          </Swiper>
          <button className="equip-prev absolute -left-2 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white/90 border border-black/10 shadow grid place-items-center">‹</button>
          <button className="equip-next absolute -right-2 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white/90 border border-black/10 shadow grid place-items-center">›</button>
        </div>
      </div>
    </section>
  );
};
