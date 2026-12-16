import React from "react";
import { Home, ChevronLeft } from "lucide-react";

function HeNameBa({ name, Panel }) {
  return (
    <div dir="rtl" className="w-full">
      <div className="relative isolate overflow-hidden rounded-3xl border border-[#35305B] bg-gradient-to-l from-[#211B46] via-[#191A38] to-[#151A30] flex items-center justify-between px-6 sm:px-10 min-h-[175px] shadow-[0_12px_40px_rgba(0,0,0,0.18)]">
        {/* Background Lights */}
        <div className="absolute -left-20 -bottom-32 w-[380px] h-[300px] rounded-full bg-[#7C3AED]/30 blur-[100px] pointer-events-none" />

        <div className="absolute left-[35%] -top-40 w-[400px] h-[300px] rounded-full bg-[#4F46E5]/20 blur-[100px] pointer-events-none" />

        <div className="absolute right-0 top-0 w-[250px] h-full bg-gradient-to-l from-[#8B5CF6]/[0.06] to-transparent pointer-events-none" />

        {/* Decorative Grid */}
        <div
          className="absolute inset-0 opacity-[0.06] pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.3) 1px, transparent 1px)",
            backgroundSize: "35px 35px",
          }}
        />

        {/* Welcome Text */}
        <div className="relative z-10 py-7">
          <div className="flex items-center gap-2 mb-3">
            <span className="w-2 h-2 rounded-full bg-[#A78BFA] shadow-[0_0_12px_#A78BFA]" />

            <span className="text-xs font-medium text-[#C4B5FD] tracking-wide">
              پنل مدیریت نوین استور
            </span>
          </div>

          {/* Page Title */}
          <h2 className="text-xl sm:text-2xl font-extrabold text-white leading-relaxed">
            {name}
            <span className="inline-block mr-2">👋</span>
          </h2>

          {/* Breadcrumb */}
          <div className="mt-3 flex items-center gap-2 text-xs sm:text-sm">
            <div className="flex items-center gap-1.5 text-[#A78BFA]">
              <Home size={14} />
              <span className="font-medium">داشبورد</span>
            </div>

            <ChevronLeft size={14} className="text-[#64748B]" />

            <span className="text-white font-semibold">{Panel}</span>
          </div>

          {/* Decorative Lines */}
          <div className="mt-4 flex items-center gap-2">
            <div className="h-1 w-12 rounded-full bg-[#8B5CF6]" />
            <div className="h-1 w-5 rounded-full bg-[#8B5CF6]/40" />
            <div className="h-1 w-2 rounded-full bg-[#8B5CF6]/20" />
          </div>
        </div>

        {/* Illustration */}
        <div className="relative z-10 shrink-0 hidden sm:block">
          <div className="absolute inset-5 rounded-full bg-[#8B5CF6]/20 blur-3xl" />

          <svg
            width="320"
            height="165"
            viewBox="0 0 340 150"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="relative drop-shadow-[0_12px_18px_rgba(0,0,0,0.35)]"
          >
            <defs>
              <linearGradient id="bagGradNew" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#C4B5FD" />
                <stop offset="100%" stopColor="#7C3AED" />
              </linearGradient>

              <linearGradient id="cardGradNew" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#6366F1" />
                <stop offset="100%" stopColor="#312E81" />
              </linearGradient>

              <linearGradient id="laptopNew" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#33345F" />
                <stop offset="100%" stopColor="#191A35" />
              </linearGradient>
            </defs>

            {/* Laptop */}
            <g transform="rotate(-12 75 80)">
              <rect
                x="18"
                y="28"
                width="125"
                height="78"
                rx="10"
                fill="url(#laptopNew)"
                stroke="#7770B9"
                strokeOpacity=".5"
                strokeWidth="2"
              />

              <path
                d="M82 44 L62 72 L76 72 L72 94 L94 62 L80 62 Z"
                fill="#C4B5FD"
              />

              <path d="M10 106 L150 106 L162 118 L-2 118 Z" fill="#383967" />

              <rect
                x="-2"
                y="116"
                width="164"
                height="4"
                rx="2"
                fill="#7770B9"
              />
            </g>

            {/* Shopping Bag */}
            <g transform="translate(130 22)">
              <path
                d="M26 22 Q26 4 42 4 Q58 4 58 22"
                stroke="#DDD6FE"
                strokeWidth="3.5"
                fill="none"
                strokeLinecap="round"
              />

              <path
                d="M64 22 Q64 10 74 10 Q84 10 84 22"
                stroke="#DDD6FE"
                strokeWidth="3.5"
                fill="none"
                strokeLinecap="round"
              />

              <rect
                x="6"
                y="20"
                width="88"
                height="88"
                rx="14"
                fill="url(#bagGradNew)"
              />

              <rect
                x="12"
                y="26"
                width="16"
                height="76"
                rx="6"
                fill="white"
                opacity=".18"
              />

              <circle cx="50" cy="58" r="15" fill="white" opacity=".95" />

              <path d="M43 54 L50 47 L57 54 L57 61 L43 61 Z" fill="#6D28D9" />

              <rect x="47" y="50" width="6" height="11" rx="1" fill="#6D28D9" />
            </g>

            {/* Analytics Card */}
            <g transform="translate(232 55)">
              <rect
                x="0"
                y="0"
                width="76"
                height="60"
                rx="12"
                fill="url(#cardGradNew)"
              />

              <rect
                x="0"
                y="0"
                width="76"
                height="60"
                rx="12"
                fill="white"
                opacity=".07"
              />

              <rect
                x="14"
                y="36"
                width="11"
                height="14"
                rx="2.5"
                fill="white"
              />

              <rect
                x="33"
                y="26"
                width="11"
                height="24"
                rx="2.5"
                fill="white"
              />

              <rect
                x="52"
                y="16"
                width="11"
                height="34"
                rx="2.5"
                fill="white"
              />
            </g>

            {/* Decorative Sparkles */}
            <circle cx="205" cy="25" r="4" fill="#C4B5FD" />
            <circle cx="310" cy="30" r="2.5" fill="#A78BFA" />
            <circle cx="190" cy="125" r="3" fill="#818CF8" />
          </svg>
        </div>

        {/* Bottom Highlight */}
        <div className="absolute bottom-0 right-0 left-0 h-px bg-gradient-to-l from-transparent via-[#A78BFA]/50 to-transparent" />
      </div>
    </div>
  );
}

export default HeNameBa;
