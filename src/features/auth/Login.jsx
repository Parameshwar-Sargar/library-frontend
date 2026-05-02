import { useState } from "react";
import API from "../../services/api";
import { useNavigate } from "react-router-dom";

function Login() {
  const [mailId, setMailId] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    setError("");

    if (!mailId || !password) {
      setError("Please fill all fields");
      return;
    }

    try {
      const res = await API.post("/auth/login", {
        mailId,
        password,
      });

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.role);

      // 🔥 Role based navigation
      if (res.data.role === "Admin") {
        navigate("/admin");
      } else {
        navigate("/user");
      }
    } catch (err) {
      console.log(err);
      setError("Invalid email or password");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-purple-700 via-indigo-600 to-blue-500 px-4">
      
      <div className="w-full max-w-sm bg-white/20 backdrop-blur-xl p-8 rounded-2xl shadow-2xl border border-white/30">

        {/* Title */}
        <h2 className="text-3xl font-bold text-white text-center mb-6">
          Welcome Back 👋
        </h2>

        {/* Error */}
        {error && (
          <p className="text-red-300 text-sm text-center mb-3">{error}</p>
        )}

        {/* Email */}
        <input
          type="email"
          placeholder="Enter Email"
          value={mailId}
          onChange={(e) => setMailId(e.target.value)}
          className="w-full p-3 mb-4 rounded-lg bg-white/30 text-white placeholder-white outline-none focus:ring-2 focus:ring-white"
        />

        {/* Password */}
        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full p-3 mb-4 rounded-lg bg-white/30 text-white placeholder-white outline-none focus:ring-2 focus:ring-white"
        />

        {/* Button */}
        <button
          onClick={handleLogin}
          className="w-full bg-black text-white py-3 rounded-lg font-semibold hover:bg-gray-900 transition duration-300"
        >
          Login
        </button>

        {/* 🔥 Signup Link */}
        <p className="text-white text-center mt-5 text-sm">
          Don't have an account?{" "}
          <span
            onClick={() => navigate("/register")}
            className="underline cursor-pointer font-semibold hover:text-gray-200"
          >
            Sign Up
          </span>
        </p>

      </div>
    </div>
  );
}

export default Login;