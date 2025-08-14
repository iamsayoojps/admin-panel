import { useState } from "react";
import { useNavigate } from "react-router-dom";
import InputField from "../common/InputField";
import { CustomButton } from "../common/Buttons";

const LoginPage = () => {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });
  const navigate = useNavigate();

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const { username, email, password } = formData;

    if (username && email && password) {
      localStorage.setItem("admin-auth", "true");
      navigate("/");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form
        onSubmit={handleLogin}
        className="bg-white p-6 rounded shadow-md w-full max-w-md space-y-4"
      >
        <h2 className="text-2xl font-bold mb-4 text-center">Admin Login</h2>

        <InputField
          placeholder="Username"
          value={formData.username}
          onChange={(e) => handleChange("username", e.target.value)}
        />
        <InputField
          type="email"
          placeholder="Email"
          value={formData.email}
          onChange={(e) => handleChange("email", e.target.value)}
        />
        <InputField
          type="password"
          placeholder="Password"
          value={formData.password}
          onChange={(e) => handleChange("password", e.target.value)}
        />
        <div className="flex justify-center">
          <CustomButton text="Login" type="submit" />
        </div>
      </form>
    </div>
  );
};

export default LoginPage;
