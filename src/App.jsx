import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

import Header from "./components/Header";
import {Footer} from "./components/Footer";
// Pages
import Login from "./pages/Login";
import AdminDashboard from "./pages/AdminDashboard";
import UserDashboard from "./pages/UserDashboard";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Gallery from "./pages/Gallery";
import Policies from "./pages/Policies";
import CanvasPaintings from "./pages/CanvasPaintings";
import Sketches from "./pages/Sketches";
import WatercolorPaintings from "./pages/WatercolorPaintings"; 
import Register from "./pages/Register";
import ProductDetails from "./pages/ProductDetails";



// Protected Route Component
function ProtectedRoute({ children, allowedRoles, userRole }) {
  if (!userRole) return <Navigate to="/login" replace />;
  if (allowedRoles && !allowedRoles.includes(userRole)) return <Navigate to="/login" replace />;
  return children;
}

export default function App() {
  const [userRole, setUserRole] = useState(null); // USER or ADMIN
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is logged in via backend cookie
    axios
      .get("http://localhost:8080/api/auth/me", { withCredentials: true })
      .then((res) => {
        setUserRole(res.data.role); // backend returns { role: 'USER' } or { role: 'ADMIN' }
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) return <div>Loading...</div>;

  return (
    <Router>
      <Header userRole={userRole} setUserRole={setUserRole}/>
      <Routes>
         <Route path="/" element={<Home />}/>
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/policies" element={<Policies />} /> 
            <Route path="/register" element={<Register />} />
             <Route path="/products/:id" element={<ProductDetails />} />

            <Route path="/gallery/canvaspaintings" element={<CanvasPaintings />} />
      <Route path="/gallery/sketches" element={<Sketches />} />
      <Route path="/gallery/watercolorpaintings" element={<WatercolorPaintings/>} />


        <Route path="/login" element={<Login setUserRole={setUserRole} />} />


        <Route
          path="/admin-dashboard"
          element={
            <ProtectedRoute allowedRoles={["ADMIN"]} userRole={userRole}>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/user-dashboard"
          element={
            <ProtectedRoute allowedRoles={["USER"]} userRole={userRole}>
              <UserDashboard />
            </ProtectedRoute>
          }
        />

        <Route path="*" element={<Navigate to={userRole === "ADMIN" ? "/admin-dashboard" : "/user-dashboard"} />} />
      </Routes>
      <Footer/>
    </Router>
  );
}
