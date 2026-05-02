import { useNavigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";

function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  let userName = "";
  if (token) {
    const decoded = jwtDecode(token);
    userName = decoded.name;
  }

  const handleLogout = () => {
      localStorage.removeItem("token");
       navigate("/", { replace: true });
   
  };

  return (
    <div className="flex items-center justify-between bg-white px-6 py-3 shadow">

      {/* LEFT SPACE */}
      <div className="w-1/4"></div>

      {/* 🔍 CENTER SEARCH */}
      <div className="w-1/2 flex justify-center">
        <div className="flex items-center w-full max-w-md border rounded-full px-4 py-2 bg-gray-100">
          <input
            type="text"
            placeholder="Search books..."
            className="w-full bg-transparent outline-none text-sm"
          />
          <i className="fas fa-search text-gray-500 ml-2"></i>
        </div>
      </div>

      {/* RIGHT USER */}
      <div className="w-1/4 flex justify-end items-center gap-4">
        <div className="flex items-center gap-2">
          <i className="fas fa-user text-gray-700"></i>
          <span className="text-sm">{userName}</span>
        </div>

        <button
          onClick={handleLogout}
          className="bg-red-500 text-white px-4 py-1 rounded hover:bg-red-600 flex items-center gap-2"
        >
          <i className="fas fa-sign-out-alt"></i>
          Logout
        </button>
      </div>
    </div>
  );
}

export default Navbar;