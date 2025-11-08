import React from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../components/ui/tabs";

export const ServicesTabs = () => {
  return (
    <section className="py-16 bg-white" id="services-pro">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h2 className="text-2xl md:text-3xl font-extrabold text-[#1a365d]">Комплексные сервисные решения</h2>
          <p className="text-[#333]">Сопровождение по всему жизненному циклу оборудования</p>
        </div>
        <Tabs defaultValue="installation" className="w-full">
          <TabsList className="grid grid-cols-2 md:grid-cols-4 gap-2 bg-white border border-black/10">
            <TabsTrigger value="installation">Монтаж</TabsTrigger>
            <TabsTrigger value="maintenance">ТО</TabsTrigger>
            <TabsTrigger value="training">Обучение</TabsTrigger>
            <TabsTrigger value="spareparts">Запчасти</TabsTrigger>
          </TabsList>
          <TabsContent value="installation" className="mt-6">
            <div className="grid lg:grid-cols-2 gap-6 items-center">
              <div>
                <h3 className="text-[#1a365d] font-semibold mb-2">Профессиональный монтаж и пусконаладка</h3>
                <ul className="list-disc pl-5 text-sm text-[#333] space-y-1">
                  <li>Аудит площадки и подготовка</li>
                  <li>Монтаж и калибровка</li>
                  <li>Тестирование производительности</li>
                  <li>Документация и ввод в эксплуатацию</li>
                </ul>
              </div>
              <img src="https://www.neldenindustry.it/wp-content/uploads/2024/10/imbottigliatrice-bottiglie-plastica.jpg" alt="Installation" className="w-full h-full object-cover rounded-xl border border-black/10" />
            </div>
          </TabsContent>
          <TabsContent value="maintenance" className="mt-6">
            <div className="grid lg:grid-cols-2 gap-6 items-center">
              <div>
                <h3 className="text-[#1a365d] font-semibold mb-2">Плановое ТО и ремонт</h3>
                <ul className="list-disc pl-5 text-sm text-[#333] space-y-1">
                  <li>Регламентные работы</li>
                  <li>Диагностика и устранение неисправностей</li>
                  <li>SLA по времени реакции</li>
                </ul>
              </div>
              <img src="https://www.neldenindustry.it/wp-content/uploads/2024/10/imbottigliatrice-riempitrice-lattine.jpg" alt="Maintenance" className="w-full h-full object-cover rounded-xl border border-black/10" />
            </div>
          </TabsContent>
          <TabsContent value="training" className="mt-6">
            <div className="grid lg:grid-cols-2 gap-6 items-center">
              <div>
                <h3 className="text-[#1a365d] font-semibold mb-2">Обучение персонала</h3>
                <ul className="list-disc pl-5 text-sm text-[#333] space-y-1">
                  <li>Программа обучения на площадке</li>
                  <li>Техпроцессы и безопасность</li>
                  <li>Методические материалы</li>
                </ul>
              </div>
              <img src="https://www.neldenindustry.it/wp-content/uploads/2024/10/riempitrice-bottiglie-vetro-e1730131814395.jpg" alt="Training" className="w-full h-full object-cover rounded-xl border border-black/10" />
            </div>
          </TabsContent>
          <TabsContent value="spareparts" className="mt-6">
            <div className="grid lg:grid-cols-2 gap-6 items-center">
              <div>
                <h3 className="text-[#1a365d] font-semibold mb-2">Оригинальные запчасти</h3>
                <ul className="list-disc pl-5 text-sm text-[#333] space-y-1">
                  <li>Склад в РФ</li>
                  <li>Срочная поставка</li>
                  <li>Гарантия производителя</li>
                </ul>
              </div>
              <img src="https://www.neldenindustry.it/wp-content/uploads/2024/10/mappa-nelden-nel-mondo-scaled.jpg" alt="Spare parts" className="w-full h-full object-cover rounded-xl border border-black/10" />
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
};
