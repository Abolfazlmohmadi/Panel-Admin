import React, { useState } from "react";
import {
  Eye,
  Trash2,
  Copy,
  CheckCircle2,
  Truck,
  Clock3,
  XCircle,
} from "lucide-react";

import OrdersData from "../../Data/DataSef";
import Pagination from "./Pagination";
import ModalSef from "../Modal/ModalSef";

function TableSef() {
  const pageSize = 5;

  const [currentPage, setCurrentPage] = useState(1);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [orders, setOrders] = useState(OrdersData);

  // حذف سفارش
  const handleDelete = (id) => {
    setOrders((prevOrders) => prevOrders.filter((order) => order.id !== id));

    if (selectedOrder?.id === id) {
      setSelectedOrder(null);
    }
  };

  // Pagination
  const totalPages = Math.ceil(orders.length / pageSize);

  const safeCurrentPage = Math.min(currentPage, Math.max(1, totalPages));

  const startIndex = (safeCurrentPage - 1) * pageSize;
  const endIndex = startIndex + pageSize;

  const currentData = orders.slice(startIndex, endIndex);

  return (
    <div
      dir="rtl"
      className="bg-[#171B30] rounded-2xl border border-[#292D45] p-5 mt-10 mb-15"
    >
      {/* Modal */}
      <ModalSef order={selectedOrder} onClose={() => setSelectedOrder(null)} />

      {/* عنوان جدول */}
      <div className="flex justify-between items-center mb-5">
        <p className="text-white font-bold text-2xl">سفارش ها</p>

        <button
          type="button"
          className="p-2 rounded-xl w-[140px] bg-gradient-to-l from-purple-700 to-purple-600 text-white shadow-lg shadow-purple-900/30"
        >
          مشاهده همه
        </button>
      </div>

      {/* Table Header */}
      <div className="grid grid-cols-[1.1fr_1.3fr_1.5fr_1.3fr_1.2fr_1.4fr_1.2fr] text-gray-400 text-sm bg-[#1D2238] py-3 rounded-lg text-center">
        <p>شناسه سفارش</p>
        <p>مشتری</p>
        <p>تاریخ سفارش</p>
        <p>مبلغ کل</p>
        <p>وضعیت</p>
        <p>روش پرداخت</p>
        <p>عملیات</p>
      </div>

      {/* Table Body */}
      {currentData.map((item) => {
        const StatusIcon =
          item.status === "تکمیل شده"
            ? CheckCircle2
            : item.status === "در حال ارسال"
              ? Truck
              : item.status === "در انتظار پرداخت"
                ? Clock3
                : XCircle;

        const statusStyle =
          item.status === "تکمیل شده"
            ? "bg-emerald-500/15 text-emerald-400"
            : item.status === "در حال ارسال"
              ? "bg-blue-500/15 text-blue-400"
              : item.status === "در انتظار پرداخت"
                ? "bg-amber-500/15 text-amber-400"
                : "bg-red-500/15 text-red-400";

        return (
          <div
            key={item.id}
            className="grid grid-cols-[1.1fr_1.3fr_1.5fr_1.3fr_1.2fr_1.4fr_1.2fr] items-center text-white text-sm text-center py-4 border-b border-[#292D45] last:border-0"
          >
            {/* Order ID */}
            <div className="flex items-center justify-center gap-2">
              <span className="font-medium text-gray-200">#{item.orderId}</span>

              <button
                type="button"
                title="کپی شناسه"
                onClick={() => navigator.clipboard.writeText(item.orderId)}
                className="text-purple-500 hover:text-purple-300"
              >
                <Copy size={17} />
              </button>
            </div>

            {/* Customer */}
            <div className="flex items-center justify-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-purple-500/30 bg-gradient-to-br from-purple-600 to-indigo-700 text-sm font-bold text-white">
                {item.customerName.slice(0, 1)}
              </div>

              <span className="font-medium text-gray-200">
                {item.customerName}
              </span>
            </div>

            {/* Order Date */}
            <p className="text-gray-300">{item.orderDate}</p>

            {/* Amount */}
            <p className="whitespace-nowrap text-gray-200">
              {item.totalAmount.toLocaleString("fa-IR")} تومان
            </p>

            {/* Status */}
            <div className="flex justify-center">
              <span
                className={`inline-flex items-center gap-2 whitespace-nowrap rounded-full px-3 py-2 text-xs font-bold ${statusStyle}`}
              >
                <StatusIcon size={15} />
                {item.status}
              </span>
            </div>

            {/* Payment Method */}
            <p className="text-gray-300">{item.paymentMethod}</p>

            {/* Actions */}
            <div className="flex items-center justify-center gap-2">
              <button
                onClick={() => setSelectedOrder(item)}
                type="button"
                title="مشاهده"
                className="rounded-xl bg-purple-600/20 p-2.5 text-purple-400 transition hover:bg-purple-600/40"
              >
                <Eye size={18} />
              </button>

              <button
                type="button"
                title="حذف"
                onClick={() => handleDelete(item.id)}
                className="rounded-xl bg-red-500/15 p-2.5 text-red-400 transition hover:bg-red-500/30"
              >
                <Trash2 size={19} />
              </button>
            </div>
          </div>
        );
      })}

      {/* اطلاعات خالی */}
      {orders.length === 0 && (
        <p className="text-gray-400 text-center py-8">
          اطلاعاتی برای نمایش وجود ندارد.
        </p>
      )}

      {/* Pagination */}
      {orders.length > 0 && (
        <Pagination
          currentPage={safeCurrentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        />
      )}
    </div>
  );
}

export default TableSef;
