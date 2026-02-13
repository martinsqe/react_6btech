import React, { useState } from "react";

function Pagination() {
  const itemsPerPage = 10;
  const totalItems = 50;
  const totalPages = Math.ceil(totalItems / itemsPerPage);

  const [currentPage, setCurrentPage] = useState(1);

  const data = Array.from({ length: totalItems }, (_, i) => `txt${i + 1}`);

  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentData = data.slice(startIndex, startIndex + itemsPerPage);

  return (
    <div>
      {/* Page Content */}
      <div>
        {currentData.map((item, index) => (
          <div key={index}>{item}</div>
        ))}
      </div>

      <br />

      {/* Pagination */}
      <div>
        {/* Page Numbers */}
        {Array.from({ length: totalPages }, (_, index) => (
          <button
            key={index}
            onClick={() => setCurrentPage(index + 1)}
            style={{
              fontWeight: currentPage === index + 1 ? "bold" : "normal",
            }}
          >
            {index + 1}
          </button>
        ))}

        {/* Next Button LAST */}
        <button
          onClick={() => setCurrentPage(currentPage + 1)}
          disabled={currentPage === totalPages}
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default Pagination;
