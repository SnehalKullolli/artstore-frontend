import { useEffect, useRef, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

axios.defaults.withCredentials = true;

export default function AdminDashboard() {
  const [activePage, setActivePage] = useState("products");
  const [selectedOrderId, setSelectedOrderId] = useState(null);
  const navigate = useNavigate();
   const logout = async () => {
    await axios.post("http://localhost:8080/api/auth/logout", {}, { withCredentials: true });
    navigate("/login");
  };

  return (
    <div className="min-h-screen flex bg-gray-100">
      {/* Sidebar */}
      <aside /* className="w-64 bg-black text-white p-6" */className="
    w-64
    text-white
    p-6
    bg-gradient-to-b from-blue-950
    via-purple-950

    to-violet-950
    shadow-xl
  ">
        <h2 className="text-2xl font-bold mb-10">Admin Panel</h2>

        <ul className="space-y-4">
          <li onClick={() => setActivePage("products")} className={navClass(activePage === "products")}>
            Products
          </li>
          <li onClick={() => setActivePage("orders")} className={navClass(activePage === "orders")}>
            Orders
          </li>
          <li onClick={() => setActivePage("messages")} className={navClass(activePage === "messages")}>
            Messages
          </li>

          <li
            /* className="cursor-pointer p-2 rounded bg-red-600 text-center mt-10" */
            className="
    cursor-pointer
    p-2
    rounded
    text-center
    mt-10
    bg-white/20
    hover:bg-white/30
    transition-all
    duration-200
  "
            onClick={logout}
          >
            Logout
          </li>
          
        </ul>
      </aside>
      

      {/* Content */}
      <main className="flex-1 p-10">
        {activePage === "products" && <Products />}
        {activePage === "orders" && (
          <Orders
            setSelectedOrderId={setSelectedOrderId}
            setActivePage={setActivePage}
          />
        )}
        {activePage === "order-items" && (
          <OrderItems orderId={selectedOrderId} />
        )}
        {activePage === "messages" && <Messages />}
      </main>
    </div>
  );
}


const navClass = (active) =>
  `
  cursor-pointer
  p-2
  rounded
  transition-all
  duration-200
  ${
    active
      ? "bg-white text-indigo-700 font-semibold"
      : "hover:bg-white/20"
  }
  `;

function Products() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ name: "", category:"", price: "", description: "",image:null });
  const fileInputRef = useRef();
  
