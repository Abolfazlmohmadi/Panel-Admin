import React, { useEffect } from "react";
import {
  X,
  Mail,
  Phone,
  CalendarDays,
  ShieldCheck,
  Crown,
  UserRound,
  CheckCircle2,
  XCircle,
  User,
} from "lucide-react";

function ModalSef({ order, onClose }) {
  useEffect(() => {
    if (!order) return;

    const handleEscape = (e) => {
      if (e.key === "Escape") onClose();
    };

    document.addEventListener("keydown", handleEscape);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "";
    };
  }, [order, onClose]);

  if (!order) return null;

  const isActive = order.status === "فعال";
  const RoleIcon = order.role === "مدیر" ? Crown : UserRound;
  const StatusIcon = isActive ? CheckCircle2 : XCircle;

  const infoItems = [
    {
      title: "آدرس ایمیل",
      value: order.email,
      icon: Mail,
    },
    {
      title: "شماره موبایل",
      value: order.phone,
      icon: Phone,
    },
    {
      title: "تاریخ عضویت",
      value: order.date,
      icon: CalendarDays,
    },
    {
      title: "شناسه کاربر",
      value: order.id,
      icon: ShieldCheck,
    },
  ];

  return (
    <div
      dir="rtl"
      onClick={onClose}
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#020617]/80 p-4 backdrop-blur-md animate-in fade-in duration-200"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-[500px] overflow-hidden rounded-2xl border border-[#303651] bg-[#171B30] shadow-2xl animate-in zoom-in-95 duration-200"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#292D45] px-6 py-5">
          <div>
            <h2 className="text-lg font-bold text-white">جزئیات کاربر</h2>
            <p className="mt-1 text-xs text-gray-500">
              اطلاعات کامل حساب کاربری
            </p>
          </div>

          <button
            onClick={onClose}
            className="rounded-xl border border-[#303651] bg-[#20263D] p-2 text-gray-400 transition hover:bg-red-500/15 hover:text-red-400"
          >
            <X size={20} />
          </button>
        </div>

        {/* Profile */}
        <div className="relative overflow-hidden px-6 py-8">
          <div className="absolute -top-20 left-1/2 h-48 w-48 -translate-x-1/2 rounded-full bg-purple-600/10 blur-3xl" />

          <div className="relative flex flex-col items-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-2xl border border-purple-500/30 bg-purple-500/10 text-purple-400">
              <User size={38} />
            </div>

            <h3 className="mt-4 text-xl font-bold text-white">{order.name}</h3>

            <p className="mt-1 text-sm text-gray-400">{order.email}</p>

            <div className="mt-4 flex items-center gap-2">
              <span
                className={`flex items-center gap-1.5 rounded-full px-3 py-2 text-xs font-bold ${
                  isActive
                    ? "bg-emerald-500/15 text-emerald-400"
                    : "bg-red-500/15 text-red-400"
                }`}
              >
                <StatusIcon size={15} />
                {order.status}
              </span>

              <span className="flex items-center gap-1.5 rounded-full bg-purple-500/15 px-3 py-2 text-xs font-bold text-purple-400">
                <RoleIcon size={15} />
                {order.role}
              </span>
            </div>
          </div>
        </div>

        {/* Information */}
        <div className="px-6 pb-6">
          <div className="mb-4 flex items-center gap-2">
            <span className="h-5 w-1 rounded-full bg-purple-500" />
            <h4 className="text-sm font-bold text-white">اطلاعات حساب</h4>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {infoItems.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={index}
                  className="rounded-xl border border-[#292D45] bg-[#1D2238] p-4 transition hover:border-purple-500/40"
                >
                  <div className="mb-3 flex items-center gap-2 text-gray-400">
                    <Icon size={17} className="text-purple-400" />
                    <span className="text-xs">{item.title}</span>
                  </div>

                  <p className="break-all text-sm font-semibold text-gray-200">
                    {item.value ?? "ثبت نشده"}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Footer */}
          <button
            onClick={onClose}
            className="mt-6 w-full rounded-xl bg-gradient-to-l from-purple-700 to-purple-600 py-3 text-sm font-bold text-white shadow-lg shadow-purple-900/20 transition hover:brightness-110 active:scale-[0.98]"
          >
            متوجه شدم
          </button>
        </div>
      </div>
    </div>
  );
}

export default ModalSef;
