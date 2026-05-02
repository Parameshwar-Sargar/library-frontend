import { useEffect, useState } from "react";
import Navbar from "../../components/Navbar";
import Sidebar from "../../components/Sidebar";
import API from "../../services/api";
import { useParams } from "react-router-dom";

function AddBook() {
  const { id } = useParams();
  const isEdit = !!id;

  const [formData, setFormData] = useState({
    bookName: "",
    author: "",
    quantity: "",
    categoryName: "",
    image: null,
  });

  // 🔥 AUTO-FILL
  useEffect(() => {
    if (isEdit) {
      API.get("/Book")
        .then((res) => {
          const book = res.data.find((b) => b.bookId == id);

          if (book) {
            setFormData({
              bookName: book.bookName,
              author: book.author,
              quantity: book.quantity,
              categoryName: book.category,
              image: null,
            });
          }
        })
        .catch((err) => console.log(err));
    }
  }, [id]);

  const handleChange = (e) => {
    if (e.target.name === "image") {
      setFormData({ ...formData, image: e.target.files[0] });
    } else {
      setFormData({ ...formData, [e.target.name]: e.target.value });
    }
  };

  // 🔥 SUBMIT
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (isEdit) {
        await API.put("/Book/update", {
          bookId: id,
          ...formData,
        });

        alert("Book updated successfully");
      } else {
        const data = new FormData();
        data.append("BookName", formData.bookName);
        data.append("Author", formData.author);
        data.append("Quantity", formData.quantity);
        data.append("CategoryName", formData.categoryName);
        data.append("Image", formData.image);

        await API.post("/Book/add", data);

        alert("Book added successfully");
      }

      // reset
      setFormData({
        bookName: "",
        author: "",
        quantity: "",
        categoryName: "",
        image: null,
      });
    } catch (err) {
      console.log(err);
      alert("Error");
    }
  };

  return (
    <div className="flex">
      <Sidebar />

      <div className="flex-1 ml-64 bg-gray-100 min-h-screen">
        <Navbar />

        <div className="p-6 flex justify-center">
          <div className="bg-white shadow-lg rounded-2xl p-8 w-full max-w-lg">
            <h1 className="text-2xl font-bold mb-6 text-center">
              {isEdit ? "Edit Book" : "Add New Book"}
            </h1>

            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                name="bookName"
                placeholder="Book Name"
                value={formData.bookName}
                onChange={handleChange}
                className="w-full p-3 border rounded-lg"
                required
              />

              <input
                type="text"
                name="author"
                placeholder="Author Name"
                value={formData.author}
                onChange={handleChange}
                className="w-full p-3 border rounded-lg"
                required
              />

              <input
                type="number"
                name="quantity"
                placeholder="Quantity"
                value={formData.quantity}
                onChange={handleChange}
                className="w-full p-3 border rounded-lg"
                required
              />

              <input
                type="text"
                name="categoryName"
                placeholder="Category"
                value={formData.categoryName}
                onChange={handleChange}
                className="w-full p-3 border rounded-lg"
                required
              />

              {/* only for ADD */}
              {!isEdit && (
                <input
                  type="file"
                  name="image"
                  onChange={handleChange}
                  className="w-full"
                  required
                />
              )}

              <button className="w-full bg-blue-500 hover:bg-blue-600 text-white py-3 rounded-lg">
                {isEdit ? "Update Book" : "Add Book"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AddBook;