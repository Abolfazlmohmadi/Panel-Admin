import React from "react";
import { Info, Image, Upload } from "lucide-react";
function PanelTo() {
  return (
    <>
      <div className="bg-[#171729] border w-full border-[#303047] rounded p-5 text-white">
        <div className="flex gap-3 items-center">
          <Info className="text-[#62499c]" size={32} />
          <h1 className="text-white text-1xl font-bold">اطلاعات عمومی سایت</h1>
        </div>
        <div className="flex gap-5">
          <div className="w-[60%]">
            <div className="mt-5">
              <label htmlFor="" className="text-white">
                نام فروشگاه
              </label>
              <input
                type="text"
                defaultValue={"نوین استور"}
                className="text-white bg-[#0b1020] p-2 rounded-lg w-full outline-0 border-[#303047] border-1 block mt-2"
                placeholder="لطفا نام سایت خود را وارد کنید"
              />
            </div>
            <div className="mt-2">
              <label htmlFor="" className="text-white">
                توضیحات
              </label>
              <textarea
                defaultValue={"بهترین سایت فروش کالا در ایران"}
                rows={3}
                className="text-white bg-[#0b1020] p-2 rounded-lg w-full outline-0 border border-[#303047] block resize-none mt-2"
                placeholder="لطفا توضیحاتی را بنویسید "
              />
            </div>
          </div>
          {/* /// */}
          <div className="flex flex-col items-center gap-3">
            <div
              className="w-[210px] h-[165px] rounded-xl
    bg-[#292940] border border-[#383852]
    flex flex-col items-center justify-center gap-5"
            >
              <Image size={65} strokeWidth={2.5} className="text-[#8B5CF6]" />
              <label
                className="flex items-center justify-center gap-2
  w-[210px] px-5 py-3 rounded-xl
  bg-[#713CF5] hover:bg-[#814FFF]
  text-white text-sm font-medium cursor-pointer
  transition-all"
              >
                <Upload size={18} />
                آپلود تصویر
                <input type="file" accept="image/*" className="hidden" />
              </label>
            </div>

            <span className="text-xs text-gray-400">
              ابعاد پیشنهادی: 512×512
            </span>
          </div>
          {/* //// */}
        </div>
      </div>
    </>
  );
}

export default PanelTo;
