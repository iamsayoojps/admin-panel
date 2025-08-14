import { Link, useNavigate } from "react-router-dom";

const Sidebar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("admin-auth");
    navigate("/login");
  };

  return (
    <div className="w-64 h-screen bg-gray-800 text-white p-4 flex flex-col">
      <h2 className="text-2xl font-bold mb-6">Admin Panel</h2>

      <nav className="flex flex-col gap-5 mb-20">
        <Link to="/" className="hover:text-blue-400">
          Dashboard
        </Link>
        <Link to="/products/all" className="hover:text-blue-400">
          Products
        </Link>
        <Link to="/users" className="hover:text-blue-400">
          Users
        </Link>
        <Link to="/orders" className="hover:text-blue-400">
          Orders
        </Link>
      </nav>

      <button
        onClick={handleLogout}
        className="bg-red-600 hover:bg-red-700 text-white py-2 rounded"
      >
        Logout
      </button>
    </div>
  );
};

export default Sidebar;
