import React from "react";
import HeaderPa from "../../Components/HeaderPanel/HeaderPa";
import Asid from "../../Components/Aside/Asid";
import HeNameBa from "../../Components/HeaderNameAndBack/HeNameBa";
import HeadSeSecend from "../../Components/HeaderSerching/HeadSeSecend";

function settings() {
  return (
    <>
      <div className="pl-3 flex w-full">
        <div className="min-h-screen bg-[#111629] w-[15%]">
          <Asid />
        </div>
        <div className="w-[85%] pl-3 pr-3">
          <HeaderPa />
          <div className="mt-10">
            <HeNameBa name={"تنظیمات"} Panel={"تنظیمات"} />
          </div>
          <div className="mb-5">{/* body */}</div>
        </div>
      </div>
    </>
  );
}

export default settings;
