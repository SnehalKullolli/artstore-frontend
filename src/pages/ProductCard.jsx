import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function ProductCard({ product }) {
  const [qty, setQty] = useState(1);
  const navigate = useNavigate();

  const addToCart = async () => {
    await axios.post(
      "http://localhost:8080/api/cart/add",
      null,
      {
        params: { productId: product.id, qty },
        withCredentials: true,
      }
    );
    alert("Added to cart");
  };

  return (
    <div className="bg-white shadow rounded p-4">
      <img
        src={`http://localhost:8080${product.imageUrl}`}
        alt={product.name}
        className="h-40 w-full object-cover mb-4 rounded"
      />

      <h2 className="text-lg font-semibold">{product.name}</h2>
      <p className="text-gray-600 mb-2">₹{product.price}</p>

      <div className="flex items-center gap-2 mb-4">
        <input
          type="number"
          min="1"
          value={qty}
          onChange={(e) => setQty(e.target.value)}
          className="w-16 border p-1"
        />
      </div>

      <div className="flex gap-2">
        <button
          onClick={addToCart}
          className="bg-black text-white px-4 py-2 rounded"
        >
          Add to Cart
        </button>

        <button
          onClick={() => navigate(`/products/${product.id}`)}
          className="border px-4 py-2 rounded"
        >
          View
        </button>
      </div>
    </div>
  );
}
