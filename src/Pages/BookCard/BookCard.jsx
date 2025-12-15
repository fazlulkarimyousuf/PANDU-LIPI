import React, { useEffect, useState } from "react";
import booksData from "../../../public/BookCard.json";
const BookCard = () => {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    setBooks(booksData);
  }, []);
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">ইসলামিক বইসমূহ</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
        {books.map((book) => (
          <div key={book.id} className="border rounded p-4 shadow">
            <img
              src={book.image_url}
              alt=""
              className="w-40 h-48 object-cover mb-2 rounded"
            />
            <h2 className="text-xl font-semibold mb-2">{book.name}</h2>
            <h3 className="text-lg">Author: {book.author}</h3>
            <h4 className="text-lg">Price: {book.price}</h4>
            <h4 className="text-lg">Publisher: {book.publisher}</h4>
            <h5>Category: {book.Category}</h5>
            <p className="text-lg text-yellow-400 selection:text-red-600">
              {book.description}
            </p>
            <button className="btn btn-accent btn-wide hover:bg-white hover:text-red-700">
              Add To Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BookCard;
