import { useState } from "react";
import { CreditCard, Wallet, Banknote } from "lucide-react";

function PanelCenterTo() {
  const [gateway, setGateway] = useState("zarinpal");
  const [cash, setCash] = useState(true);
  const [card, setCard] = useState(true);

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
      className="bg-[#171729] border w-full border-[#303047] rounded p-5 text-white"
    >
      <h3 className="flex items-center gap-3 font-bold mb-6">
        <CreditCard size={24} className="text-[#8B5CF6]" />
        تنظیمات پرداخت
      </h3>

      <div className="space-y-4">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Wallet size={20} className="text-[#9B8ACF]" />
            <span className="text-sm">درگاه پرداخت پیش‌فرض</span>
          </div>

          <select
            value={gateway}
            onChange={(e) => setGateway(e.target.value)}
            className="w-[180px] bg-[#141423] border border-[#303047] rounded-lg px-3 py-2 text-sm text-white outline-none focus:border-[#8B5CF6]"
          >
            <option value="zarinpal">زرین‌پال</option>
            <option value="idpay">آیدی‌پی</option>
            <option value="nextpay">نکست‌پی</option>
            <option value="none">بدون درگاه</option>
          </select>
        </div>

        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Banknote size={20} className="text-[#9B8ACF]" />
            <span className="text-sm">پرداخت در محل فعال باشد</span>
          </div>
          <Switch value={cash} onChange={setCash} />
        </div>

        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <CreditCard size={20} className="text-[#9B8ACF]" />
            <span className="text-sm">پرداخت با کارت به کارت</span>
          </div>
          <Switch value={card} onChange={setCard} />
        </div>
      </div>
    </div>
  );
}

export default PanelCenterTo;
