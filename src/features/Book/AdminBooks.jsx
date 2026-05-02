import { useEffect, useState } from "react";
import API from "../../services/api";
import Navbar from "../../components/Navbar";
import Sidebar from "../../components/Sidebar";
import { useNavigate } from "react-router-dom";

function AllBooks() {
  const [books, setBooks] = useState([]);
  const navigate = useNavigate(); // ✔ correct place

  const fetchBooks = async () => {
    try {
      const res = await API.get("/Book");
      setBooks(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  // 🔥 DELETE
  const handleDelete = async (bookId) => {
    const qty = prompt("Enter quantity to remove:");

    if (!qty) return;

    try {
      await API.post("/Book/delete", {
        bookId: bookId,
        quantityToRemove: parseInt(qty),
      });

      alert("Updated successfully");
      fetchBooks(); // refresh
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="flex">
      <Sidebar />

      <div className="flex-1 ml-64 bg-gray-100 min-h-screen">
        <Navbar />

        <div className="p-6">
          <h1 className="text-3xl font-bold mb-6 text-gray-800">
            All Books
          </h1>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {books.map((book) => (
              <div
                key={book.bookId}
                className="bg-white rounded-2xl shadow-md hover:shadow-xl transition overflow-hidden flex flex-col"
              >
                {/* Image */}
                <div className="h-52 w-full bg-gray-200">
                  <img
                    src={`https://localhost:7169${book.imageUrl}`}
                    alt="book"
                    className="h-full w-full object-cover"
                  />
                </div>

                {/* Content */}
                <div className="p-4 flex flex-col items-center text-center flex-grow">
                  <h2 className="text-lg font-bold text-gray-800">
                    {book.bookName}
                  </h2>

                  <p className="text-sm text-gray-500 mt-1">
                    {book.author}
                  </p>

                  <p className="text-xs text-blue-500 mt-1">
                    {book.category}
                  </p>

                  <p className="text-sm font-semibold mt-2">
                    Qty: {book.quantity}
                  </p>
                </div>

                {/* Actions */}
                <div className="flex justify-center gap-4 p-3 border-t">
                  {/* EDIT */}
                  <button
                    onClick={() =>
                      navigate(`/admin/edit/${book.bookId}`)
                    }
                    className="flex items-center gap-2 bg-yellow-400 hover:bg-yellow-500 text-white px-3 py-1 rounded text-sm"
                  >
                    <i className="fas fa-edit"></i>
                    Edit
                  </button>

                  {/* DELETE */}
                  <button
                    onClick={() => handleDelete(book.bookId)}
                    className="flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-sm"
                  >
                    <i className="fas fa-trash"></i>
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default AllBooks;