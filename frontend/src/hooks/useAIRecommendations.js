import { useState } from "react";
import { EQUIPMENT_CATEGORIES, mockDeliveryEstimate } from "../mock/mock";

// Simple mocked NLP/Recommendation engine
// Parses keywords and scores categories; simulates async latency
export function useAIRecommendations() {
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(false);

  const normalize = (s = "") => s.toLowerCase().replace(/ё/g, "е");

  function scoreCategory(q, cat) {
    const n = normalize(q);
    const map = {
      pet: ["пэт", "pet", "пластик", "бутылк"],
      glass: ["стекл", "glass", "вин", "алко"],
      cans: ["банк", "can", "энерг", "пиво"],
      monoblocks: ["моноблок", "линия", "розлив", "укупор"]
    };
    const words = map[cat.key] || [];
    let score = 0;
    words.forEach(w => { if (n.includes(w)) score += 0.4; });
    if (n.includes("газ")) score += cat.key === "pet" || cat.key === "cans" ? 0.2 : 0;
    if (n.includes("молок")) score += cat.key === "glass" ? 0.2 : 0;
    if (n.includes("сироп")) score += cat.key === "monoblocks" ? 0.2 : 0;
    return Math.min(0.98, 0.2 + score + Math.random() * 0.15);
  }

  async function getRecommendations(query, opts = { origin: "italy", region: "mow", weight: 100 }) {
    setLoading(true);
    await new Promise(r => setTimeout(r, 500));
    const scored = EQUIPMENT_CATEGORIES.map(cat => {
      const confidence = scoreCategory(query, cat);
      const delivery = mockDeliveryEstimate(opts);
      return {
        id: cat.key,
        title: cat.title,
        desc: cat.desc,
        img: cat.img,
        confidence,
        delivery,
        reason: confidence > 0.6 ? "Ключевые слова совпадают с категорией" : "Похожая категория по общим признакам",
      };
    }).sort((a, b) => b.confidence - a.confidence);
    setRecommendations(scored.slice(0, 4));
    setLoading(false);
    return scored.slice(0, 4);
  }

  async function askAssistant(message) {
    // Mock assistant: routes to recommender if message contains keywords
    if (/оборудован|подбор|линия|моноблок|пэт|стекл|банк/i.test(message)) {
      const recs = await getRecommendations(message);
      return {
        type: "recommendations",
        data: recs,
        text: `Предлагаю рассмотреть варианты ниже. Могу уточнить производительность и формат тары.`,
      };
    }
    return {
      type: "text",
      text: "Опишите продукт (газ/негаз, тара ПЭТ/стекло/банка), объём и производительность — предложу конфигурацию.",
    };
  }

  return { recommendations, loading, getRecommendations, askAssistant };
}
