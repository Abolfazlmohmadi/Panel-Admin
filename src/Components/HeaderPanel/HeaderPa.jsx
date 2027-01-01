import React from "react";
import { Search, Bell, Sun, ChevronDown } from "lucide-react";
import img from "../../Image/images.webp";
import { Toaster } from "sonner";
import DevToast from "../../Components/DevToast/DevToast";

function HeaderPa() {
  return (
    <>
      <Toaster
        position="top-right"
        theme="dark"
        closeButton={false}
        richColors={false}
      />
      <header
        dir="rtl"
        className="w-full flex flex-col sm:flex-row justify-between items-center gap-4 mt-5 mb-7"
      >
        {/* Search */}
        <div className="relative w-full sm:w-[420px] group">
          <Search
            size={20}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-[#94A3B8] group-focus-within:text-[#A78BFA] transition-colors"
          />

          <input
            type="text"
            placeholder="جستجو در بخش‌ها ..."
            className="w-full h-12 bg-gradient-to-l from-[#171C33] to-[#151A2E] text-[#F8FAFC] placeholder:text-[#64748B] border border-[#252B45] rounded-2xl pr-12 pl-4 outline-none transition-all duration-300 hover:border-[#49416F] focus:border-[#8B5CF6] focus:shadow-[0_0_20px_rgba(139,92,246,0.10)]"
          />
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3">
          {/* Theme */}
          <button
            type="button"
            title="تغییر حالت نمایش"
            className="w-11 h-11 flex items-center justify-center rounded-xl bg-[#171C33] border border-[#252B45] text-[#A78BFA] hover:bg-[#24203D] hover:border-[#7C3AED] hover:rotate-12 transition-all duration-300"
            onClick={DevToast}
          >
            <Sun size={20} />
          </button>

          {/* Notifications */}
          <button
            type="button"
            title="اعلان‌ها"
            className="relative w-11 h-11 flex items-center justify-center rounded-xl bg-[#171C33] border border-[#252B45] text-[#A78BFA] hover:bg-[#24203D] hover:border-[#7C3AED] transition-all duration-300"
          >
            <Bell size={20} />

            <span className="absolute -top-2 -left-2 min-w-5 h-5 flex items-center justify-center rounded-full bg-rose-500 text-white text-[10px] font-bold px-1 shadow-lg shadow-rose-500/20">
              3
            </span>
          </button>

          {/* Divider */}
          <div className="h-9 w-px bg-gradient-to-b from-transparent via-[#3A3F5C] to-transparent mx-2" />

          {/* Profile */}
          <button
            type="button"
            className="flex items-center gap-3 p-3 rounded-2xl border border-transparent"
          >
            <img
              src={img}
              alt="تصویر پروفایل"
              className="w-11 h-11 rounded-xl object-cover border-2 border-[#7C3AED] shadow-[0_0_12px_rgba(124,58,237,0.20)]"
            />

            <div className="text-right">
              <p className="text-sm font-bold text-[#F8FAFC]">علی</p>
              <p className="text-xs text-[#94A3B8] mt-1">مدیر سیستم</p>
            </div>
          </button>
        </div>
      </header>
    </>
  );
}

export default HeaderPa;
