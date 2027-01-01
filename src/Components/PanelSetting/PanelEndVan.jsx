import { useState } from "react";
import { Palette, Moon, Image } from "lucide-react";

function PanelEndVan() {
  const [color, setColor] = useState("#713CF5");
  const [mode, setMode] = useState("dark");
  const [showLogo, setShowLogo] = useState(true);

  const colors = [
    "#713CF5",
    "#3268E8",
    "#16A58B",
    "#F18A4E",
    "#DF456A",
    "#D946A0",
    "#555570",
  ];

  return (
    <div
      dir="rtl"
      className="bg-[#171729] border border-[#303047] rounded w-full p-5 text-white"
    >
      <h3 className="flex items-center gap-3 font-bold mb-6">
        <Palette size={24} className="text-[#8B5CF6]" />
        تنظیمات ظاهر و قالب
      </h3>

      <div className="space-y-5">
        <div className="flex items-center justify-between gap-3">
          <span className="text-sm">رنگ اصلی سایت</span>

          <div className="flex items-center gap-3">
            {colors.map((item) => (
              <button
                key={item}
                type="button"
                aria-label={`انتخاب رنگ ${item}`}
                onClick={() => setColor(item)}
                style={{ backgroundColor: item }}
                className={`w-7 h-7 rounded-full transition-all ${
                  color === item
                    ? "ring-2 ring-white ring-offset-2 ring-offset-[#171729] scale-110"
                    : "hover:scale-110"
                }`}
              />
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Moon size={19} className="text-[#9B8ACF]" />
            <span className="text-sm">حالت نمایش</span>
          </div>

          <select
            value={mode}
            onChange={(e) => setMode(e.target.value)}
            className="w-[180px] bg-[#141423] border border-[#303047] rounded-lg px-3 py-2 text-sm text-white outline-none focus:border-[#8B5CF6]"
          >
            <option value="dark">حالت تیره</option>
            <option value="light">حالت روشن</option>
            <option value="system">حالت سیستم</option>
          </select>
        </div>

        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Image size={19} className="text-[#9B8ACF]" />
            <span className="text-sm">نمایش لوگو در هدر</span>
          </div>

          <button
            type="button"
            role="switch"
            aria-checked={showLogo}
            onClick={() => setShowLogo(!showLogo)}
            className={`w-12 h-6 rounded-full p-1 flex transition-colors ${
              showLogo
                ? "bg-[#713CF5] justify-end"
                : "bg-[#343449] justify-start"
            }`}
          >
            <span className="w-4 h-4 bg-white rounded-full" />
          </button>
        </div>
      </div>
    </div>
  );
}

export default PanelEndVan;
