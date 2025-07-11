import React from "react";

const Pagination = ({ page, totalPages, onPageChange }) => {
  // Helper: generate page buttons around current page
  const getPageNumbers = () => {
    const pages = [];

    if (totalPages <= 7) {
      // Show all pages if total pages less or equal to 7
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      // More than 7 pages, show logic with ellipsis
      if (page <= 4) {
        // Show first 5 pages, ..., last page
        pages.push(1, 2, 3, 4, 5, "right-ellipsis", totalPages);
      } else if (page >= totalPages - 3) {
        // Show first page, ..., last 5 pages
        pages.push(1, "left-ellipsis");
        for (let i = totalPages - 4; i <= totalPages; i++) {
          pages.push(i);
        }
      } else {
        // Show first page, ..., current-1, current, current+1, ..., last page
        pages.push(1, "left-ellipsis", page - 1, page, page + 1, "right-ellipsis", totalPages);
      }
    }

    return pages;
  };

  const pages = getPageNumbers();

  return (
    <div className="flex justify-center mt-10 gap-2 flex-wrap items-center select-none">
      {/* Previous button */}
      <button
        onClick={() => onPageChange(Math.max(page - 1, 1))}
        disabled={page === 1}
        className={`btn btn-sm btn-outline ${page === 1 ? "opacity-50 cursor-not-allowed" : ""}`}
      >
        Previous
      </button>

      {/* Page number buttons */}
      {pages.map((p, idx) =>
        p === "left-ellipsis" || p === "right-ellipsis" ? (
          <span key={idx} className="px-2 select-none text-gray-500 font-bold">
            ...
          </span>
        ) : (
          <button
            key={idx}
            onClick={() => onPageChange(p)}
            className={`btn btn-sm ${
              p === page ? "btn-primary font-bold" : "btn-outline"
            }`}
          >
            {p}
          </button>
        )
      )}

      {/* Next button */}
      <button
        onClick={() => onPageChange(Math.min(page + 1, totalPages))}
        disabled={page === totalPages}
        className={`btn btn-sm btn-outline ${page === totalPages ? "opacity-50 cursor-not-allowed" : ""}`}
      >
        Next
      </button>
    </div>
  );
};

export default Pagination;