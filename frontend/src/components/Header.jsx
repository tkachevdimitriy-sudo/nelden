import React, { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { Button } from './ui/button';

export const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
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
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
      isScrolled ? 'bg-white/95 backdrop-blur-md shadow-lg' : 'bg-white/97'
    }`}>
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-3 group" onClick={(e) => scrollToSection(e, '#home')}>
            <div className="w-12 h-12 bg-[#3D8383] text-white flex items-center justify-center font-bold text-xl rounded-lg transition-transform group-hover:scale-105">
              N
            </div>
            <div>
              <div className="text-2xl font-bold text-[#3D8383] tracking-tight">NELDEN</div>
              <div className="text-xs text-gray-500 font-medium">Официальное представительство в РФ</div>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={(e) => scrollToSection(e, item.href)}
                className="text-sm font-semibold text-gray-700 hover:text-[#3D8383] transition-colors relative group uppercase tracking-wide"
              >
                {item.name}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#3D8383] transition-all group-hover:w-full"></span>
              </a>
            ))}
          </nav>

          {/* CTA Section */}
          <div className="hidden lg:flex items-center gap-6">
            <a href="tel:+74951234567" className="flex items-center gap-2 text-[#3D8383] font-bold hover:text-[#2A5C5C] transition-colors">
              <Phone className="w-4 h-4" />
              <span>+7 (495) 123-45-67</span>
            </a>
            <Button 
              onClick={(e) => scrollToSection(e, '#contact')}
              className="bg-[#3D8383] hover:bg-[#2A5C5C] text-white shadow-lg hover:shadow-xl transition-all"
            >
              Запрос
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden text-[#3D8383] hover:text-[#2A5C5C] transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden py-4 border-t border-gray-200 animate-in slide-in-from-top duration-300">
            <nav className="flex flex-col gap-4">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={(e) => scrollToSection(e, item.href)}
                  className="text-gray-700 hover:text-[#3D8383] font-semibold transition-colors uppercase tracking-wide"
                >
                  {item.name}
                </a>
              ))}
              <a href="tel:+74951234567" className="flex items-center gap-2 text-[#3D8383] font-bold mt-2">
                <Phone className="w-4 h-4" />
                <span>+7 (495) 123-45-67</span>
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};
