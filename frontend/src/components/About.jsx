import React from 'react';
import { Button } from './ui/button';
import { Award, Users, Globe, TrendingUp } from 'lucide-react';

export const About = () => {
  const scrollToContact = (e) => {
    e.preventDefault();
    const element = document.querySelector('#contact');
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  const highlights = [
    { icon: Award, title: 'Лидер рынка', description: 'Официальное представительство NELDEN с 2008 года' },
    { icon: Users, title: 'Эксперты', description: 'Сертифицированные инженеры и техники' },
    { icon: Globe, title: 'Международный опыт', description: 'Более 50 установленных линий в России и СНГ' },
    { icon: TrendingUp, title: 'Инновации', description: 'Современные технологии и решения' }
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto">
          {/* Content */}
          <div className="order-2 lg:order-1">
            <h2 className="text-4xl md:text-5xl font-bold text-[#2A5C5C] mb-6">
              NELDEN в России
            </h2>
            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              Мы являемся официальным представительством итальянской компании NELDEN Industry на территории Российской Федерации с 2008 года.
            </p>
            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              NELDEN Industry - ведущий итальянский производитель линий розлива напитков и технологического оборудования для пищевой промышленности.
            </p>
            <p className="text-lg text-gray-700 mb-8 leading-relaxed">
              Наша команда сертифицированных инженеров обеспечивает полный цикл поддержки: от выбора оборудования и проектирования до монтажа, пусконаладки и сервисного обслуживания.
            </p>
            
            {/* Highlights Grid */}
            <div className="grid grid-cols-2 gap-6 mb-8">
              {highlights.map((item, index) => {
                const IconComponent = item.icon;
                return (
                  <div key={index} className="flex items-start gap-3">
                    <div className="w-12 h-12 bg-[#3D8383]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <IconComponent className="w-6 h-6 text-[#3D8383]" />
                    </div>
                    <div>
                      <h4 className="font-bold text-[#2A5C5C] mb-1">{item.title}</h4>
                      <p className="text-sm text-gray-600">{item.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
            
            <Button 
              onClick={scrollToContact}
              size="lg"
              className="bg-[#3D8383] hover:bg-[#2A5C5C] text-white px-8 py-6 text-lg shadow-lg hover:shadow-xl transition-all"
            >
              Связаться с нами
            </Button>
          </div>

          {/* Image */}
          <div className="order-1 lg:order-2">
            <div className="rounded-2xl overflow-hidden shadow-2xl hover:shadow-3xl transition-all duration-300 transform hover:scale-105">
              <img 
                src="https://images.unsplash.com/photo-1758271141001-e4ff47f2b1c5?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzV8MHwxfHNlYXJjaHwyfHxtYW51ZmFjdHVyaW5nJTIwbWFjaGluZXJ5fGVufDB8fHx8MTc2NDY2NDU2NXww&ixlib=rb-4.1.0&q=85"
                alt="NELDEN Equipment"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
