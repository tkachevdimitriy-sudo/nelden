import React from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = [
    { name: 'Главная', href: '#home' },
    { name: 'Оборудование', href: '#equipment' },
    { name: 'Сервис', href: '#services' },
    { name: 'О компании', href: '#about' },
    { name: 'Контакты', href: '#contact' }
  ];

  const scrollToSection = (e, href) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[#2C3E50] text-white">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-[#3D8383] text-white flex items-center justify-center font-bold text-xl rounded-lg">
                N
              </div>
              <div>
                <div className="text-2xl font-bold">NELDEN</div>
                <div className="text-xs text-gray-400">Россия</div>
              </div>
            </div>
            <p className="text-gray-400 leading-relaxed">
              Официальное представительство NELDEN Industry в Российской Федерации
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold mb-6 relative pb-3">
              Быстрые ссылки
              <span className="absolute bottom-0 left-0 w-12 h-1 bg-[#3D8383]"></span>
            </h3>
            <ul className="space-y-3">
              {footerLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => scrollToSection(e, link.href)}
                    className="text-gray-400 hover:text-[#6FC0C0] transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-bold mb-6 relative pb-3">
              Контакты
              <span className="absolute bottom-0 left-0 w-12 h-1 bg-[#3D8383]"></span>
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-[#3D8383] flex-shrink-0 mt-1" />
                <a href="tel:+74951234567" className="text-gray-400 hover:text-[#6FC0C0] transition-colors">
                  +7 (495) 123-45-67
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-[#3D8383] flex-shrink-0 mt-1" />
                <a href="mailto:info@nelden-russia.ru" className="text-gray-400 hover:text-[#6FC0C0] transition-colors">
                  info@nelden-russia.ru
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#3D8383] flex-shrink-0 mt-1" />
                <span className="text-gray-400">
                  Москва, ул. Промышленная, 15
                </span>
              </li>
            </ul>
          </div>

          {/* Working Hours */}
          <div>
            <h3 className="text-xl font-bold mb-6 relative pb-3">
              Режим работы
              <span className="absolute bottom-0 left-0 w-12 h-1 bg-[#3D8383]"></span>
            </h3>
            <ul className="space-y-3 text-gray-400">
              <li>
                <div className="font-semibold text-white">Пн-Пт</div>
                <div>09:00 - 18:00</div>
              </li>
              <li>
                <div className="font-semibold text-white">Сб-Вс</div>
                <div>Выходной</div>
              </li>
              <li className="pt-2">
                <div className="text-[#6FC0C0] font-semibold">
                  Техподдержка 24/7
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gray-700 text-center text-gray-400">
          <p>© {currentYear} NELDEN Russia. Все права защищены.</p>
        </div>
      </div>
    </footer>
  );
};
