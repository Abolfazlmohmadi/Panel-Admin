import React from "react";
import { Store } from "lucide-react";

function PanelVan() {
  return (
    <>
      <div className="bg-[#171B30] w-[45%] p-5 rounded-[7px] border-[#303047] border-1">
        <div className="flex gap-3 items-center">
          <Store className="text-[#8B5CF6]" size={32} />
          <h1 className="text-white text-1xl font-bold">تنظیمات فروشگاه</h1>
        </div>
        <div>
          <div className="flex gap-12 mt-6 items-center">
            <label htmlFor="" className="text-white">
              {" "}
              ادرس سایت
            </label>
            <input
              type="text"
              defaultValue={"https://novin.ir"}
              className="text-white bg-[#0b1020] p-2 rounded w-100 outline-0 border-[#303047] border-1"
              dir="ltr"
              placeholder="Enter Your URL"
            />
          </div>
          <div className="flex gap-6 mt-3 items-center">
            <label htmlFor="" className="text-white">
              ایمیل پشتیبانی
            </label>
            <input
              type="email"
              defaultValue={"ablfazl@gmail.com"}
              className="text-white bg-[#0b1020] p-2 rounded w-100 outline-0 border-[#303047] border-1"
              dir="ltr"
              placeholder="Enter Your Email"
            />
          </div>
          <div className="flex gap-12 mt-3 items-center">
            <label htmlFor="" className="text-white">
              شماره تلفن
            </label>
            <input
              type="text"
              defaultValue={"09365478954"}
              className="text-white bg-[#0b1020] p-2 rounded w-100 outline-0  border-[#303047] border-1"
              dir="ltr"
              placeholder="Enter Your Number Phone"
            />
          </div>
        </div>
      </div>
    </>
  );
}

export default PanelVan;
