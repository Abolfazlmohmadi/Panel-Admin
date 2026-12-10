
import React, { useState } from 'react'

type Product = {
  id: number;
  productName: string;
  stock: number;
  category: string;
  price: number;
};

function Table({
  data,
  onDelete
}: {
  data: Product[];
  onDelete: (id: number) => void;
}) {

  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 5;

  // تعداد کل صفحات
  const totalPages = Math.ceil(data.length / itemsPerPage);

  // جلوگیری از خارج شدن شماره صفحه از محدوده
  const safeCurrentPage = Math.min(
    Math.max(currentPage, 1),
    Math.max(totalPages, 1)
  );

  // محاسبه اندیس شروع
  const startIndex = (safeCurrentPage - 1) * itemsPerPage;

  // محصولات صفحه فعلی
  const currentItems = data.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  // ساخت شماره صفحات
  const pageNumbers: number[] = [];

  for (let i = 1; i <= totalPages; i++) {
    if (
      i === 1 ||
      i === totalPages ||
      (i >= safeCurrentPage - 1 && i <= safeCurrentPage + 1)
    ) {
      pageNumbers.push(i);
    }
  }



  return (
    <div
      dir="rtl"
      className="bg-[#171B30] rounded-2xl border border-[#292D45] p-5 mt-10 mb-5"
    >

      {/* Table Header */}
      <div className="grid grid-cols-5 text-gray-400 text-sm bg-[#1D2238] py-4 rounded-lg text-center">

        <p>نام محصول</p>
        <p>تعداد موجودی</p>
        <p>دسته‌بندی</p>
        <p>قیمت</p>
        <p>عملیات</p>

      </div>

      {/* Table Body */}
      {data.length > 0 ? (

        currentItems.map((item) => (

          <div
            key={item.id}
            className="grid grid-cols-5 items-center text-white text-sm text-center py-5 border-b border-[#292D45] last:border-0"
          >

            {/* Product Name */}
            <p className="font-medium">
              {item.productName}
            </p>

            {/* Stock */}
            <div>
              <span
                className={`${
                  item.stock === 0
                    ? "text-red-400"
                    : item.stock <= 10
                    ? "text-yellow-400"
                    : "text-emerald-400"
                }`}
              >
                {item.stock.toLocaleString("fa-IR")} عدد
              </span>
            </div>

            {/* Category */}
            <p>
              {item.category}
            </p>

            {/* Price */}
            <p>
              {item.price.toLocaleString("fa-IR")} تومان
            </p>

            {/* Actions */}
            <div className="flex items-center justify-center gap-3">

              <button
                type="button"
                onClick={() => onDelete(item.id)}
                title="حذف محصول"
                className="p-2 rounded-lg text-white bg-indigo-900 transition w-[140px] cursor-pointer"
              >
                حذف محصول
              </button>

            </div>

          </div>

        ))

      ) : (

        <div className="text-center text-gray-400 py-10">
          هیچ محصولی پیدا نشد!
        </div>

      )}

      {/* Pagination */}
      {totalPages > 1 && (

        <div className="flex justify-center items-center gap-2 mt-7 flex-wrap">

          {/* Previous Button */}
          <button
            type="button"
            disabled={safeCurrentPage === 1}
            onClick={() => setCurrentPage(safeCurrentPage - 1)}
            className="px-4 py-2 rounded-lg bg-[#252B45] text-gray-300 hover:bg-purple-600 disabled:opacity-30 disabled:cursor-not-allowed transition cursor-pointer"
          >
            قبلی
          </button>

          {/* Page Numbers */}
          {pageNumbers.map((page, index) => (

            <React.Fragment key={page}>

              {/* Three Dots */}
              {index > 0 &&
                page - pageNumbers[index - 1] > 1 && (

                  <span className="text-gray-500 px-1">
                    ...
                  </span>

                )}

              {/* Page Button */}
              <button
                type="button"
                onClick={() => setCurrentPage(page)}
                className={`w-10 h-10 rounded-lg transition cursor-pointer ${
                  safeCurrentPage === page
                    ? "bg-purple-600 text-white shadow-lg shadow-purple-600/20"
                    : "bg-[#252B45] text-gray-300 hover:bg-[#343B5A]"
                }`}
              >
                {page.toLocaleString("fa-IR")}
              </button>

            </React.Fragment>

          ))}

          {/* Next Button */}
          <button
            type="button"
            disabled={safeCurrentPage === totalPages}
            onClick={() => setCurrentPage(safeCurrentPage + 1)}
            className="px-4 py-2 rounded-lg bg-[#252B45] text-gray-300 hover:bg-purple-600 disabled:opacity-30 disabled:cursor-not-allowed transition cursor-pointer"
          >
            بعدی
          </button>

        </div>

      )}

    </div>
  )
}

export default Table
