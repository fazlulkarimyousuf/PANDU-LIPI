import React, { useEffect, useState } from "react";
import AlHadisData from "../../../public/AlHadisData.json";
import { NavLink } from "react-router";
import BuyNow from "../BuyNow/BuyNow";
import Swal from "sweetalert2";

const AlHadis = () => {
  const [hadis, setHadis] = useState([]);
  const [cart, setCart] = useState([]);

  useEffect(() => {
    setHadis(AlHadisData);
  }, []);
  // alart funtion
  const AddToCart = (item) => {
    const exists = cart.find((i) => i.id === item.id);
    if (exists) {
      Swal.fire({
        icon: "error",
        title: "Error!",
        text: "The book is already in the cart",
      });
    } else {
      Swal.fire({
        icon: "success",
        title: "Book Added!",
        text: "Your book has been added successfully",
        confirmButtonText: "OK",
      });
      setCart([...cart, item]);
    }
  };
  return (
    <div className="p-5 bg-white text-black">
      <h1 className="text-3xl font-bold mb-5">হাদিস তালিকা</h1>

      {/* নিচে কার্টে যোগ করা হাদিসগুলো দেখানো হচ্ছে */}
      <div className="mt-10">
        <h2 className="text-2xl font-bold mb-3">
          🛒 কার্টে {cart.length} টি হাদিস
        </h2>
        <ul className="list-disc ml-6">
          {cart.map((item) => (
            <li key={item.id}>{item.name}</li>
          ))}
        </ul>
        <NavLink to="/buyNow" className="btn btn-primary w-36 mt-1 my-3">
          Buy Now
        </NavLink>
      </div>
      {/* Cart of book */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {hadis.map((hadisItem) => (
          <div
            key={hadisItem.id}
            className="border shadow-lg rounded-lg p-4 space-y-2"
          >
            <img
              className="w-32 h-40 object-cover rounded mx-auto"
              src={hadisItem.image}
              alt={hadisItem.name}
            />
            <h2 className="text-xl font-semibold">{hadisItem.name}</h2>
            <p className="text-sm">{hadisItem.description.slice(0, 100)}</p>
            <button
              onClick={() => AddToCart(hadisItem)}
              className="btn btn-primary w-36"
            >
              Add To Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AlHadis;
