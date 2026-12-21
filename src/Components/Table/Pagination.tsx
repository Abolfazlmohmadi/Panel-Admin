
import React from "react";

type PaginationProps = {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
};

function Pagination({
  currentPage,
  totalPages,
  onPageChange,
}: PaginationProps) {

  const pageNumbers: number[] = [];

  if (totalPages <= 5) {
    for (let i = 1; i <= totalPages; i++) {
      pageNumbers.push(i);
    }
  } else {
    pageNumbers.push(1);

    if (currentPage > 3) {
      pageNumbers.push(currentPage - 1);
    }

    if (currentPage !== 1 && currentPage !== totalPages) {
      pageNumbers.push(currentPage);
    }

    if (currentPage < totalPages - 2) {
      pageNumbers.push(currentPage + 1);
    }

    pageNumbers.push(totalPages);
  }

  return (
    <>
      {totalPages > 1 && (
        <div className="flex justify-center items-center gap-2 mt-7 flex-wrap mb-5">

          <button
            type="button"
            disabled={currentPage === 1}
            onClick={() => onPageChange(currentPage - 1)}
            className="px-4 py-2 rounded-lg bg-[#252B45] text-gray-300 hover:bg-purple-600 disabled:opacity-30 disabled:cursor-not-allowed transition cursor-pointer"
          >
            قبلی
          </button>

          {pageNumbers.map((page, index) => (
            <React.Fragment key={page}>

              {index > 0 &&
                page - pageNumbers[index - 1] > 1 && (
                  <span className="text-gray-500 px-1">
                    ...
                  </span>
                )}

              <button
                type="button"
                onClick={() => onPageChange(page)}
                className={`w-10 h-10 rounded-lg transition cursor-pointer ${
                  currentPage === page
                    ? "bg-purple-600 text-white shadow-lg shadow-purple-600/20"
                    : "bg-[#252B45] text-gray-300 hover:bg-[#343B5A]"
                }`}
              >
                {page.toLocaleString("fa-IR")}
              </button>

            </React.Fragment>
          ))}

          <button
            type="button"
            disabled={currentPage === totalPages}
            onClick={() => onPageChange(currentPage + 1)}
            className="px-4 py-2 rounded-lg bg-[#252B45] text-gray-300 hover:bg-purple-600 disabled:opacity-30 disabled:cursor-not-allowed transition cursor-pointer"
          >
            بعدی
          </button>

        </div>
      )}
    </>
  );
}

export default Pagination;
