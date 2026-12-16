import React from "react";
import AmarWeb from "../../Data/AmarWeb";

function HeadSerch() {
  const colors = {
    purple: {
      percent: "text-purple-400",
      percentBg: "bg-purple-500/15",
      iconBg: "bg-purple-500/15",
      icon: "text-purple-400",
      glow: "rgba(168,85,247,0.12)",
    },
    green: {
      percent: "text-green-400",
      percentBg: "bg-green-500/15",
      iconBg: "bg-green-500/15",
      icon: "text-green-400",
      glow: "rgba(34,197,94,0.12)",
    },
    orange: {
      percent: "text-orange-400",
      percentBg: "bg-orange-500/15",
      iconBg: "bg-orange-500/15",
      icon: "text-orange-400",
      glow: "rgba(249,115,22,0.12)",
    },
    blue: {
      percent: "text-blue-400",
      percentBg: "bg-blue-500/15",
      iconBg: "bg-blue-500/15",
      icon: "text-blue-400",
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
        const color = colors[item.color] || colors.purple;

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

            {/* درصد و آیکون */}
            <div className="relative flex items-center justify-between">
              <div className={`${color.percentBg} rounded-lg px-3 py-1.5`}>
                <p className={`${color.percent} text-sm font-semibold`}>
                  {item.percent}
                </p>
              </div>

              <div
                className={`${color.iconBg} ${color.icon} flex h-14 w-14 items-center justify-center rounded-2xl`}
              >
                <Icon size={27} strokeWidth={2.3} />
              </div>
            </div>

            {/* عنوان و مقدار */}
            <div className="relative mt-5 text-right">
              <h2 className="text-gray-400 text-sm font-medium">
                {item.title}
              </h2>

              <p className="mt-2 text-white text-1xl font-bold">{item.value}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default HeadSerch;
