import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useEffect } from "react";
import AddBook from "./features/Book/AddBook";
import AdminBooks from "./features/Book/AdminBooks";

import Login from "./features/auth/Login";
import Register from "./features/auth/Register";
import UserDashboard from "./features/user/UserDashboard";
import AdminDashboard from "./features/Book/AdminDashboard";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {

  // 🔥 Back button block (important)
  useEffect(() => {
    window.history.pushState(null, "", window.location.href);

    window.onpopstate = function () {
      window.history.pushState(null, "", window.location.href);
    };
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />

         <Route
  path="/admin/add-book"
  element={
    <ProtectedRoute>
      <AddBook />
    </ProtectedRoute>
  }
/>

<Route
  path="/admin/edit/:id"
  element={
    <ProtectedRoute>
      <AddBook />
    </ProtectedRoute>
  }
/>

<Route
  path="/admin/books"
  element={
    <ProtectedRoute>
      <AdminBooks />
    </ProtectedRoute>
  }
/>


        <Route
          path="/user"
          element={
            <ProtectedRoute>
              <UserDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;