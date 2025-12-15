
import React, { useEffect, useState } from "react";
import IslamicLittaresiData from "../../../public/IslamicLittaresiData.json";

const IslamicLittaresi = () => {
  const [IslamicLittaresi, setIslamicLittaresi] = useState([]);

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

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
        {IslamicLittaresi.map((IslamicLittaresiItem) => (
          <div
            key={IslamicLittaresiItem.id}
            className="border rounded p-4 shadow"
          >
            <img
              src={IslamicLittaresiItem.coverImageUrl}
              alt=""
              className="w-40 h-48 object-cover mb-2 rounded"
            />
            <h2 className="text-xl font-semibold mb-2">
              {IslamicLittaresiItem.name}
            </h2>
            <h2 className="text-lg">Author: {IslamicLittaresiItem.author}</h2>
            <h4>Price: {IslamicLittaresiItem.price}</h4>
            {/* <h4>Publisher: {IslamicLittaresiItem.publisher}</h4> */}
            <h5>Category: {IslamicLittaresiItem.category}</h5>
            <h6>Language: {IslamicLittaresiItem.language}</h6>
            <p className="text-lg text-yellow-400 selection:text-red-600">{IslamicLittaresiItem.description}</p>

            <button
              onClick={() => IslamicLittaresiItemBuy(IslamicLittaresiItem)}
              className="btn btn-accent btn-wide hover:bg-white hover:text-red-700 mt-2"
            >
              Buy Now
            </button>
          </div>
        ))}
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
