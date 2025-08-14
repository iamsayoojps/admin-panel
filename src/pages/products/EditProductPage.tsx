import { useParams } from "react-router-dom";
import { useState } from "react";
import InputField from "../../common/InputField";
import { CustomButton, BackButton } from "../../common/Buttons";
import AlertMessage from "../../common/AlertMessage";

const EditProductPage = () => {
  const { id } = useParams();

  const [formData, setFormData] = useState({
    id: id || "",
    title: "",
    price: "",
    category: "",
    description: "",
  });

  const [showAlert, setShowAlert] = useState(false);

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Updating:", formData);

    setShowAlert(true);
    setTimeout(() => setShowAlert(false), 3000);

    setFormData({
      id: "",
      title: "",
      price: "",
      category: "",
      description: "",
    });
  };

  return (
    <div className="max-w-lg mx-auto mt-10 bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-4 text-green-700 text-center">
        Edit Product
      </h2>

      {showAlert && (
        <AlertMessage
          message="✅ Product updated successfully!"
          type="success"
        />
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <InputField
          type="number"
          placeholder="Product ID"
          value={formData.id}
          onChange={(e) => handleChange("id", e.target.value)}
          disabled
        />
        <InputField
          placeholder="Product Title"
          value={formData.title}
          onChange={(e) => handleChange("title", e.target.value)}
        />
        <InputField
          type="number"
          placeholder="Price"
          value={formData.price}
          onChange={(e) => handleChange("price", e.target.value)}
        />
        <InputField
          placeholder="Category"
          value={formData.category}
          onChange={(e) => handleChange("category", e.target.value)}
        />
        <InputField
          placeholder="Description"
          value={formData.description}
          onChange={(e) => handleChange("description", e.target.value)}
        />
        <div className="flex justify-center gap-2 mt-6">
          <BackButton className="px-6 py-3 text-lg" />
          <CustomButton
            text="Update Product"
            type="submit"
            className="px-6 py-3 text-lg"
          />
        </div>
      </form>
    </div>
  );
};

export default EditProductPage;
