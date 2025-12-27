// ======================= pages/Watercolor.jsx =======================
import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function WatercolorPaintings() {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get("http://localhost:8080/api/products")
      .then((res) => setProducts(res.data))
      .catch(console.error);
  }, []);

  const watercolorProducts = products.filter((p) =>
    p.category?.toLowerCase().includes("watercolor")
  );

  const handleAddToCart = (item) => {
    alert(`Added to cart: ${item.title}`);
  };

  return (
    <div className="min-h-screen px-6 md:px-20 py-16 bg-white">
      <h2 className="text-4xl font-bold text-center mb-12 font-['Playfair_Display']">
        Watercolor Paintings
      </h2>
      {watercolorProducts.length === 0 ? (
        <div className="col-span-full text-center text-gray-500 text-lg mt-20">
          No watercolor paintings available at the moment 🎨
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {watercolorProducts.map((p) => (
            <div
              key={p.id}
              className="rounded-2xl shadow-lg p-4 hover:shadow-xl transition"
            >
              <img
                src={`http://localhost:8080${p.imageUrl}`}
                alt={p.name}
                className="w-full h-64 object-contain"
              />

              <h3 className="text-center mt-4 text-xl font-semibold">
                {p.name}
              </h3>
              <p className="text-center text-gray-600 mt-1">₹ {p.price}</p>

              <p className="text-center text-gray-600 mt-1">{p.description}</p>

              <button
                onClick={() => navigate(`/products/${p.id}`)}
                className="mt-4 w-full bg-black text-white py-2 rounded-lg hover:bg-gray-800 transition"
              >
                View
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
