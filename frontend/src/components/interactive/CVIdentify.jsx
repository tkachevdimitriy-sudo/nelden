import React, { useEffect, useState } from "react";
import { Card } from "../../components/ui/card";

export const CVIdentify = () => {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [result, setResult] = useState(null);

  useEffect(() => {
    // load model-viewer web component
    const s = document.createElement("script");
    s.src = "https://unpkg.com/@google/model-viewer/dist/model-viewer.min.js";
    s.type = "module";
    s.async = true;
    document.head.appendChild(s);
    return () => { try { document.head.removeChild(s); } catch { /* noop */ } };
  }, []);

  const onPick = (e) => {
    const f = e.target.files?.[0];
    if (!f) return;
    setFile(f);
    const reader = new FileReader();
    reader.onload = () => setPreview(reader.result);
    reader.readAsDataURL(f);
    // mock recognition
    setTimeout(() => {
      const text = f.name.toLowerCase();
      let category = "Моноблоки розлива";
      if (/pet|пэт|plast/.test(text)) category = "ПЭТ бутылки";
      if (/glass|стек/.test(text)) category = "Стеклянные бутылки";
      if (/can|банк/.test(text)) category = "Жестяные банки";
      setResult({ category, confidence: Math.round(70 + Math.random()*25) });
    }, 500);
  };

  return (
    <section className="py-16 bg-[#F3F5F7]" id="cv-identify">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h3 className="text-2xl font-bold text-[#0F2233] mb-2">Идентификация по фото</h3>
        <p className="text-[#333] mb-4">Загрузите фото узла/оборудования — система подскажет категорию и предложит подбор запчастей (демо).</p>
        <div className="grid lg:grid-cols-2 gap-6 items-start">
          <Card className="p-4 border-black/10">
            <input type="file" accept="image/*" onChange={onPick} />
            {preview && (
              <img src={preview} alt="preview" className="mt-3 w-full h-72 object-contain bg-white rounded" />
            )}
            {result && (
              <div className="mt-3 text-[#0F2233]">Результат: {result.category} <span className="text-[#6C757D] text-sm">({result.confidence}%)</span></div>
            )}
          </Card>
          <Card className="p-4 border-black/10">
            <div className="text-[#0F2233] font-semibold mb-2">AR‑превью (демо)</div>
            <model-viewer src="https://modelviewer.dev/shared-assets/models/Astronaut.glb" ar camera-controls shadow-intensity="1" style={{ width: "100%", height: "360px", background: "#fff", borderRadius: 12 }} environment-image="https://modelviewer.dev/shared-assets/environments/warehouse.hdr"></model-viewer>
            <div className="text-xs text-[#6C757D] mt-2">В реальной версии загрузим 3D‑модели узлов и включим AR‑просмотр на смартфонах.</div>
          </Card>
        </div>
      </div>
    </section>
  );
};
