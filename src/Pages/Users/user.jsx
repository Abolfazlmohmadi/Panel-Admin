import React from "react";
import HeaderPa from "../../Components/HeaderPanel/HeaderPa";
import Asid from "../../Components/Aside/Asid";
import HeNameBa from "../../Components/HeaderNameAndBack/HeNameBa";
import Table from "../../Components/Table/TableUser";
import HeadPanel from "../../Components/HeaderSerching/HeadPanel";

function user() {
  return (
    <>
      <div className="pl-3 flex w-full">
        <div className="min-h-screen 	bg-[#111629] w-[15%]">
          <Asid />
        </div>
        <div className="w-[85%] pl-3 pr-3">
          <HeaderPa />
          <div className="mt-10">
            <HeNameBa name={"کاربران"} Panel={"کاربران"} />
          </div>
          <div>
            <HeadPanel />
          </div>
          <div className="mb-5">
            <Table />
          </div>
        </div>
      </div>
    </>
  );
}

export default user;
