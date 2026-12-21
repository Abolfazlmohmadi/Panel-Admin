
import React from "react";
import {
  X,
  ShoppingBag,
  UserRound,
  CalendarDays,
  CreditCard,
  Wallet,
  CheckCircle2,
  Clock3,
  Truck,
  PackageCheck,
  Package,
  Hash,
} from "lucide-react";

export type Order = {
  id: number;
  orderId: string;
  customerName: string;
  orderDate: string;
  totalAmount: number;
  status: string;
  paymentMethod: string;
};

type OrderDetailsModalProps = {
  order: Order | null;
  onClose: () => void;
};

function ModalSef({
  order,
  onClose,
}: OrderDetailsModalProps) {
  if (!order) return null;

  const formatPrice = (price: number) =>
    new Intl.NumberFormat("fa-IR").format(price);

  // وضعیت سفارش
  const statusStyles: Record<
    string,
    {
      color: string;
      bg: string;
      icon: React.ReactNode;
    }
  > = {
    "تکمیل شده": {
      color: "text-emerald-400",
      bg: "bg-emerald-500/15",
      icon: <CheckCircle2 size={17} />,
    },

    "در حال ارسال": {
      color: "text-blue-400",
      bg: "bg-blue-500/15",
      icon: <Truck size={17} />,
    },

    "در انتظار پرداخت": {
      color: "text-amber-400",
      bg: "bg-amber-500/15",
      icon: <Clock3 size={17} />,
    },

    "لغو شده": {
      color: "text-red-400",
      bg: "bg-red-500/15",
      icon: <X size={17} />,
    },
  };

  const currentStatus = statusStyles[order.status] || {
    color: "text-gray-400",
    bg: "bg-gray-500/15",
    icon: <Package size={17} />,
  };

  // مراحل سفارش
  const steps = [
    {
      title: "ثبت سفارش",
      icon: <ShoppingBag size={18} />,
    },
    {
      title: "پرداخت",
      icon: <CreditCard size={18} />,
    },
    {
      title: "آماده‌سازی",
      icon: <Package size={18} />,
    },
    {
      title: "ارسال سفارش",
      icon: <Truck size={18} />,
    },
    {
      title: "تکمیل سفارش",
      icon: <PackageCheck size={18} />,
    },
  ];

  // تعداد مراحل تکمیل شده
  const completedSteps: Record<string, number> = {
    "تکمیل شده": 5,
    "در حال ارسال": 4,
    "در انتظار پرداخت": 1,
    "لغو شده": 0,
  };

  const progress = completedSteps[order.status] ?? 0;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
      dir="rtl"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-6xl max-h-[92vh] overflow-y-auto rounded-2xl border border-[#343064] bg-[#0d1224] shadow-[0_0_60px_rgba(91,33,182,0.15)] animate-in fade-in zoom-in-95 duration-200"
      >

        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#252b45] px-6 py-5">

          <div className="flex items-center gap-3">

            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-purple-600/15 text-purple-500">
              <ShoppingBag size={25} />
            </div>

            <div>
              <h2 className="text-xl font-bold text-white">
                جزئیات سفارش
              </h2>

              <p className="mt-1 text-xs text-gray-400">
                اطلاعات کامل سفارش مشتری
              </p>
            </div>

          </div>

          <button
            onClick={onClose}
            className="rounded-xl border border-[#303650] bg-[#171d33] p-2.5 text-gray-400 transition hover:border-purple-500 hover:bg-purple-600/15 hover:text-white"
          >
            <X size={21} />
          </button>

        </div>

        {/* Content */}
        <div className="grid grid-cols-1 gap-5 p-5 lg:grid-cols-[310px_1fr]">

          {/* Right Information */}
          <div className="order-2 space-y-5 lg:order-1">

            {/* Order Card */}
            <div className="rounded-2xl border border-purple-500/20 bg-gradient-to-br from-purple-900/60 to-[#17152f] p-6 text-center">

              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border border-purple-500/40 bg-purple-600/20 text-purple-400">
                <ShoppingBag size={38} />
              </div>

              <h3 className="mt-4 text-2xl font-bold text-white">
                {order.orderId}
              </h3>

              <p className="mt-2 text-sm text-purple-300">
                شماره سفارش
              </p>

            </div>

            {/* Summary */}
            <div className="rounded-2xl border border-[#252b45] bg-[#141a30] p-5">

              <div className="space-y-5">

                {/* Customer */}
                <div className="flex items-center justify-between gap-3">

                  <div className="flex items-center gap-2 text-sm text-gray-400">
                    <UserRound size={17} className="text-purple-400" />
                    مشتری
                  </div>

                  <span className="text-sm font-medium text-white">
                    {order.customerName}
                  </span>

                </div>

                <div className="h-px bg-[#252b45]" />

                {/* Date */}
                <div className="flex items-center justify-between gap-3">

                  <div className="flex items-center gap-2 text-sm text-gray-400">
                    <CalendarDays size={17} className="text-purple-400" />
                    تاریخ سفارش
                  </div>

                  <span className="text-sm text-white">
                    {order.orderDate}
                  </span>

                </div>

                <div className="h-px bg-[#252b45]" />

                {/* Payment */}
                <div className="flex items-center justify-between gap-3">

                  <div className="flex items-center gap-2 text-sm text-gray-400">
                    <CreditCard size={17} className="text-purple-400" />
                    روش پرداخت
                  </div>

                  <span className="text-sm text-white">
                    {order.paymentMethod}
                  </span>

                </div>

                <div className="h-px bg-[#252b45]" />

                {/* Amount */}
                <div className="flex items-center justify-between gap-3">

                  <div className="flex items-center gap-2 text-sm text-gray-400">
                    <Wallet size={17} className="text-purple-400" />
                    مبلغ کل
                  </div>

                  <span className="text-base font-bold text-purple-400">
                    {formatPrice(order.totalAmount)} تومان
                  </span>

                </div>

                <div className="h-px bg-[#252b45]" />

                {/* Status */}
                <div className="flex items-center justify-between gap-3">

                  <span className="text-sm text-gray-400">
                    وضعیت سفارش
                  </span>

                  <span
                    className={`flex items-center gap-2 rounded-full px-3 py-2 text-xs font-semibold ${currentStatus.bg} ${currentStatus.color}`}
                  >
                    {currentStatus.icon}
                    {order.status}
                  </span>

                </div>

              </div>

            </div>

          </div>

          {/* Left Information */}
          <div className="order-1 space-y-5 lg:order-2">

            {/* Order Details */}
            <div className="overflow-hidden rounded-2xl border border-[#252b45] bg-[#141a30]">

              <div className="flex items-center gap-3 border-b border-[#252b45] bg-[#191f39] px-5 py-4">

                <Hash size={21} className="text-purple-400" />

                <h3 className="font-bold text-white">
                  اطلاعات سفارش
                </h3>

              </div>

              <div className="grid grid-cols-1 gap-4 p-5 sm:grid-cols-2">

                <div className="rounded-xl border border-[#292f4b] bg-[#101629] p-4">

                  <p className="text-xs text-gray-400">
                    شناسه سفارش
                  </p>

                  <p className="mt-3 font-semibold text-white">
                    {order.orderId}
                  </p>

                </div>

                <div className="rounded-xl border border-[#292f4b] bg-[#101629] p-4">

                  <p className="text-xs text-gray-400">
                    نام مشتری
                  </p>

                  <p className="mt-3 font-semibold text-white">
                    {order.customerName}
                  </p>

                </div>

                <div className="rounded-xl border border-[#292f4b] bg-[#101629] p-4">

                  <p className="text-xs text-gray-400">
                    تاریخ ثبت سفارش
                  </p>

                  <p className="mt-3 font-semibold text-white">
                    {order.orderDate}
                  </p>

                </div>

                <div className="rounded-xl border border-[#292f4b] bg-[#101629] p-4">

                  <p className="text-xs text-gray-400">
                    شیوه پرداخت
                  </p>

                  <p className="mt-3 font-semibold text-white">
                    {order.paymentMethod}
                  </p>

                </div>

              </div>

            </div>

            {/* Tracking */}
            <div className="rounded-2xl border border-[#252b45] bg-[#141a30] p-5">

              <div className="mb-7 flex items-center gap-3">

                <Clock3 size={22} className="text-purple-400" />

                <h3 className="font-bold text-white">
                  مراحل سفارش
                </h3>

              </div>

              {/* Horizontal Steps */}
              <div className="flex items-start justify-between gap-2">

                {steps.map((step, index) => {

                  const completed = index < progress;
                  const isCurrent = index === progress - 1;

                  return (
                    <React.Fragment key={step.title}>

                      {/* Step */}
                      <div className="flex min-w-0 flex-1 flex-col items-center gap-3">

                        <div
                          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 transition ${
                            completed
                              ? "border-purple-500 bg-purple-600 text-white"
                              : "border-[#303650] bg-[#1b223b] text-gray-500"
                          }`}
                        >

                          {completed ? (
                            <CheckCircle2 size={20} />
                          ) : (
                            step.icon
                          )}

                        </div>

                        <div className="text-center">

                          <p
                            className={`text-xs font-medium leading-5 ${
                              completed
                                ? "text-white"
                                : "text-gray-500"
                            }`}
                          >
                            {step.title}
                          </p>

                          {isCurrent && (
                            <span className="mt-1 block text-[10px] text-purple-400">
                              وضعیت فعلی
                            </span>
                          )}

                        </div>

                      </div>

                      {/* Connector */}
                      {index !== steps.length - 1 && (
                        <div
                          className={`mt-5 h-0.5 min-w-3 flex-1 rounded-full ${
                            index < progress - 1
                              ? "bg-purple-500"
                              : "bg-[#303650]"
                          }`}
                        />
                      )}

                    </React.Fragment>
                  );

                })}

              </div>

              {/* Cancel Message */}
              {order.status === "لغو شده" && (
                <div className="mt-5 rounded-xl border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-400">
                  این سفارش لغو شده است.
                </div>
              )}

            </div>

          </div>

        </div>

      </div>
    </div>
  );
}

export default ModalSef;
