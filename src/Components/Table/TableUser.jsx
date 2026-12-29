import React, { useState } from "react";
import {
  Eye,
  Trash2,
  Copy,
  CheckCircle2,
  XCircle,
  Crown,
  UserRound,
} from "lucide-react";

import UsersData from "../../Data/TableUser";
import Pagination from "./Pagination";
import ModalSef from "../Modal/ModalUser";

function TableUser() {
  const pageSize = 8;

  const [currentPage, setCurrentPage] = useState(1);
  const [selectedUser, setSelectedUser] = useState(null);
  const [users, setUsers] = useState(UsersData);

  // حذف کاربر
  const handleDelete = (id) => {
    setUsers((prevUsers) => prevUsers.filter((user) => user.id !== id));

    if (selectedUser?.id === id) {
      setSelectedUser(null);
    }
  };

  // Pagination
  const totalPages = Math.ceil(users.length / pageSize);

  const safeCurrentPage = Math.min(currentPage, Math.max(1, totalPages));

  const startIndex = (safeCurrentPage - 1) * pageSize;
  const endIndex = startIndex + pageSize;

  const currentData = users.slice(startIndex, endIndex);

  return (
    <div
      dir="rtl"
      className="bg-[#171B30] rounded-2xl border border-[#292D45] p-5 mt-10 mb-15"
    >
      {/* Modal */}
      <ModalSef order={selectedUser} onClose={() => setSelectedUser(null)} />

      {/* عنوان جدول */}
      <div className="flex justify-between items-center mb-5">
        <p className="text-white font-bold text-2xl">کاربران</p>

        <button
          type="button"
          className="p-2 rounded-xl w-[140px] bg-gradient-to-l from-purple-700 to-purple-600 text-white shadow-lg shadow-purple-900/30"
        >
          مشاهده همه
        </button>
      </div>

      {/* Table Header */}
      <div className="overflow-x-auto">
        <div className="min-w-[1000px]">
          <div className="grid grid-cols-[1.3fr_1.6fr_1.3fr_1.1fr_1fr_1.2fr_1fr] text-gray-400 text-sm bg-[#1D2238] py-3 rounded-lg text-center">
            <p>کاربر</p>
            <p>ایمیل</p>
            <p>شماره موبایل</p>
            <p>نقش کاربر</p>
            <p>وضعیت</p>
            <p>تاریخ عضویت</p>
            <p>عملیات</p>
          </div>

          {/* Table Body */}
          {currentData.map((item) => {
            const StatusIcon = item.status === "فعال" ? CheckCircle2 : XCircle;

            const statusStyle =
              item.status === "فعال"
                ? "bg-emerald-500/15 text-emerald-400"
                : "bg-red-500/15 text-red-400";

            const RoleIcon = item.role === "مدیر" ? Crown : UserRound;

            const roleStyle =
              item.role === "مدیر"
                ? "bg-purple-500/15 text-purple-400"
                : "bg-blue-500/15 text-blue-400";

            return (
              <div
                key={item.id}
                className="grid grid-cols-[1.3fr_1.6fr_1.3fr_1.1fr_1fr_1.2fr_1fr] items-center text-white text-sm text-center py-4 border-b border-[#292D45] last:border-0"
              >
                {/* User */}
                <div className="flex items-center justify-center gap-2">
                  <span className="font-medium text-gray-200 whitespace-nowrap">
                    {item.name}
                  </span>
                </div>

                {/* Email */}
                <div className="flex items-center justify-center gap-2">
                  <span className="text-gray-300 text-xs">{item.email}</span>

                  <button
                    type="button"
                    title="کپی ایمیل"
                    onClick={() => navigator.clipboard.writeText(item.email)}
                    className="text-purple-500 hover:text-purple-300"
                  >
                    <Copy size={16} />
                  </button>
                </div>

                {/* Phone */}
                <div className="flex items-center justify-center gap-2">
                  <span className="text-gray-300">{item.phone}</span>

                  <button
                    type="button"
                    title="کپی شماره"
                    onClick={() => navigator.clipboard.writeText(item.phone)}
                    className="text-purple-500 hover:text-purple-300"
                  >
                    <Copy size={16} />
                  </button>
                </div>

                {/* Role */}
                <div className="flex justify-center">
                  <span
                    className={`inline-flex items-center gap-2 whitespace-nowrap rounded-full px-3 py-2 text-xs font-bold ${roleStyle}`}
                  >
                    <RoleIcon size={15} />
                    {item.role}
                  </span>
                </div>

                {/* Status */}
                <div className="flex justify-center">
                  <span
                    className={`inline-flex items-center gap-2 whitespace-nowrap rounded-full px-3 py-2 text-xs font-bold ${statusStyle}`}
                  >
                    <StatusIcon size={15} />
                    {item.status}
                  </span>
                </div>

                {/* Register Date */}
                <p className="text-gray-300">{item.date}</p>

                {/* Actions */}
                <div className="flex items-center justify-center gap-2">
                  <button
                    onClick={() => setSelectedUser(item)}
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
          {users.length === 0 && (
            <p className="text-gray-400 text-center py-8">
              اطلاعاتی برای نمایش وجود ندارد.
            </p>
          )}
        </div>
      </div>

      {/* Pagination */}
      {users.length > 0 && (
        <Pagination
          currentPage={safeCurrentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        />
      )}
    </div>
  );
}

export default TableUser;
