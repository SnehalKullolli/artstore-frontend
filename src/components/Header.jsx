import { Link, useNavigate } from "react-router-dom";
//import homeBg from "../assets/bgimage.jpg";

import axios from "axios";

export default function Header({ userRole, setUserRole }) {
  const navigate = useNavigate();
  const handleLogout = async () => {
    try {
      await axios.post(
        "http://localhost:8080/api/auth/logout",
        {},
        { withCredentials: true }
      );
      setUserRole(null);
      navigate("/login");
    } catch (err) {
      console.error("Logout failed", err);
    }
  };
  return (
    <header
      className="
        w-full 
        flex justify-between items-center 
        px-8 py-4 
        bg-radial  
        
        from-violet-950
    via-purple-950
    
    to-blue-950
        shadow-lg 
        
        text-white 
        backdrop-blur-md
      "
      /* style={{ backgroundImage: `url(${homeBg})` }} // remove if not needed */
    >
      {/* LEFT SECTION — BRAND */}
      <div className="flex items-center gap-4">
        <img
          src="/logo.png"
          alt="logo"
          className="w-12 h-12 rounded-full shadow-md"
        />

        <div>
          <h1 className="text-3xl font-bold font-['Playfair_Display'] tracking-wide">
            Whispering Art
          </h1>
          <h3 className="text-sm opacity-80 font-['Cormorant_Garamond'] italic tracking-wide">
            Art that whispers to the soul
          </h3>
        </div>
      </div>

      {/* NAV LINKS */}
      <nav className="flex items-center gap-8 text-lg font-['Inter']">
        <Link
          className="hover:text-gray-200 transition-all duration-200"
          to="/"
        >
          Home
        </Link>
        <Link
          className="hover:text-gray-200 transition-all duration-200"
          to="/about"
        >
          About
        </Link>
        <Link
          className="hover:text-gray-200 transition-all duration-200"
          to="/contact"
        >
          Contact
        </Link>
        <Link
          className="hover:text-gray-200 transition-all duration-200"
          to="/gallery"
        >
          Gallery
        </Link>
        <Link
          className="hover:text-gray-200 transition-all duration-200"
          to="/policies"
        >
          Policies
        </Link>

        {/*  AUTH LINKS */}
        {!userRole ? (
          <>
            <Link
              className="hover:text-gray-200 transition-all duration-200"
              to="/register"
            >
              Register
            </Link>
            <Link
              className="hover:text-gray-200 transition-all duration-200"
              to="/login"
            >
              Login
            </Link>
          </>
        ) : (
          <>
            {userRole === "ADMIN" && (
              <Link to="/admin-dashboard">Dashboard</Link>
            )}

            {userRole === "USER" && <Link to="/user-dashboard">Dashboard</Link>}

            <button
              onClick={handleLogout}
              /* className="px-4 py-1 bg-white text-black rounded-xl hover:bg-gray-200" */
              className="hover:text-gray-200 transition-all duration-200"
            >
              Logout
            </button>
          </>
        )}
      </nav>
    </header>
  );
}