const [preview, setPreview] = useState(null);
const [refresh, setRefresh] = useState(false);
const fetchProducts = async () => {
  try {
    const res = await axios.get("http://localhost:8080/api/products");
    setProducts(res.data);
  } catch (error) {
    console.error(error);
  }
};

  useEffect(() => {
    fetchProducts();
  }, [refresh]);
   
  
  const addProduct = async (e) => {
  e.preventDefault();
  
  if (!form.name.trim()) {
    alert("Product name is required");
    return;
  }

  if (!isNaN(form.name)) {
    alert("Product name cannot be only numbers");
    return;
  }
  

  if (!form.category.trim()) {
    alert("Category cannot be empty");
    return;
  }
  if (!isNaN(form.category)) {
    alert("Category name cannot be only numbers");
    return;
  }
  


  if (!form.image) {
    alert("Please select an image");
    return;
  }

  const formData = new FormData();
  formData.append("name", form.name);
  formData.append("price", form.price);
  formData.append("category", form.category);
  formData.append("description", form.description);
  formData.append("image", form.image); // 🔥 matches backend

  await axios.post(
    "http://localhost:8080/api/products",
    formData,
    
  );

  alert("Product added");
  // Reset form and preview
  setForm({ name: "", category:"", price: "", description: "",image:null });
 setPreview(null); 
 // Reset file input
  fileInputRef.current.value = null;
  setRefresh(prev => !prev);
};
// EDIT PRODUCT
  const [editingProduct, setEditingProduct] = useState(null);
  const [editForm, setEditForm] = useState({
    name: "",
    price: "",
    category: "",
    description: "",
  });
  const [editImage, setEditImage] = useState(null);
  const [editPreview, setEditPreview] = useState(null);

  // START EDIT
  const startEdit = (p) => {
    setEditingProduct(p.id);
    setEditForm({
      name: p.name,
      price: p.price,
      category: p.category,
      description: p.description,
    });
    setEditPreview(p.imageUrl);
    setEditImage(null);
  };
  // SAVE EDIT
  const saveEdit = async () => {
  const formData = new FormData();

  formData.append("name", editForm.name);
  formData.append("price", editForm.price);
  formData.append("category", editForm.category);
  formData.append("description", editForm.description);

  // ⭐ only add image if user selected new image
  if (editImage) {
    formData.append("image", editImage);
  }

  await axios.put(
    `http://localhost:8080/api/products/${editingProduct}`,
    formData,
    {
      headers: { "Content-Type": "multipart/form-data" }
    }
  );

  alert("Product updated");
  setEditingProduct(null);
  setEditImage(null);
  setEditPreview(null);
  setRefresh(prev => !prev);
};

  const deleteProduct = (id) => {
    axios.delete(`http://localhost:8080/api/products/${id}`).then(() => {
      setProducts(products.filter(p => p.id !== id));
      setRefresh(prev => !prev);
    });
  };

  return (
    <>
      <h1 className="text-3xl font-bold mb-6">Products</h1>

      
      <form
  onSubmit={addProduct}
  className="bg-white p-8 rounded-2xl shadow-xl max-w-xl mb-12 space-y-5 border"
>
  <h2 className="text-2xl font-bold text-gray-800 text-center">
    Add New Product
  </h2>

  {/* Product Name */}
  <div>
    <label className="block text-sm font-medium text-gray-700 mb-1">
      Product Name
    </label>
    <input
      className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
      placeholder="Enter product name"
      value={form.name}
      onChange={(e) => setForm({ ...form, name: e.target.value })}
    />
  </div>

  {/* Price */}
  <div>
    <label className="block text-sm font-medium text-gray-700 mb-1">
      Price (₹)
    </label>
    <input
      type="number"
      className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
      placeholder="Enter price"
      value={form.price}
      onChange={(e) => setForm({ ...form, price: e.target.value })}
    />
  </div>

  {/* Category */}
  <div>
    <label className="block text-sm font-medium text-gray-700 mb-1">
      Category
    </label>
    <input
      className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
      placeholder="Painting, Sketch, Digital Art..."
      value={form.category}
      onChange={(e) => setForm({ ...form, category: e.target.value })}
    />
  </div>

  {/* Description */}
  <div>
    <label className="block text-sm font-medium text-gray-700 mb-1">
      Description
    </label>
    <textarea
      rows="3"
      className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
      placeholder="Short product description"
      value={form.description}
      onChange={(e) => setForm({ ...form, description: e.target.value })}
    />
  </div>

  {/* Image Upload */}
  <div>
    <label className="block text-sm font-medium text-gray-700 mb-2">
      Product Image
    </label>

    <div className="flex items-center gap-5">
      {/* Preview */}
      <div className="w-28 h-28 rounded-xl border bg-gray-100 overflow-hidden flex items-center justify-center shadow-inner">
        {preview ? (
          <img
            src={preview}
            alt="Preview"
            className="w-full h-full object-cover"
          />
        ) : (
          <span className="text-gray-400 text-sm">Preview</span>
        )}
      </div>

      {/* File Input */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        className="
          block w-full text-sm text-gray-600
          file:mr-4 file:py-2 file:px-4
          file:rounded-lg file:border-0
          file:bg-indigo-600 file:text-white
          file:font-semibold
          hover:file:bg-indigo-700
        "
        onChange={(e) => {
          const file = e.target.files[0];
          setForm({ ...form, image: file });
          setPreview(URL.createObjectURL(file));
        }}
      />
    </div>
  </div>

  {/* Submit Button */}
  <button
    type="submit"
    className="
      w-full py-3 rounded-xl
      bg-gradient-to-r from-blue-950
    via-purple-950

    to-violet-950
    
      text-white font-semibold text-lg
      hover:from-indigo-700 hover:to-purple-700
      transition-all duration-300
      shadow-lg
    "
  >
    Add Product
  </button>
</form>


      
      <div className="bg-white p-6 rounded shadow overflow-x-auto">
  <table className="w-full border-collapse">
    <thead>
      <tr className="bg-gray-100 text-left">
        <th className="border p-3">ID</th>
        <th className="border p-3">Name</th>
        <th className="border p-3">Price (₹)</th>
        <th className="border p-3">Category</th>
        <th className="border p-3">Description</th>
        <th className="border p-3 text-center">Action</th>
      </tr>
    </thead>

    <tbody>
      {products.length === 0 ? (
        <tr>
          <td colSpan="6" className="text-center p-4 text-gray-500">
            No products found
          </td>
        </tr>
      ) : (
        products.map((p,index) => (
          <tr key={p.id} className="hover:bg-gray-50">
            <td className="border p-3">{index + 1}</td>
           
            <td className="border p-3 font-medium">{p.name}</td>
            <td className="border p-3">₹ {p.price}</td>
            <td className="border p-3">{p.category}</td>
            <td className="border p-3 max-w-xs truncate">
              {p.description}
            </td>
            <td className="border p-3 text-center">
  <div className="flex justify-center gap-4">
    <button
      onClick={() => startEdit(p)}
      className="text-blue-600 hover:text-blue-800 font-medium"
    >
      Edit
    </button>

    <button
      onClick={() => deleteProduct(p.id)}
      className="text-red-600 hover:text-red-800 font-medium"
    >
      Delete
    </button>
  </div>
</td>

          </tr>
        ))
      )}
    </tbody>
  </table>
</div>
{/* ================= EDIT MODAL ================= */}
      {editingProduct && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
          <div className="bg-white p-6 rounded-xl w-full max-w-lg space-y-4">

            <h2 className="text-xl font-bold">Edit Product</h2>

            <input
              className="w-full border p-2 rounded"
              value={editForm.name}
              onChange={(e) =>
                setEditForm({ ...editForm, name: e.target.value })
              }
            />

            <input
              type="number"
              className="w-full border p-2 rounded"
              value={editForm.price}
              onChange={(e) =>
                setEditForm({ ...editForm, price: e.target.value })
              }
            />

            <input
              className="w-full border p-2 rounded"
              value={editForm.category}
              onChange={(e) =>
                setEditForm({ ...editForm, category: e.target.value })
              }
            />

            <textarea
              className="w-full border p-2 rounded"
              value={editForm.description}
              onChange={(e) =>
                setEditForm({
                  ...editForm,
                  description: e.target.value,
                })
              }
            />

            <div className="flex gap-4 items-center">
              <img
                src={editPreview}
                className="w-24 h-24 object-cover rounded border"
              />
              <input
                type="file"
                accept="image/*"
                onChange={(e) => {
                  const file = e.target.files[0];
                  setEditImage(file);
                  setEditPreview(URL.createObjectURL(file));
                }}
              />
            </div>

            <div className="flex justify-end gap-3">
              <button
                onClick={() => setEditingProduct(null)}
                className="px-4 py-2 border rounded"
              >
                Cancel
              </button>
              <button
                onClick={saveEdit}
                className="px-4 py-2 bg-indigo-700 text-white rounded"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    

    </>
  );
}

function Orders({ setSelectedOrderId, setActivePage }) {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:8080/api/orders/all").then(res => setOrders(res.data));
  }, []);
  const fetchOrders = async () => {
    const res = await axios.get("http://localhost:8080/api/orders/all");
    setOrders(res.data);
  };
  const deleteOrder = async (orderId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this order and its items?"
    );

    if (!confirmDelete) return;

    try {
      await axios.delete(`http://localhost:8080/api/orders/${orderId}`);

      // remove from UI
      setOrders(prev => prev.filter(o => o.id !== orderId));

      alert("Order deleted successfully");
    } catch (err) {
      console.error(err);
      alert("Failed to delete order");
    }
  };
  
