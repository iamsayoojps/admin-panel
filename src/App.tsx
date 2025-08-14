import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Sidebar from "./components/Sidebar";
import Orders from "./pages/Orders";
import AllProductsPage from "./pages/products/AllProductsPage";
import AddProductPage from "./pages/products/AddProductPage";
import EditProductPage from "./pages/products/EditProductPage";
import ProductDetailPage from "./pages/products/ProductDetailPage";
import UserListPage from "./pages/users/UserListPage";
import UserDetailPage from "./pages/users/UserDetailPage";
import LoginPage from "./pages/LoginPage";

function App() {
  const location = useLocation();
  const isLoggedIn = localStorage.getItem("admin-auth") === "true";
  const isLoginPage = location.pathname === "/login";

  if (!isLoggedIn && !isLoginPage) {
    return <Navigate to="/login" />;
  }

  return (
    <div className="flex">
      {!isLoginPage && <Sidebar />}
      <div className="flex-1 p-6">
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/" element={<Dashboard />} />
          <Route path="/products" element={<Navigate to="/products/all" />} />
          <Route path="/products/all" element={<AllProductsPage />} />
          <Route path="/products/add" element={<AddProductPage />} />
          <Route path="/products/edit/:id" element={<EditProductPage />} />
          <Route path="/products/view/:id" element={<ProductDetailPage />} />
          <Route path="/users" element={<UserListPage />} />
          <Route path="/users/view/:id" element={<UserDetailPage />} />
          <Route path="/orders" element={<Orders />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;
