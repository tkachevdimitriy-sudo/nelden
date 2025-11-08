import React, { useEffect, useRef, useState } from "react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "../../components/ui/sheet";
import { Button } from "../../components/ui/button";
import { Card } from "../../components/ui/card";
import { useAIRecommendations } from "../../hooks/useAIRecommendations";
import { MessageSquare, Send, Bot, Loader2 } from "lucide-react";

export const AIChatAssistant = () => {
  const { askAssistant } = useAIRecommendations();
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([{ role: "assistant", text: "Здравствуйте! Помогу подобрать линию розлива. Что за продукт и в какую тару?" }]);
  const [thinking, setThinking] = useState(false);
  const endRef = useRef(null);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages, thinking]);

  const onSend = async () => {
    if (!input.trim()) return;
    const userText = input.trim();
    setMessages((m) => [...m, { role: "user", text: userText }]);
    setInput("");
    setThinking(true);
    const resp = await askAssistant(userText);
    setThinking(false);
    if (resp.type === "text") {
      setMessages((m) => [...m, { role: "assistant", text: resp.text }]);
    } else if (resp.type === "recommendations") {
      setMessages((m) => [
        ...m,
        { role: "assistant", text: resp.text },
        { role: "assistant", recs: resp.data },
      ]);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-[70]">
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger asChild>
          <button className="w-12 h-12 rounded-full bg-[#0F2233] text-white shadow-lg grid place-items-center">
            <MessageSquare size={18} />
          </button>
        </SheetTrigger>
        <SheetContent className="w-[420px] max-w-[96vw] p-0 overflow-hidden">
          <SheetHeader className="px-4 pt-4 pb-2">
            <SheetTitle className="flex items-center gap-2 text-[#0F2233]"><Bot size={18} /> AI‑ассистент</SheetTitle>
          </SheetHeader>
          <div className="px-4 pb-3 text-xs text-[#6C757D]">Демо‑режим: ответы сгенерированы локально (mock). Подключу реальный ИИ по вашему выбору.</div>
          <div className="px-4 pb-4 h-[55vh] overflow-y-auto space-y-3">
            {messages.map((m, idx) => (
              <div key={idx} className={m.role === "user" ? "text-right" : "text-left"}>
                {m.text && (
                  <div className={`inline-block rounded-xl px-3 py-2 text-sm ${m.role === "user" ? "bg-[#0F2233] text-white" : "bg-[#F3F5F7] text-[#0F2233]"}`}>
                    {m.text}
                  </div>
                )}
                {m.recs && (
                  <div className="grid grid-cols-1 gap-2 mt-2">
                    {m.recs.map((r) => (
                      <Card key={r.id} className="p-3 border-black/10">
                        <div className="flex gap-3">
                          <img src={r.img} alt={r.title} className="w-16 h-12 object-cover rounded" />
                          <div className="text-sm">
                            <div className="font-semibold text-[#0F2233]">{r.title} <span className="text-xs text-[#6C757D]">({Math.round(r.confidence*100)}%)</span></div>
                            <div className="text-[#6C757D]">{r.desc}</div>
                            <div className="text-[#0F2233] mt-1 text-xs">Срок: {r.delivery.days[0]}–{r.delivery.days[1]} дн. • Оценка: ≈€{r.delivery.cost}</div>
                          </div>
                        </div>
                      </Card>
                    ))}
                  </div>
                )}
              </div>
            ))}
            {thinking && <div className="text-[#6C757D] text-sm flex items-center gap-2"><Loader2 className="animate-spin" size={16} /> Ассистент печатает…</div>}
            <div ref={endRef} />
          </div>
          <div className="p-3 border-t border-black/10 flex items-center gap-2">
            <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Опишите задачу или тару…" className="flex-1 h-10 rounded-md border border-black/10 px-3 outline-none" />
            <Button onClick={onSend} className="bg-[#0F2233] hover:bg-[#12324E]" size="sm"><Send size={16} /></Button>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
};
