import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { EQUIPMENT_CATEGORIES } from "../../mock/mock";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

export const EquipmentCarousel = () => {
  return (
    <section className="py-16 bg-[#F3F5F7]" id="equipment">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-[#0F2233]">Основные категории оборудования</h2>
          <a href="#contacts" className="text-[#0F2233] text-sm hover:underline">Запросить цену и сроки</a>
        </div>
        <Swiper
          modules={[Autoplay, Pagination]}
          spaceBetween={16}
          slidesPerView={1.05}
          breakpoints={{ 640: { slidesPerView: 2 }, 1024: { slidesPerView: 4 } }}
          autoplay={{ delay: 3000, disableOnInteraction: true, pauseOnMouseEnter: true }}
          loop
          pagination={{ clickable: true }}
          style={{ paddingBottom: 24 }}
        >
          {EQUIPMENT_CATEGORIES.map((c) => (
            <SwiperSlide key={c.key} style={{ height: "100%" }}>
              <Card className="h-full flex flex-col overflow-hidden group border-black/10 pb-4">
                <div className="aspect-[4/3] overflow-hidden flex-shrink-0">
                  <picture>
                    <source srcSet={`${c.img}`} type="image/webp" />
                    <source srcSet={c.img} type="image/jpeg" />
                    <img loading="lazy" decoding="async" src={c.img} alt={c.title} width="600" height="450" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  </picture>
                </div>
                <CardHeader className="pb-1 min-h-[60px]">
                  <CardTitle className="text-base text-[#0F2233] leading-snug">{c.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex-1 flex flex-col pt-0">
                  <p className="text-sm text-[#333] leading-6 mb-3 min-h-[72px]">{c.desc}</p>
                  <div className="mt-auto">
                    <a href="#contacts">
                      <Button variant="outline" className="w-full border-[#0F2233] text-[#0F2233] hover:bg-[#0F2233] hover:text-white h-10">
                        Запросить предложение
                      </Button>
                    </a>
                  </div>
                </CardContent>
              </Card>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};
