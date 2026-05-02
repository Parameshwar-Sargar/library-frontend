import Navbar from "../../components/Navbar";
import Sidebar from "../../components/Sidebar";

function AdminDashboard() {
  return (
    <>    
    <Navbar />
    <Sidebar />
    <div className="flex justify-center items-center h-screen bg-gray-200">
      <h1 className="text-3xl font-bold">Admin Dashboard 🛠️</h1>
    </div>
    </>
  );
}

export default AdminDashboard;