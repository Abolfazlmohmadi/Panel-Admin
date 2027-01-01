import React from "react";

import { Toaster } from "sonner";
import { Save } from "lucide-react";
import DevToast from "../../Components/DevToast/DevToast";
import HeaderPa from "../../Components/HeaderPanel/HeaderPa";
import Asid from "../../Components/Aside/Asid";
import HeNameBa from "../../Components/HeaderNameAndBack/HeNameBa";
import PanelVan from "../../Components/PanelSetting/PanelVan";
import PanelTo from "../../Components/PanelSetting/PanelTo";
import PanelCenterVan from "../../Components/PanelSetting/PanelCenterVan";
import PanelCenterTo from "../../Components/PanelSetting/PanelCenterTo";
import PanelEndVan from "../../Components/PanelSetting/PanelEndVan";
import PanelEndTo from "../../Components/PanelSetting/PanelEndTo";

function settings() {
  return (
    <>
      <Toaster
        position="top-right"
        theme="dark"
        closeButton={false}
        richColors={false}
      />
      <div className="pl-3 flex w-full">
        <div className="min-h-screen bg-[#111629] w-[15%] ">
          <Asid />
        </div>
        <div className="w-[85%] pl-3 pr-3">
          <HeaderPa />
          <div className="mt-10">
            <HeNameBa name={"تنظیمات"} Panel={"تنظیمات"} />
          </div>
          <div className="mb-5 mt-10">
            {/* panel 1 */}
            <div className="flex gap-5 justify-center">
              <PanelVan />
              <PanelTo />
            </div>
            {/* panel 2 */}
            <div className="flex gap-5 justify-center mb-5 mt-4">
              <PanelCenterVan />
              <PanelCenterTo />
            </div>
            {/* panel 3 */}
            <div className="flex gap-5 justify-center mb-5 mt-4">
              <PanelEndTo />
              <PanelEndVan />
            </div>
            <div dir="ltr">
              <button
                className="flex items-center justify-center gap-3 px-9 py-3
                bg-[#713CF5] hover:bg-[#814FFF]
               text-white rounded-xl font-bold text-sm
                transition-all duration-200 cursor-pointer"
                onClick={DevToast}
              >
                ذخیره تغییرات
                <Save size={20} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default settings;
