
import React from "react";
import AmarWeb from "../../Data/DataSecend";

type ColorType = "purple" | "green" | "orange" | "blue";

function HeadSeSecend() {
  const colors = {
    purple: {
      iconBg: "bg-purple-500/15",
      icon: "text-purple-400",
      line: "#a855f7",
      glow: "rgba(168,85,247,0.12)",
    },
    green: {
      iconBg: "bg-green-500/15",
      icon: "text-green-400",
      line: "#22c55e",
      glow: "rgba(34,197,94,0.12)",
    },
    orange: {
      iconBg: "bg-orange-500/15",
      icon: "text-orange-400",
      line: "#f97316",
      glow: "rgba(249,115,22,0.12)",
    },
    blue: {
      iconBg: "bg-blue-500/15",
      icon: "text-blue-400",
      line: "#3b82f6",
      glow: "rgba(59,130,246,0.12)",
    },
  };

  return (
    <div
      dir="rtl"
      className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mt-6"
    >
      {AmarWeb.map((item) => {
        const Icon = item.icon;
        const color = colors[item.color as ColorType] || colors.purple;

        const maxValue = Math.max(...item.chart);
        const minValue = Math.min(...item.chart);
        const range = maxValue - minValue || 1;

        const points = item.chart
          .map((value, index) => {
            const x = (index / (item.chart.length - 1)) * 300;
            const y = 45 - ((value - minValue) / range) * 30;

            return `${x},${y}`;
          })
          .join(" ");

        return (
          <div
            key={item.id}
            className="relative overflow-hidden rounded-2xl border border-[#292D45] bg-[#151A2E] p-5 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:border-[#45405F]"
          >
            {/* نور پس زمینه */}
            <div
              className="absolute -top-10 -right-10 h-32 w-32 rounded-full blur-3xl pointer-events-none"
              style={{ backgroundColor: color.glow }}
            />

            {/* اطلاعات کارت */}
            <div className="relative flex items-center justify-between gap-3">

              {/* آیکون */}
              <div
                className={`${color.iconBg} ${color.icon} flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl`}
              >
                <Icon size={28} strokeWidth={2.3} />
              </div>

              {/* عنوان و مقدار */}
              <div className="flex-1 text-right">
                <h2 className="text-gray-400 text-sm font-medium">
                  {item.title}
                </h2>

                <p className="mt-2 text-white text-xl font-bold tracking-wide">
                  {item.value}
                </p>
              </div>
            </div>

            {/* نمودار */}
            <div className="relative mt-5 border-t border-[#292D45]/70 pt-3">
              <svg
                viewBox="0 0 300 55"
                className="h-12 w-full overflow-visible"
                preserveAspectRatio="none"
              >
                <polyline
                  points={points}
                  fill="none"
                  stroke={color.line}
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {item.chart.map((value, index) => {
                  const x =
                    (index / (item.chart.length - 1)) * 300;

                  const y =
                    45 - ((value - minValue) / range) * 30;

                  return (
                    <circle
                      key={index}
                      cx={x}
                      cy={y}
                      r="2.5"
                      fill={color.line}
                    />
                  );
                })}
              </svg>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default HeadSeSecend;
