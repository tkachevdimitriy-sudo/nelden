import React from "react";

export const Footer = () => {
  return (
    <footer className="border-t border-black/10 bg-white mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid md:grid-cols-3 gap-8">
        <div>
          <div className="font-semibold text-[#0F2233] mb-2">О компании</div>
          <p className="text-sm text-[#6C757D] leading-6">
            Мы — официальное представительство итальянского производителя
            оборудования для розлива и упаковки жидких продуктов.
          </p>
        </div>
        <div>
          <div className="font-semibold text-[#0F2233] mb-2">Контакты</div>
          <ul className="text-sm text-[#333] space-y-1">
            <li>Тел.: +7 (000) 000‑00‑00</li>
            <li>E‑mail: info@company.ru</li>
            <li>Адрес: Москва, РФ</li>
          </ul>
        </div>
        <div>
          <div className="font-semibold text-[#0F2233] mb-2">Документы</div>
          <ul className="text-sm text-[#333] space-y-1">
            <li><a href="#" className="hover:underline">Политика конфиденциальности</a></li>
            <li><a href="#" className="hover:underline">Реквизиты</a></li>
            <li><a href="#" className="hover:underline">Сертификаты и лицензии</a></li>
          </ul>
        </div>
      </div>
      <div className="text-xs text-[#6C757D] py-4 border-t border-black/10 text-center">
        © {new Date().getFullYear()} Представительство итальянской компании. Все права защищены.
      </div>
    </footer>
  );
};
