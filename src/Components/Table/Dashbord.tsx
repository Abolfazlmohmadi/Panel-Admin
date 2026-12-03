
import React from 'react'
import { Pencil, Trash2 } from "lucide-react";

type Product = {
  id: number;
  productName: string;
  stock: number;
  category: string;
  price: number;
};

function Table({ data }: { data: Product[] }) {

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

        data.map((item) => (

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
            <p className="">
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
                title="حذف محصول"
                className="p-2 rounded-lg text-red-400 bg-red-500/10 hover:bg-red-500/20 transition w-[140px] cursor-pointer"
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

    </div>
  )
}

export default Table
