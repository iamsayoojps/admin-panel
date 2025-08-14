import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

interface User {
  id: string;
  name: string;
  email: string;
}

const UserListPage = () => {
  const [users, setUsers] = useState<User[]>([]);

  useEffect(() => {
    // Mock data
    const mockUsers = [
      { id: "1", name: "Sayooj", email: "sayoojps@gmail.com" },
      { id: "2", name: "Batman", email: "brucewane@gmail.com" },
      { id: "3", name: "Sayu", email: "sayu@gmail.com" },
    ];
    setUsers(mockUsers);
  }, []);

  return (
    <div className="max-w-3xl mx-auto mt-10 p-6 bg-white shadow rounded">
      <h2 className="text-xl font-bold mb-4 text-center">All Users</h2>
      <table className="w-full table-auto border">
        <thead>
          <tr className="bg-gray-100 text-left">
            <th className="border px-4 py-2">ID</th>
            <th className="border px-4 py-2">Name</th>
            <th className="border px-4 py-2">Email</th>
            <th className="border px-4 py-2">Action</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td className="border px-4 py-2">{user.id}</td>
              <td className="border px-4 py-2">{user.name}</td>
              <td className="border px-4 py-2">{user.email}</td>
              <td className="border px-4 py-2">
                <Link
                  to={`/users/view/${user.id}`}
                  className="text-blue-600 hover:underline"
                >
                  View
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default UserListPage;