return (
    <>
      <h1 className="text-3xl font-bold mb-6">All Orders</h1>

      <div className="bg-white p-6 rounded shadow">
        {orders.length === 0 ? (
          <p className="text-gray-500 text-center">No orders found</p>
        ) : (
          orders.map(o => (
            <div
              key={o.id}
              className="flex justify-between items-center border-b p-3"
            >
              <span>
                <b>Order #{o.id}</b> — {o.user.email}
              </span>

              <div className="flex gap-4">
                <button
                  className="text-blue-600 hover:underline"
                  onClick={() => {
                    setSelectedOrderId(o.id);
                    setActivePage("order-items");
                  }}
                >
                  View Items
                </button>

                <button
                  className="text-red-600 hover:underline"
                  onClick={() => deleteOrder(o.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </>
  );
}


function OrderItems({ orderId }) {
  const [items, setItems] = useState([]);

  useEffect(() => {
    axios
      .get(`http://localhost:8080/api/order-items/admin/order/${orderId}`)
      .then(res => setItems(res.data));
  }, [orderId]);

  const deleteItem = (id) => {
    axios.delete(`http://localhost:8080/api/order-items/${id}`).then(() => {
      setItems(items.filter(i => i.id !== id));
    });
  };

  return (
    <>
      <h1 className="text-3xl font-bold mb-6">Order #{orderId} Items</h1>

      <div className="bg-white p-6 rounded shadow">
        {items.map(i => (
          <div key={i.id} className="flex justify-between border-b p-2">
            <span>{i.product.name} × {i.quantity}</span>
            <button onClick={() => deleteItem(i.id)} className="text-red-600">
              Delete
            </button>
          </div>
        ))}
      </div>
    </>
  );
}


function Messages() {
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:8080/api/contact/messages").then(res => setMessages(res.data));
  }, []);

  return (
    <>
      <h1 className="text-3xl font-bold mb-6">Messages</h1>

      <div className="bg-white p-6 shadow rounded">
        <table className="w-full border">
          <thead className="bg-gray-200">
            <tr>
              <th className="border p-2">Name</th>
              <th className="border p-2">Email</th>
              <th className="border p-2">Message</th>
            </tr>
          </thead>
          <tbody>
            {messages.map(m => (
              <tr key={m.id}>
                <td className="border p-2">{m.firstName} {m.lastName}</td>
                <td className="border p-2">{m.email}</td>
                <td className="border p-2">{m.message}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
