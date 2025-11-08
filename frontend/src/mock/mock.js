// Mock data for frontend-only prototype (no backend yet)
// Note: All submissions are saved to localStorage for demo purposes

export const BRAND = {
  name: "Итальянская Компания",
  tagline: "Итальянские линии розлива и упаковки",
  sub: "Проектирование, производство и постгарантийный сервис",
};

export const ADVANTAGES = [
  {
    title: "Сервис в РФ",
    desc: "Сертифицированные инженеры, склад оригинальных запчастей, оперативный выезд",
    icon: "Wrench",
  },
  {
    title: "Доставка \"под ключ\"",
    desc: "Логистика из Италии, ЕС, Азии, США. Полное таможенное оформление",
    icon: "Truck",
  },
  {
    title: "Оригинальные запчасти",
    desc: "Прямые поставки от производителя. Гарантия и постгарантийная поддержка",
    icon: "Package",
  },
];

export const EQUIPMENT_CATEGORIES = [
  {
    key: "pet",
    title: "ПЭТ бутылки",
    img: "https://www.neldenindustry.it/wp-content/uploads/2024/10/imbottigliatrice-bottiglie-plastica.jpg",
    desc: "Линии розлива для негазированных и газированных напитков в ПЭТ",
  },
  {
    key: "glass",
    title: "Стеклянные бутылки",
    img: "https://www.neldenindustry.it/wp-content/uploads/2024/10/riempitrice-bottiglie-vetro-e1730131814395.jpg",
    desc: "Моноблоки и линии розлива в стекло",
  },
  {
    key: "cans",
    title: "Жестяные банки",
    img: "https://www.neldenindustry.it/wp-content/uploads/2024/10/imbottigliatrice-riempitrice-lattine.jpg",
    desc: "Решения для банок: розлив и укупорка",
  },
  {
    key: "monoblocks",
    title: "Моноблоки розлива",
    img: "https://www.neldenindustry.it/wp-content/uploads/2024/10/nelden-azienda-stabilimento-produzione-impianti-imbottigliamento.jpg",
    desc: "Проектирование и поставка моноблоков под задачу",
  },
];

export const SERVICES = [
  {
    title: "Плановое ТО",
    content:
      "Регламентные работы по графику производителя с использованием оригинальных расходников",
  },
  {
    title: "Срочный ремонт",
    content:
      "Оперативный выезд инженера, диагностика неисправностей, восстановление работоспособности",
  },
  {
    title: "Дистанционная диагностика",
    content:
      "Подключение и сопровождение удалённо для ускорения запуска и снижения простоя",
  },
  {
    title: "Модернизация",
    content:
      "Обновление узлов, повышение производительности, внедрение новых стандартов безопасности",
  },
];

export const DELIVERY_ORIGINS = [
  { label: "Италия", value: "italy" },
  { label: "Европейский Союз", value: "eu" },
  { label: "Азия", value: "asia" },
  { label: "США", value: "usa" },
];

export const RUSSIA_REGIONS = [
  { label: "Москва и МО", value: "mow" },
  { label: "Санкт‑Петербург и ЛО", value: "spb" },
  { label: "ЦФО", value: "cfo" },
  { label: "ПФО", value: "pfo" },
  { label: "СФО", value: "sfo" },
  { label: "ДФО", value: "dfo" },
];

export function saveMockLead(type, data) {
  const key = `leads_${type}`;
  const current = JSON.parse(localStorage.getItem(key) || "[]");
  current.push({ ...data, id: Date.now(), ts: new Date().toISOString() });
  localStorage.setItem(key, JSON.stringify(current));
}

export function mockDeliveryEstimate({ origin, region, weight }) {
  // Simple pseudo-calculation for demo only
  const baseDays = { italy: 14, eu: 18, asia: 28, usa: 30 }[origin] || 21;
  const regionalAdj = { mow: 0, spb: 1, cfo: 2, pfo: 4, sfo: 7, dfo: 10 }[region] || 3;
  const weightAdj = weight > 1000 ? 10 : weight > 300 ? 5 : weight > 50 ? 2 : 0;
  const min = baseDays + regionalAdj;
  const max = min + 7 + weightAdj;
  const baseCost = 1200; // euro baseline
  const cost = baseCost + weight * 1.8 + regionalAdj * 50;
  return { days: [min, max], cost: Math.round(cost) };
}
