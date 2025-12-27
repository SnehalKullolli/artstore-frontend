import { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [qty, setQty] = useState(1);

  useEffect(() => {
    axios
      .get(`http://localhost:8080/api/products/${id}`, {
        withCredentials: true,
      })
      .then((res) => setProduct(res.data));
  }, [id]);

  const addToCart = async () => {
    await axios.post(
      "http://localhost:8080/api/cart/add",
      null,
      {
        params: { productId: id, qty },
        withCredentials: true,
      }
    );
    alert("Added to cart");
  };

  if (!product) return <p>Loading...</p>;

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="grid md:grid-cols-2 gap-6">
        <img
          src={`http://localhost:8080${product.imageUrl}`}
          alt={product.name}
          className="w-full rounded"
        />

        <div>
          <h1 className="text-3xl font-bold mb-4">{product.name}</h1>
          <p className="text-xl mb-2">₹{product.price}</p>
          <p className="text-gray-600 mb-4">{product.description}</p>

          <div className="flex gap-4">
            <input
              type="number"
              min="1"
              value={qty}
              onChange={(e) => setQty(e.target.value)}
              className="w-20 border p-2"
            />

            <button
              onClick={addToCart}
              className="bg-black text-white px-6 py-2 rounded"
            >
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
