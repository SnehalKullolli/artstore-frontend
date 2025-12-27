import { useEffect, useState } from "react";
import axios from "axios";

export default function MyOrders() {
  const [orders, setOrders] = useState([]);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [orderItems, setOrderItems] = useState([]);
  const [loadingItems, setLoadingItems] = useState(false);

  // Fetch user's orders
  useEffect(() => {
    axios
      .get("http://localhost:8080/api/orders/my", {
        withCredentials: true,
      })
      .then((res) => setOrders(res.data))
      .catch((err) => console.error(err));
  }, []);

  // Fetch items for selected order
  const fetchOrderItems = (order) => {
    setSelectedOrder(order);
    setLoadingItems(true);

    axios
      .get(
        `http://localhost:8080/api/order-items/order/${order.id}`,
        { withCredentials: true }
      )
      .then((res) => {
        setOrderItems(res.data);
        setLoadingItems(false);
      })
      .catch(() => setLoadingItems(false));
  };

  return (
    <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
      {/* ORDERS LIST */}
      <div className="md:col-span-1 border-r pr-4">
        <h2 className="text-xl font-bold mb-4">My Orders</h2>

        {orders.length === 0 && (
          <p className="text-gray-500">No orders placed yet</p>
        )}

        {orders.map((order) => (
          <div
            key={order.id}
            onClick={() => fetchOrderItems(order)}
            className={`p-3 mb-2 rounded cursor-pointer border
              ${selectedOrder?.id === order.id
                ? "bg-gray-200"
                : "hover:bg-gray-100"}`}
          >
            <p className="font-semibold">Order #{order.id}</p>
            <p className="text-sm text-gray-600">
              Date: {order.createdAt}
            </p>
            <p className="text-sm font-medium">
              Total: ₹{order.totalAmount}
            </p>
          </div>
        ))}
      </div>

      {/* ORDER ITEMS */}
      <div className="md:col-span-2">
        {!selectedOrder ? (
          <p className="text-gray-500">
            Select an order to view items
          </p>
        ) : loadingItems ? (
          <p>Loading items...</p>
        ) : (
          <div>
            <h2 className="text-xl font-bold mb-4">
              Order #{selectedOrder.id} Items
            </h2>

            {orderItems.length === 0 ? (
              <p>No items found</p>
            ) : (
              <table className="w-full border">
                <thead>
                  <tr className="bg-gray-200">
                    <th className="border p-2">Product</th>
                    <th className="border p-2">Price</th>
                    <th className="border p-2">Quantity</th>
                    <th className="border p-2">Subtotal</th>
                  </tr>
                </thead>
                <tbody>
                  {orderItems.map((item) => (
                    <tr key={item.id}>
                      <td className="border p-2">
                        {item.product.name}
                      </td>
                      <td className="border p-2">
                        ₹{item.price}
                      </td>
                      <td className="border p-2">
                        {item.quantity}
                      </td>
                      <td className="border p-2">
                        ₹{item.price * item.quantity}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
