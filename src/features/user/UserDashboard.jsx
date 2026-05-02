import Navbar from "../../components/Navbar";
import Sidebar from "../../components/Sidebar";
import { useEffect, useState } from "react";
import API from "../../services/api";

function UserDashboard() {

  const [books, setBooks] = useState([]);

  const fetchBooks = async () => {
    try {
      const res = await API.get("/Book");
      setBooks(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  // ✅ correct place
  useEffect(() => {
    fetchBooks();
  }, []);

  return (
    <div className="flex">

      <Sidebar />

      <div className="flex-1 ml-64 bg-gray-100 min-h-screen">

        <Navbar />

        <div className="p-6">

          <h1 className="text-2xl font-bold mb-6">Available Books</h1>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

            {books.map((book) => (
              <div
                key={book.bookId}
                className="bg-white p-5 rounded-xl shadow hover:shadow-lg transition"
              >

                <img
                  src={`https://localhost:7169${book.imageUrl}`}
                  alt="book"
                  className="h-40 w-full object-cover rounded mb-3"
                />

                <h2 className="text-lg font-semibold mb-2">
                  {book.bookName}
                </h2>

                <p className="text-sm text-gray-500">
                  {book.category}
                </p>

                <p className="text-sm">
                  Qty: {book.quantity}
                </p>

              </div>
            ))}

          </div>

        </div>
      </div>
    </div>
  );
}

export default UserDashboard;