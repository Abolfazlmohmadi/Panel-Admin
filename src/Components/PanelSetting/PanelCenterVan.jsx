import { useState } from "react";
import { Bell, ShoppingCart, Mail, Gift } from "lucide-react";

function PanelCenterVan() {
  const [settings, setSettings] = useState({
    orders: true,
    email: true,
    offers: true,
  });

  const toggle = (key) => {
    setSettings((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const items = [
    {
      key: "orders",
      title: "فعال‌سازی اعلان‌های جدید سفارش",
      Icon: ShoppingCart,
    },
    { key: "email", title: "ارسال ایمیل به کاربران", Icon: Mail },
    { key: "offers", title: "اعلان تخفیف‌ها و پیشنهاد ویژه", Icon: Gift },
  ];

  return (
    <div
      dir="rtl"
      className="bg-[#171729] border border-[#303047] w-full rounded p-5 text-white"
    >
      <h3 className="flex items-center gap-3 font-bold mb-6">
        <Bell size={24} className="text-[#8B5CF6]" />
        تنظیمات اعلان‌ها
      </h3>

      <div className="space-y-4">
        {items.map(({ key, title, Icon }) => (
          <div key={key} className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <Icon size={20} className="text-[#9B8ACF]" />
              <span className="text-sm">{title}</span>
            </div>

            <button
              type="button"
              role="switch"
              aria-checked={settings[key]}
              onClick={() => toggle(key)}
              className={`w-12 h-6 rounded-full p-1 flex transition-colors ${
                settings[key]
                  ? "bg-[#713CF5] justify-end"
                  : "bg-[#343449] justify-start"
              }`}
            >
              <span className="w-4 h-4 bg-white rounded-full" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default PanelCenterVan;
