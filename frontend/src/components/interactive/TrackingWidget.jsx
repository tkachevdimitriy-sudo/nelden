import React from "react";

export const TrackingWidget = () => {
  return (
    <section className="py-16 bg-[#0a0a0f]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h3 className="text-[#e0e0e0] text-2xl font-bold mb-4">Live трекинг оборудования</h3>
        <div className="relative h-64 rounded-2xl border border-[#00f0ff33] bg-[url('https://upload.wikimedia.org/wikipedia/commons/8/80/World_map_-_low_resolution.svg')] bg-cover bg-center overflow-hidden">
          <div className="absolute left-[30%] top-[40%]">
            <div className="w-3 h-3 rounded-full bg-[#00f0ff]"></div>
            <div className="absolute -inset-3 rounded-full border-2 border-[#00f0ff33] animate-ping"></div>
          </div>
          <div className="absolute left-[60%] top-[55%]">
            <div className="w-3 h-3 rounded-full bg-[#ff073a]"></div>
            <div className="absolute -inset-3 rounded-full border-2 border-[#ff073a33] animate-ping"></div>
          </div>
        </div>
      </div>
    </section>
  );
};
