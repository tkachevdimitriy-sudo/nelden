import React from 'react';
import { Button } from './ui/button';
import { Award, Users, Globe, TrendingUp, CheckCircle } from 'lucide-react';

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

  const values = [
    'Итальянское качество и надежность',
    'Полный цикл поддержки 24/7',
    'Быстрая поставка запчастей',
    'Профессиональное обучение'
  ];

  return (
    <section id="about" className="py-32 relative overflow-hidden bg-white">
      {/* Background decorative elements */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-[#F5F7F9] to-transparent"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#6FC0C0]/5 rounded-full filter blur-3xl"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center max-w-7xl mx-auto">
          {/* Image Section */}
          <div className="order-1 lg:order-2 relative">
            <div className="relative">
              {/* Main Image */}
              <div className="rounded-3xl overflow-hidden shadow-2xl hover:shadow-3xl transition-all duration-500 transform hover:scale-105 relative z-10">
                <img 
                  src="https://images.unsplash.com/photo-1758271141001-e4ff47f2b1c5?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzV8MHwxfHNlYXJjaHwyfHxtYW51ZmFjdHVyaW5nJTIwbWFjaGluZXJ5fGVufDB8fHx8MTc2NDY2NDU2NXww&ixlib=rb-4.1.0&q=85"
                  alt="NELDEN Equipment"
                  className="w-full h-[600px] object-cover"
                />
                {/* Overlay badge */}
                <div className="absolute bottom-8 left-8 bg-white/95 backdrop-blur-sm px-8 py-4 rounded-xl shadow-xl">
                  <div className="text-4xl font-black text-[#3D8383]">15+</div>
                  <div className="text-sm font-bold text-gray-600 uppercase tracking-wider">Лет опыта</div>
                </div>
              </div>
              
              {/* Decorative elements */}
              <div className="absolute -top-8 -left-8 w-32 h-32 bg-[#3D8383]/10 rounded-3xl -z-10"></div>
              <div className="absolute -bottom-8 -right-8 w-40 h-40 bg-[#6FC0C0]/10 rounded-3xl -z-10"></div>
            </div>
          </div>

          {/* Content Section */}
          <div className="order-2 lg:order-1">
            <div className="inline-block mb-6 px-6 py-2 bg-[#3D8383]/10 rounded-full">
              <span className="text-[#3D8383] font-bold text-sm uppercase tracking-widest">About Us</span>
            </div>
            
            <h2 className="text-5xl md:text-6xl font-black text-[#2A5C5C] mb-8 leading-tight">
              NELDEN в России
            </h2>
            
            <div className="space-y-6 mb-10">
              <p className="text-lg text-gray-700 leading-relaxed">
                Мы являемся <span className="font-bold text-[#3D8383]">официальным представительством</span> итальянской компании NELDEN Industry на территории Российской Федерации с 2008 года.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                NELDEN Industry - <span className="font-bold text-[#3D8383]">ведущий итальянский производитель</span> линий розлива напитков и технологического оборудования для пищевой промышленности.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                Наша команда сертифицированных инженеров обеспечивает <span className="font-bold text-[#3D8383]">полный цикл поддержки</span>: от выбора оборудования и проектирования до монтажа, пусконаладки и сервисного обслуживания.
              </p>
            </div>
            
            {/* Values List */}
            <div className="bg-gradient-to-br from-[#F5F7F9] to-white p-8 rounded-2xl mb-10 border border-gray-100">
              <h3 className="text-xl font-bold text-[#2A5C5C] mb-6">Наши преимущества:</h3>
              <ul className="space-y-4">
                {values.map((value, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <CheckCircle className="w-6 h-6 text-[#3D8383] flex-shrink-0" />
                    <span className="text-gray-700 font-medium">{value}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Highlights Grid */}
            <div className="grid grid-cols-2 gap-6 mb-10">
              {highlights.map((item, index) => {
                const IconComponent = item.icon;
                return (
                  <div key={index} className="group">
                    <div className="flex items-start gap-4 p-5 rounded-xl hover:bg-[#F5F7F9] transition-all duration-300">
                      <div className="w-14 h-14 bg-gradient-to-br from-[#3D8383] to-[#2A5C5C] rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform shadow-lg">
                        <IconComponent className="w-7 h-7 text-white" />
                      </div>
                      <div>
                        <h4 className="font-bold text-[#2A5C5C] mb-2 text-lg">{item.title}</h4>
                        <p className="text-sm text-gray-600 leading-relaxed">{item.description}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
            
            <Button 
              onClick={scrollToContact}
              size="lg"
              className="bg-gradient-to-r from-[#3D8383] to-[#2A5C5C] hover:from-[#2A5C5C] hover:to-[#3D8383] text-white px-10 py-7 text-lg font-bold shadow-xl hover:shadow-2xl transition-all uppercase tracking-wider"
            >
              Связаться с нами
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
