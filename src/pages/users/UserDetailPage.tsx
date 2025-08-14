import { useParams } from "react-router-dom";
import { BackButton } from "../../common/Buttons";

const mockUsers = [
  { id: "1", name: "Sayooj", email: "sayoojps@gmail.com" },
  { id: "2", name: "Batman", email: "brucewane@gmail.com" },
  { id: "3", name: "Sayu", email: "sayu@gmail.com" },
];

const UserDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const user = mockUsers.find((u) => u.id === id);

  if (!user) {
    return <div className="text-center mt-10 text-red-500">User not found</div>;
  }

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded shadow">
      <h2 className="text-2xl font-bold mb-4 text-center">User Details</h2>
      <p className="mb-2">
        <strong>Name:</strong> {user.name}
      </p>
      <p className="mb-4">
        <strong>Email:</strong> {user.email}
      </p>

      <div className="flex justify-center gap-4 mt-6">
        <BackButton />
        <button className="bg-gradient-to-r from-orange-400 to-orange-600 text-white px-6 py-2 rounded shadow hover:from-orange-500 hover:to-orange-700 transition">
          🚫 Ban User
        </button>
      </div>
    </div>
  );
};

export default UserDetailPage;
