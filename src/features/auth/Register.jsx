import { useState } from "react";
import API from "../../services/api";
import { useNavigate } from "react-router-dom";

function Register() {
  const [userName, setUserName] = useState("");
  const [mailId, setMailId] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleRegister = async () => {
    try {
      await API.post("/auth/register", {
        userName,
        mailId,
        password,
      });

      alert("Registered Successfully");
      navigate("/");
    } catch (err) {
      alert("Register Failed");
    }
  };

  return (
    <div className="flex items-center justify-center h-screen bg-gradient-to-r from-green-400 to-blue-500">
      
      <div className="bg-white/20 backdrop-blur-lg p-8 rounded-xl shadow-lg w-80">
        
        <h2 className="text-2xl font-bold text-white mb-6 text-center">
          Register
        </h2>

        <input
          placeholder="Username"
          className="w-full p-2 mb-4 rounded bg-white/30 text-white"
          onChange={(e) => setUserName(e.target.value)}
        />

        <input
          placeholder="Email"
          className="w-full p-2 mb-4 rounded bg-white/30 text-white"
          onChange={(e) => setMailId(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full p-2 mb-4 rounded bg-white/30 text-white"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={handleRegister}
          className="w-full bg-black text-white py-2 rounded"
        >
          Register
        </button>
      </div>
    </div>
  );
}

export default Register;