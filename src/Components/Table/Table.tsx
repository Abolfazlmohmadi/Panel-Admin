
import React, { useState } from "react";
import type { ReactNode, Key } from "react";
import Pagination from "./Pagination";

type Column<T> = {
  header: string;
  render: (item: T) => ReactNode;
};

type TableProps<T> = {
  title: string;
  data: T[];
  columns: Column<T>[];
  getRowKey: (item: T) => Key;
  showViewAll?: boolean;
  pageSize?: number;
};

function Table<T,>({
  title,
  data,
  columns,
  getRowKey,
  showViewAll = true,
  pageSize = 5,
}: TableProps<T>) {

  // شماره صفحه فعلی
  const [currentPage, setCurrentPage] = useState(1);

  // تعداد کل صفحات
  const totalPages = Math.ceil(data.length / pageSize);

  // جلوگیری از قرار گرفتن در صفحه نامعتبر
  const safeCurrentPage = Math.min(
    currentPage,
    Math.max(1, totalPages)
  );

  // شروع و پایان اطلاعات هر صفحه
  const startIndex = (safeCurrentPage - 1) * pageSize;
  const endIndex = startIndex + pageSize;

  // اطلاعاتی که باید در صفحه فعلی نمایش داده شوند
  const currentData = data.slice(startIndex, endIndex);

  const gridStyle = {
    gridTemplateColumns: `repeat(${columns.length}, minmax(0, 1fr))`,
  };

  return (
    <div
      dir="rtl"
      className="bg-[#171B30] rounded-2xl border border-[#292D45] p-5 mt-10 mb-15"
    >
      {/* عنوان جدول */}
      <div className="flex justify-between items-center mb-5">
        <p className="text-white font-bold text-2xl">
          {title}
        </p>

        {showViewAll && (
          <button
            type="button"
            className="p-2 rounded-xl w-[140px] bg-gradient-to-l from-purple-700 to-purple-600 text-white shadow-lg shadow-purple-900/30"
          >
            مشاهده همه
          </button>
        )}
      </div>

      {/* عنوان ستون‌ها */}
      <div
        style={gridStyle}
        className="grid text-gray-400 text-sm bg-[#1D2238] py-3 rounded-lg text-center"
      >
        {columns.map((column, index) => (
          <p key={index}>{column.header}</p>
        ))}
      </div>

      {/* اطلاعات جدول */}
      {currentData.map((item) => (
        <div
          key={getRowKey(item)}
          style={gridStyle}
          className="grid items-center text-white text-sm text-center py-4 border-b border-[#292D45] last:border-0"
        >
          {columns.map((column, index) => (
            <div key={index}>
              {column.render(item)}
            </div>
          ))}
        </div>
      ))}

      {/* اطلاعات خالی */}
      {data.length === 0 && (
        <p className="text-gray-400 text-center py-8">
          اطلاعاتی برای نمایش وجود ندارد.
        </p>
      )}

      {/* Pagination */}
      <Pagination
        currentPage={safeCurrentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
      />

    </div>
  );
}

export default Table;
