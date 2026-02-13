import React, { useState } from "react";

// Import all your pages
import Calc from "./calc";
import Calculator from "./calculator";
import ContactList from "./ContactList";
import ContactList2 from "./Contactlist2";

function Pag() {
  // Put all pages here (order = page number)
  const pages = [
    Calc,
    Calculator,
    ContactList,
    ContactList2
  ];

  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = pages.length;

  // Pick the page to render
  const CurrentPage = pages[currentPage - 1];

  return (
    <div>
      {/* Render selected page */}
      <CurrentPage />

      <br />

      {/* Pagination controls */}
      <div>
        {pages.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentPage(index + 1)}
            style={{
              fontWeight: currentPage === index + 1 ? "bold" : "normal",
              marginRight: "5px"
            }}
          >
            {index + 1}
          </button>
        ))}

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

export default Pag;
