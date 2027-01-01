import { useState } from "react";
import { SlidersHorizontal, Wrench, Package } from "lucide-react";

function PanelEndTo() {
  const [maintenance, setMaintenance] = useState(false);
  const [outOfStock, setOutOfStock] = useState(true);

  const Switch = ({ value, onChange }) => (
    <button
      type="button"
      role="switch"
      aria-checked={value}
      onClick={() => onChange(!value)}
      className={`w-12 h-6 rounded-full p-1 flex transition-colors ${
        value ? "bg-[#713CF5] justify-end" : "bg-[#343449] justify-start"
      }`}
    >
      <span className="w-4 h-4 bg-white rounded-full" />
    </button>
  );

  return (
    <div
      dir="rtl"
      className="bg-[#171729] border border-[#303047] rounded w-full p-5 text-white"
    >
      <h3 className="flex items-center gap-3 font-bold mb-6">
        <SlidersHorizontal size={24} className="text-[#8B5CF6]" />
        تنظیمات دیگر
      </h3>

      <div className="space-y-5">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Wrench size={20} className="text-[#9B8ACF]" />
            <span className="text-sm">فعال‌سازی حالت تعمیرات سایت</span>
          </div>

          <Switch value={maintenance} onChange={setMaintenance} />
        </div>

        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Package size={20} className="text-[#9B8ACF]" />
            <span className="text-sm">نمایش محصولات ناموجود</span>
          </div>

          <Switch value={outOfStock} onChange={setOutOfStock} />
        </div>
      </div>
    </div>
  );
}

export default PanelEndTo;
