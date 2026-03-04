import React from "react";
import products from "../../../public/products.json";
import Swal from "sweetalert2";

const Testimonial = () => {
  const handleAddToCart = () => {
    Swal.fire({
      title: "Added to Cart!",
      text: `${products[0].Title} successfully added!`,
      imageUrl: `${products[0].image}`,
      icon: "success",
    });
  };
  const handleAddToList = () => {};
  return (
    <div className="p-4 space-y-10">
      <h2 className="text-2xl font-semibold mb-4">Dates (Khejur)</h2>

      <div className="space-y-6">
        {products.map((product) => (
          <div
            key={product.id}
            className="grid md:grid-cols-2 gap-6 rounded-lg p-4 shadow hover:shadow-xl transition-all duration-300"
          >
            {/* IMAGE */}
            <div className="flex justify-center items-center overflow-hidden rounded-lg">
              <img
                className="w-64 h-64 object-contain hover:scale-110 transition duration-500"
                src={product.image}
                alt={product.Title}
              />
            </div>

            {/* DETAILS */}
            <div>
              <h2 className="text-2xl font-semibold mb-2">{product.Title}</h2>

              <p className="text-gray-600 mb-1">
                Brand: <span className="text-blue-600">{product.Brand}</span>
              </p>

              <p className="text-xl font-bold text-green-600 mb-3">
                {product.Price}
              </p>

              <ul className="text-sm text-gray-700 mb-4 list-disc ml-5">
                <li>
                  Country of Origin:{" "}
                  {product["Country of Origin"] || product.CountryOfOrigin}
                </li>
                <li>Net Weight: {product.Net}</li>
                <li>Type: {product["Dates Type"]}</li>
              </ul>

              <p className="text-green-600 font-medium mb-3">✅ In Stock</p>

              <div className="flex gap-3">
                <button
                  onClick={() => handleAddToCart(product)}
                  className="btn btn-primary hover:scale-105 transition"
                >
                  🛒 Add to Cart
                </button>

                <button
                  onClick={handleAddToList}
                  className="btn btn-outline hover:scale-105 transition"
                >
                  ❤️ Add to List
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Testimonial;
