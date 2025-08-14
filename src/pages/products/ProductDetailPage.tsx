import { useParams } from "react-router-dom";
import { BackButton } from "../../common/Buttons";

const ProductDetailPage = () => {
  const { id } = useParams();

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50 px-4">
      <div className="bg-white shadow-md rounded-lg p-6 w-full max-w-md">
        <h2 className="text-2xl font-bold mb-4 text-center text-blue-700">
          Product Details
        </h2>
        <div className="text-gray-700 text-center">
          <p className="text-lg font-medium mb-2">Product ID:</p>
          <p className="text-xl font-semibold text-blue-600">{id}</p>
        </div>
        <div className="mt-6 text-center ">
          <p className="text-gray-500 text-sm">
            This product is one of the best products in the world....
          </p>
          <BackButton className="mt-4" />
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;
