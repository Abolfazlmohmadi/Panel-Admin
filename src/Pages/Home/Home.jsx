import React from "react";

import HeaderPa from "../../Components/HeaderPanel/HeaderPa";
import Asid from "../../Components/Aside/Asid";
import HeNameBa from "../../Components/HeaderNameAndBack/HeNameBa";
import HeadSerch from "../../Components/HeaderSerching/HeadSerch";
import Nemodarr from "../../Components/NmedarAmar/Nemodarr";
import Table from "../../Components/Table/Table";
import SefData from "../../Data/Table";

function Home() {
  return (
    <>
      <div className="pl-3 flex w-full">
        {/* Sidebar */}
        <div className="min-h-screen bg-[#111629] w-[15%]">
          <Asid />
        </div>

        {/* Main Content */}
        <div className="w-[85%] pl-3 pr-3">
          <HeaderPa />

          <div className="mt-10">
            <HeNameBa name="سلام ابولفضل جان" Panel="به پنل مدیریت خوش آمدید" />
          </div>

          <div>
            <HeadSerch />
          </div>

          <div>
            <Nemodarr />
          </div>

          {/* Orders Table */}
          <div className="mb-5">
            <Table
              title="آخرین سفارش‌ها"
              data={SefData}
              getRowKey={(item) => item.id}
              columns={[
                {
                  header: "تاریخ",
                  render: (item) => item.date,
                },
                {
                  header: "وضعیت",
                  render: (item) => (
                    <div className="flex items-center justify-center gap-2">
                      <span
                        className={`w-2.5 h-2.5 rounded-full ${
                          item.statusColor === "blue"
                            ? "bg-blue-500"
                            : item.statusColor === "green"
                              ? "bg-emerald-500"
                              : "bg-purple-500"
                        }`}
                      />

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
                  ),
                },
                {
                  header: "مبلغ",
                  render: (item) => (
                    <span>{item.amount.toLocaleString("fa-IR")} تومان</span>
                  ),
                },
                {
                  header: "نام مشتری",
                  render: (item) => item.customer,
                },
                {
                  header: "شماره سفارش",
                  render: (item) => item.orderNumber,
                },
              ]}
            />
          </div>
        </div>
      </div>
    </>
  );
}

export default Home;
