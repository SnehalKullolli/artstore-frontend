import { useEffect, useState } from "react";
import axios from "axios";

export default function Cart() {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);

  // -------------------------------
  // LOAD CART
  // -------------------------------
  const loadCart = () => {
    setLoading(true);
    axios
      .get("http://localhost:8080/api/cart", { withCredentials: true })
      .then((res) => {
        setCartItems(res.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  };

  useEffect(() => {
    loadCart();
  }, []);

  // -------------------------------
  // REMOVE SINGLE ITEM
  // -------------------------------
  const removeItem = async (itemId) => {
    await axios.delete(
      `http://localhost:8080/api/cart/item/${itemId}`,
      { withCredentials: true }
    );
    loadCart();
  };

  // -------------------------------
  // CLEAR CART
  // -------------------------------
  const clearCart = async () => {
    await axios.delete(
      "http://localhost:8080/api/cart/clear",
      { withCredentials: true }
    );
    loadCart();
  };

  // -------------------------------
  // PLACE ORDER
  // -------------------------------
  const placeOrder = async () => {
    await axios.post(
      "http://localhost:8080/api/orders/place",
      {},
      { withCredentials: true }
    );
    alert("Order placed successfully");
    loadCart();
  };

  // -------------------------------
  // UI
  // -------------------------------
  if (loading) return <p>Loading cart...</p>;

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">My Cart</h1>

      {cartItems.length === 0 ? (
        <p className="text-gray-600">Your cart is empty</p>
      ) : (
        <>
          <div className="space-y-4">
            {cartItems.map((item) => (
              <div
                key={item.id}
                className="bg-white p-4 shadow rounded flex justify-between items-center"
              >
                <div>
                  <h2 className="font-semibold">{item.product.name}</h2>
                  <p className="text-sm text-gray-600">
                    Quantity: {item.quantity}
                  </p>
                  <p className="text-sm">
                    Price: ₹{item.product.price}
                  </p>
                </div>

                <button
                  onClick={() => removeItem(item.id)}
                  className="bg-red-600 text-white px-4 py-2 rounded"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>

          {/* ACTION BUTTONS */}
          <div className="flex gap-4 mt-6">
            <button
              onClick={placeOrder}
              className="bg-green-600 text-white px-6 py-3 rounded"
            >
              Place Order
            </button>

            <button
              onClick={clearCart}
              className="bg-gray-700 text-white px-6 py-3 rounded"
            >
              Clear Cart
            </button>
          </div>
        </>
      )}
    </div>
  );
}
