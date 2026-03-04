import React, { useEffect, useState } from "react";
import booksData from "../../../public/BookCard.json";
import Swal from "sweetalert2";
const BookCard = () => {
  const [books, setBooks] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);

  const booksPerPage = 10;

  useEffect(() => {
    setBooks(booksData);
  }, []);

  // মোট page সংখ্যা
  const totalPages = Math.ceil(books.length / booksPerPage);

  // current page এর বইগুলো
  const indexOfLastBook = currentPage * booksPerPage;
  const indexOfFirstBook = indexOfLastBook - booksPerPage;
  const currentBooks = books.slice(indexOfFirstBook, indexOfLastBook);

  // PopUP
  const handleAddToCart = (product) => {
    Swal.fire({
      title: "🛒 Add to Cart",
      html: `
      <div style="display:flex; gap:15px; align-items:center;">
        <img src="${product.image}" 
             style="width:80px; height:80px; object-fit:cover; border-radius:10px;" />
        
        <div style="text-align:left;">
          <h3 style="margin:0; font-size:18px;">${product.Title}</h3>
          <p style="margin:0; color:gray;">${product.Brand}</p>
          <p style="margin:5px 0; font-weight:bold; color:#16a34a;">
            ৳ ${product.Price}
          </p>
        </div>
      </div>
    `,
      showCancelButton: true,
      confirmButtonText: "✅ Confirm",
      cancelButtonText: "❌ Cancel",
      confirmButtonColor: "#16a34a",
      cancelButtonColor: "#ef4444",
      background: "#fff",
      borderRadius: "15px",
      padding: "20px",
      showClass: {
        popup: "animate__animated animate__zoomIn",
      },
      hideClass: {
        popup: "animate__animated animate__zoomOut",
      },
    }).then((result) => {
      if (result.isConfirmed) {
        Swal.fire({
          icon: "success",
          title: "Added to Cart ✅",
          text: "Your product has been added successfully!",
          timer: 1500,
          showConfirmButton: false,
        });
      }
    });
  };

  return (
    <div className="bg-gray-100 text-black p-4">
      <h1 className="text-2xl font-bold mb-4">ইসলামিক বইসমূহ</h1>

      {/* Book Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        {currentBooks.map((book) => (
          <div key={book.id} className="border rounded p-4 shadow bg-white">
            <div className="overflow-hidden rounded-xl group">
              <img
                src={book.image_url}
                alt={book.name}
                className="w-full h-72 object-cover transition duration-500 group-hover:scale-110"
              />
            </div>

            <h2 className="text-lg font-semibold mt-2">{book.name}</h2>
            <h3>Author: {book.author}</h3>
            <h4>Price: {book.price}</h4>
            <h4>Publisher: {book.publisher}</h4>
            <p className="text-sm">{book.description}</p>

            <button
              onClick={handleAddToCart}
              className="btn btn-accent btn-wide mt-2"
            >
              Add To Cart
            </button>
          </div>
        ))}
      </div>

      {/* Pagination */}
      <div className="flex justify-center items-center gap-2 mt-8 flex-wrap">
        {/* Previous */}
        <button
          onClick={() => setCurrentPage(currentPage - 1)}
          disabled={currentPage === 1}
          className="w-9 h-9 border rounded-md disabled:opacity-40"
        >
          ‹
        </button>

        {/* Page Numbers */}
        {[...Array(totalPages).keys()].map((num) => (
          <button
            key={num + 1}
            onClick={() => setCurrentPage(num + 1)}
            className={`w-9 h-9 border rounded-md ${
              currentPage === num + 1
                ? "border-blue-500 text-blue-600 bg-blue-50"
                : "hover:bg-gray-200"
            }`}
          >
            {num + 1}
          </button>
        ))}

        {/* Next */}
        <button
          onClick={() => setCurrentPage(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="w-9 h-9 border rounded-md disabled:opacity-40"
        >
          ›
        </button>
      </div>
    </div>
  );
};

export default BookCard;
