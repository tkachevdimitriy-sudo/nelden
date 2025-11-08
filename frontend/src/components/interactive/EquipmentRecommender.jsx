import React, { useEffect, useRef, useState } from "react";
import { useAIRecommendations } from "../../hooks/useAIRecommendations";
import { Button } from "../../components/ui/button";
import { Card } from "../../components/ui/card";
import { Mic, Loader2 } from "lucide-react";

export const EquipmentRecommender = () => {
  const { recommendations, loading, getRecommendations } = useAIRecommendations();
  const [query, setQuery] = useState("");
  const recRef = useRef(null);

  useEffect(() => { getRecommendations("линия розлива в ПЭТ газ. напитки 500 мл"); }, []);

  const voice = () => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) return;
    const rec = new SR();
    rec.lang = "ru-RU";
    rec.onresult = (e) => {
      const text = e.results[0][0].transcript;
      setQuery(text);
      getRecommendations(text);
    };
    rec.start();
  };

  return (
    <section className="py-16 bg-white" id="ai-recommender" ref={recRef}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h3 className="text-2xl font-bold text-[#0F2233] mb-2">AI‑подбор оптимального оборудования</h3>
        <p className="text-[#333] mb-4">Опишите продукт, тару и производительность — система предложит подходящие категории.</p>
        <div className="flex gap-2 mb-6">
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Например: газированный напиток, ПЭТ 0.5 л, 6000 бут/ч" className="flex-1 h-11 rounded-md border border-black/10 px-3 outline-none" />
          <Button onClick={() => getRecommendations(query)} className="bg-[#0F2233] hover:bg-[#12324E]">Подобрать</Button>
          <Button variant="outline" onClick={voice} className="border-[#0F2233] text-[#0F2233] hover:bg-[#0F2233] hover:text-white" title="Голосовой ввод">
            <Mic size={16} />
          </Button>
        </div>
        {loading && <div className="text-[#6C757D] flex items-center gap-2"><Loader2 className="animate-spin" size={16} /> AI анализирует требования…</div>}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {recommendations.map((r) => (
            <Card key={r.id} className="p-3 border-black/10">
              <img src={r.img} alt={r.title} className="w-full h-32 object-cover rounded" />
              <div className="mt-2 text-[#0F2233] font-semibold">{r.title} <span className="text-xs text-[#6C757D]">({Math.round(r.confidence*100)}%)</span></div>
              <div className="text-sm text-[#333]">{r.desc}</div>
              <div className="text-xs text-[#0F2233] mt-1">Срок: {r.delivery.days[0]}–{r.delivery.days[1]} дн. • ≈€{r.delivery.cost}</div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
