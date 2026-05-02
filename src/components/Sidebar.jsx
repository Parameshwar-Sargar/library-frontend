import { useNavigate } from "react-router-dom";
import { useState } from "react";

function Sidebar() {
  const navigate = useNavigate();
  const role = localStorage.getItem("role");

  const [open, setOpen] = useState(false);

  return (
    <div className="w-64 h-screen bg-gray-900 text-white p-5 fixed">

      <h1 className="text-2xl font-bold mb-8 flex items-center gap-2">
        <i className="fas fa-book"></i> Library
      </h1>

      <ul className="space-y-5">

        <li
          className="cursor-pointer flex items-center gap-2 hover:text-gray-300"
          onClick={() => navigate("/user")}
        >
          <i className="fas fa-home"></i>
          Dashboard
        </li>

        {/* 🔥 Admin Dropdown */}
        {role === "Admin" && (
          <li>
            <div
              className="cursor-pointer flex items-center justify-between hover:text-gray-300"
              onClick={() => setOpen(!open)}
            >
              <span className="flex items-center gap-2">
                <i className="fas fa-book-open"></i>
                Manage Books
              </span>

              <i className={`fas fa-chevron-${open ? "up" : "down"}`}></i>
            </div>

            {/* Dropdown items */}
            {open && (
              <ul className="ml-6 mt-3 space-y-3 text-sm">

                <li
                  className="cursor-pointer hover:text-gray-400"
                  onClick={() => navigate("/admin/add-book")}
                >
                  Add Book
                </li>

                <li
                  className="cursor-pointer hover:text-gray-400"
                  onClick={() => navigate("/admin/books")}
                >
                  Get All Books
                </li>

              </ul>
            )}
          </li>
        )}

      </ul>
    </div>
  );
}

export default Sidebar;