import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function Login({ setUserRole }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        "http://localhost:8080/api/auth/login",
        { email, password },
        { withCredentials: true } // send HttpOnly cookie
      );

      // After login, fetch user role
      const userRes = await axios.get("http://localhost:8080/api/auth/me", { withCredentials: true });
      setUserRole(userRes.data.role);

      if (userRes.data.role === "ADMIN") navigate("/admin-dashboard");
      else navigate("/user-dashboard");
    } catch (err) {
      setError("Invalid credentials");
      console.error(err);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <form onSubmit={handleLogin} className="bg-white p-10 rounded shadow-md w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6 text-center">Login</h2>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full p-3 border mb-4 rounded"
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full p-3 border mb-4 rounded"
          required
        />

        {error && <p className="text-red-500 mb-4">{error}</p>}

        <button className="w-full bg-black text-white p-3 rounded hover:bg-gray-800">Login</button>
      </form>
    </div>
  );
}
