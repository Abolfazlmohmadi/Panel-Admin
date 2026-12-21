
import React, { useState } from "react";

import Asid from "../../Components/Aside/Asid";
import HeNameBa from "../../Components/HeaderNameAndBack/HeNameBa";
import HeaderPa from "../../Components/HeaderPanel/HeaderPa";
import Dropdown from "../../Components/NmedarAmar/Dropdown";
import Table from "../../Components/Table/Table";
import ProductsData from "../../Data/Dasbord";

import {
  Search,
  LayoutGrid,
} from "lucide-react";

function Mahsolat() {

  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [products, setProducts] = useState(ProductsData);

  // حذف محصول
  const handleDelete = (id: number) => {
    setProducts((prevProducts) =>
      prevProducts.filter((item) => item.id !== id)
    );
  };

  // فیلتر محصولات
  const Filter = products.filter((item) => {

    const matchSearch = item.productName
      .toLowerCase()
      .includes(search.trim().toLowerCase());

    const matchCategory =
      selectedCategory === "all" ||
      item.category === selectedCategory;

    return matchSearch && matchCategory;
  });

  // دسته‌بندی‌ها
  const categoryOptions = [
    { label: "همه دسته‌بندی‌ها", value: "all" },
    { label: "موبایل", value: "موبایل" },
    { label: "لپ‌تاپ", value: "لپ‌تاپ" },
    { label: "لوازم جانبی", value: "لوازم جانبی" },
  ];

  return (
    <div className="pl-3 flex w-full">

      {/* Sidebar */}
      <div className="min-h-screen bg-[#111629] w-[15%]">
        <Asid />
      </div>

      {/* Main Content */}
      <div className="w-[85%] pl-3 pr-3">

        <HeaderPa />

        <div className="mt-10">
          <HeNameBa
            name="محصولات"
            Panel="محصولات"
          />
        </div>

        {/* Search And Filters */}
        <div className="mt-8 flex items-center justify-between gap-4 mb-5">

          <div className="flex items-center gap-3">

            {/* Search */}
            <div className="relative">

              <Search
                size={20}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-[#94A3B8] pointer-events-none"
              />

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="جستجو در محصولات ..."
                className="w-90 bg-[#151A2E] text-[#F8FAFC] placeholder:text-[#94A3B8] border border-[#252B45] rounded-xl py-3 pr-11 pl-3 outline-none focus:border-[#7C3AED] transition"
              />

            </div>

            {/* Category Dropdown */}
            <Dropdown
              options={categoryOptions}
              value={selectedCategory}
              onChange={setSelectedCategory}
              placeholder="همه دسته‌بندی‌ها"
              className="w-[190px]"
            />

          </div>

          {/* View All Button */}
          <button
            type="button"
            onClick={() => {
              setSearch("");
              setSelectedCategory("all");
            }}
            className="p-3 cursor-pointer rounded-xl w-[140px] bg-gradient-to-l from-purple-700 to-purple-600 text-white shadow-lg shadow-purple-900/30 hover:brightness-110 transition flex items-center justify-center gap-1"
          >
            <LayoutGrid size={18} />
            مشاهده همه
          </button>

        </div>

        {/* Products Table */}
        <Table
          title="لیست محصولات"
          showViewAll={false}
          data={Filter}
          getRowKey={(item) => item.id}
          columns={[
            {
              header: "نام محصول",
              render: (item) => item.productName,
            },
            {
              header: "تعداد موجودی",
              render: (item) => item.stock,
            },
            {
              header: "دسته‌بندی",
              render: (item) => item.category,
            },
            {
              header: "قیمت",
              render: (item) => (
                <span>
                  {item.price.toLocaleString("fa-IR")} تومان
                </span>
              ),
            },
            {
              header: "عملیات",
              render: (item) => (
                <button
                  type="button"
                  onClick={() => handleDelete(item.id)}
                  className="rounded-xl bg-purple-600/20 p-2.5 text-purple-400 transition hover:bg-purple-600/40 w-[60%] cursor-pointer"
                >
                  حذف
                </button>
              ),
            },
          ]}
        />

      </div>
    </div>
  );
}

export default Mahsolat;
