import React from "react";

export const GlobalPresence = () => {
  return (
    <section className="py-16 bg-white" id="global-presence">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-8 items-start">
          <div>
            <h2 className="text-2xl md:text-3xl font-extrabold" style={{ color: "var(--primary-navy)" }}>Global Expertise, Local Presence</h2>
            <p className="text-[#333] mb-4">Combining Italian engineering excellence with deep understanding of Russian market requirements</p>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="rounded-lg border border-black/10 p-3 bg-[#F3F5F7]"><div className="font-semibold" style={{ color: "var(--primary-navy)" }}>Milan, Italy</div><div className="text-[#6C757D]">Headquarters & R&D Center</div></div>
              <div className="rounded-lg border border-black/10 p-3 bg-[#F3F5F7]"><div className="font-semibold" style={{ color: "var(--primary-navy)" }}>Moscow, Russia</div><div className="text-[#6C757D]">Main Office & Service Center</div></div>
              <div className="rounded-lg border border-black/10 p-3 bg-[#F3F5F7]"><div className="font-semibold" style={{ color: "var(--primary-navy)" }}>St. Petersburg</div><div className="text-[#6C757D]">Regional Service Hub</div></div>
              <div className="rounded-lg border border-black/10 p-3 bg-[#F3F5F7]"><div className="font-semibold" style={{ color: "var(--primary-navy)" }}>Ekaterinburg</div><div className="text-[#6C757D]">Support Center</div></div>
            </div>
          </div>
          <div className="relative h-72 rounded-2xl border border-black/10 overflow-hidden bg-[url('https://upload.wikimedia.org/wikipedia/commons/8/80/World_map_-_low_resolution.svg')] bg-cover bg-center">
            <div className="absolute left-[45%] top-[40%]">
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: "var(--primary-navy)" }}></div>
              <div className="absolute -inset-3 rounded-full border-2" style={{ borderColor: "#1E3A5C33" }}></div>
              <span className="absolute left-4 top-[-4px] text-xs bg-white/80 px-1 rounded">Italy</span>
            </div>
            <div className="absolute left-[65%] top-[30%]">
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: "var(--accent-gold)" }}></div>
              <div className="absolute -inset-3 rounded-full border-2" style={{ borderColor: "#C8A95133" }}></div>
              <span className="absolute left-4 top-[-4px] text-xs bg-white/80 px-1 rounded">Russia</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
