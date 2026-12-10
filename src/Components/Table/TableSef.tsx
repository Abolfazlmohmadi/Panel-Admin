
import React from 'react'
import Tabli from "../../Data/Table"

function Table() {
  return (
    <div dir="rtl" className="bg-[#171B30] rounded-2xl border border-[#292D45] p-5 mt-10">

      {/* Header */}
      <div className='flex justify-between text-center items-center mb-5'>
        <p className='text-white font-bold text-2xl'>آخرین سفارش ها</p>
        <button className='p-2 rounded-xl w-[140px] bg-gradient-to-l from-purple-700 to-purple-600 text-white shadow-lg shadow-purple-900/30'>
          مشاهده همه 
        </button>
      </div> 

      {/* Table Header */}
      <div className="grid grid-cols-5 text-gray-400 text-sm bg-[#1D2238] py-3 rounded-lg text-center">
        <p>تاریخ</p>
        <p>وضعیت</p>
        <p>مبلغ</p>
        <p>نام مشتری</p>
        <p>شماره سفارش</p>
      </div>

      {/* Table Body */}
      {Tabli.map((item) => (
        <div
          key={item.id}
          className="grid grid-cols-5 items-center text-white text-sm text-center py-4 border-b border-[#292D45] last:border-0"
        >

          <p className="text-gray-300">{item.date}</p>

          <div className="flex items-center justify-center gap-2">
            <span
              className={`w-2.5 h-2.5 rounded-full ${
                item.statusColor === "blue"
                  ? "bg-blue-500"
                  : item.statusColor === "green"
                  ? "bg-emerald-500"
                  : "bg-purple-500"
              }`}
            ></span>
            <span
              className={`${
                item.statusColor === "blue"
                  ? "text-blue-400"
                  : item.statusColor === "green"
                  ? "text-emerald-400"
                  : "text-purple-400"
              }`}
            >
              {item.status}
            </span>
          </div>

          <p>{item.amount.toLocaleString("fa-IR")} تومان</p>

          <p>{item.customer}</p>

          <p>{item.orderNumber}</p>

        </div>
      ))}

    </div>
  )
}

export default Table
