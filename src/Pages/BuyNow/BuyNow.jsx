import React from "react";
import Swal from "sweetalert2";

const BuyNow = () => {
  const handlePayment = () => {
    Swal.fire({
      icon: "success",
      title: "Order Confirmed",
      text: "আপনার অর্ডার সফলভাবে সম্পন্ন হয়েছে",
      confirmButtonText: "OK",
    });
  };

  return (
    <div className="p-6 max-w-xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">🧾 Buy Now</h1>

      <div className="border rounded-lg p-4 shadow space-y-3">
        <p className="text-lg">📚 Selected Books</p>
        <p className="text-gray-500">
          কার্টের বই এখানে দেখানো যাবে (future upgrade)
        </p>

        <p className="font-semibold">💰 Total Price: ৳---</p>

        <button
          onClick={handlePayment}
          className="btn btn-primary w-full mt-4"
        >
          Confirm Payment
        </button>
      </div>
    </div>
  );
};

export default BuyNow;
