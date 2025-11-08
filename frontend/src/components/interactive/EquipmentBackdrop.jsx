import React from "react";

export const EquipmentBackdrop = () => {
  return (
    <div aria-hidden className="fixed inset-0 -z-[1] pointer-events-none">
      <div className="absolute bottom-[-80px] right-[-80px] w-[700px] h-[500px] opacity-[0.07]">
        <img src="https://www.neldenindustry.it/wp-content/uploads/2024/10/imbottigliatrice-bottiglie-plastica.jpg" alt="" className="w-full h-full object-cover rounded-3xl" />
      </div>
    </div>
  );
};
