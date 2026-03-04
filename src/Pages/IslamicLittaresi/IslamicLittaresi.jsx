import React, { useEffect, useState } from "react";
import IslamicLittaresiData from "../../../public/IslamicLittaresiData.json";

const IslamicLittaresi = () => {
  const [IslamicLittaresi, setIslamicLittaresi] = useState([]);

  // pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 20;

  // popup states
  const [selectedItem, setSelectedItem] = useState(null);
  const [openModal, setOpenModal] = useState(false);

  useEffect(() => {
    setIslamicLittaresi(IslamicLittaresiData);
  }, []);

  const IslamicLittaresiItemBuy = (item) => {
    setSelectedItem(item);
    setOpenModal(true);
  };

  // pagination logic
  const totalPages = Math.ceil(IslamicLittaresi.length / itemsPerPage);

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;

  const currentItems = IslamicLittaresi.slice(
    indexOfFirstItem,
    indexOfLastItem,
  );

  return (
    <>
      {/* Book Grid */}
      <div className="grid bg-white text-black grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
        {currentItems.map((IslamicLittaresiItem) => (
          <div
            key={IslamicLittaresiItem.id}
            className="border rounded p-4 shadow"
          >
            <div className="w-64 bg-white rounded-2xl shadow-md overflow-hidden group cursor-pointer">
              <img
                src={IslamicLittaresiItem.coverImageUrl}
                alt={IslamicLittaresiItem.name}
                className="w-full h-80 object-cover transition duration-500 group-hover:scale-110"
              />
            </div>

            <h2 className="text-xl font-semibold mb-2">
              {IslamicLittaresiItem.name}
            </h2>
            <h2 className="text-lg">Author: {IslamicLittaresiItem.author}</h2>
            <h4>Price: {IslamicLittaresiItem.price}</h4>
            <h4 className="text-red-600">
              Problem: {IslamicLittaresiItem.problem}
            </h4>
            <h5>Category: {IslamicLittaresiItem.category}</h5>
            <h6>Language: {IslamicLittaresiItem.language}</h6>

            <p className="text-lg selection:text-red-600">
              {IslamicLittaresiItem.description}
            </p>

            <button
              onClick={() => IslamicLittaresiItemBuy(IslamicLittaresiItem)}
              className="btn btn-accent btn-wide hover:bg-white hover:text-red-700 mt-2"
            >
              Buy Now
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

      {/* DaisyUI Modal */}
      {openModal && (
        <dialog open className="modal modal-open">
          <div className="modal-box text-center">
            <h3 className="text-xl font-bold mb-3">Purchase Confirm</h3>
            <p>
              Do you want to buy{" "}
              <span className="font-semibold">{selectedItem?.name}</span>?
            </p>

            <div className="flex justify-center gap-3 mt-5">
              <button
                className="btn btn-success"
                onClick={() => {
                  alert("Successfully Purchased!");
                  setOpenModal(false);
                }}
              >
                Yes, Confirm
              </button>

              <button
                className="btn btn-error"
                onClick={() => setOpenModal(false)}
              >
                Cancel
              </button>
            </div>
          </div>
        </dialog>
      )}
    </>
  );
};

export default IslamicLittaresi;
