import React, { useEffect, useRef } from "react";

export const CyberHero = () => {
  const ref = useRef(null);
  useEffect(() => {
    // load model-viewer if not present
    if (!window.customElements?.get?.("model-viewer")) {
      const s = document.createElement("script");
      s.src = "https://unpkg.com/@google/model-viewer/dist/model-viewer.min.js";
      s.type = "module";
      s.async = true;
      document.head.appendChild(s);
    }
  }, []);

  return (
    <section ref={ref} className="relative overflow-hidden" aria-label="Cyber Industrial Hero">
      {/* Dark matrix background */}
      <div className="absolute inset-0 -z-10 bg-[#0a0a0f]">
        {/* Particles faux background using radial gradients */}
        <div className="absolute inset-0 opacity-40" style={{
          backgroundImage: `radial-gradient(#00f0ff33 1px, transparent 1px), radial-gradient(#ff073a33 1px, transparent 1px)`,
          backgroundSize: "24px 24px, 32px 32px",
          backgroundPosition: "0 0, 12px 12px",
          animation: "particlesMove 18s linear infinite"
        }} />
      </div>
      <style>{`
        @keyframes particlesMove { from { transform: translateY(0); } to { transform: translateY(-40px); } }
        .neonTitle { text-shadow: 0 0 12px #00f0ff, 0 0 24px #00f0ff33; }
        .neonButton { box-shadow: 0 0 20px #ff073a66, inset 0 0 12px #ff073a22; }
        .neonButton:hover { box-shadow: 0 0 36px #ff073a; }
        .glitch { position: relative; }
        .glitch::before, .glitch::after { content: attr(data-text); position: absolute; left: 0; top: 0; }
        .glitch::before { transform: translate(1px, 0); color: #00f0ff; opacity: .7; }
        .glitch::after { transform: translate(-1px, 0); color: #ff073a; opacity: .7; }
      `}</style>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 grid lg:grid-cols-2 gap-10 items-center">
        <div className="text-[#e0e0e0]">
          <div className="uppercase tracking-widest text-xs text-[#00f0ff]/80">Cyber Industrial</div>
          <h1 className="mt-2 text-4xl md:text-6xl font-extrabold neonTitle">
            <span className="block">ITALIAN</span>
            <span className="block glitch" data-text="INNOVATION">INNOVATION</span>
          </h1>
          <p className="mt-3 text-lg text-[#e0e0e0]/80 max-w-xl">Технологии будущего для промышленного розлива — уже в России.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="#equipment" className="inline-flex h-12 px-6 items-center rounded-lg border border-[#ff073a] text-[#ff073a] neonButton transition-colors">Запросить технологию</a>
            <a href="#process" className="inline-flex h-12 px-6 items-center rounded-lg border border-[#00f0ff] text-[#00f0ff] hover:bg-[#00f0ff] hover:text-[#0a0a0f] transition-colors">VR демо</a>
          </div>
        </div>
        <div className="rounded-2xl border border-[#00f0ff22] bg-[#1a1a1a]/60 backdrop-blur-xl overflow-hidden shadow-[0_0_40px_#00f0ff22]">
          <model-viewer src="https://modelviewer.dev/shared-assets/models/Astronaut.glb" camera-controls auto-rotate style={{ width: "100%", height: 360, background: "transparent" }}></model-viewer>
        </div>
      </div>

      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 h-6 w-32 rounded-full border border-[#00f0ff44] overflow-hidden">
        <div className="h-full w-1/2 bg-[#00f0ff22] animate-[scan_2s_ease-in-out_infinite]"></div>
      </div>
      <style>{`@keyframes scan{0%{transform:translateX(-100%)}50%{transform:translateX(50%)}100%{transform:translateX(100%)}}`}</style>
    </section>
  );
};
