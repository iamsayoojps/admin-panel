import { useEffect, useState } from "react";

interface Order {
  id: string;
  userName: string;
  productName: string;
  quantity: number;
  totalPrice: number;
}

const Orders = () => {
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    const mockOrders = [
      {
        id: "ORD001",
        userName: "Sayooj",
        productName: "Jacket",
        quantity: 1,
        totalPrice: 79900,
      },
      {
        id: "ORD002",
        userName: "Batman",
        productName: "Dress",
        quantity: 2,
        totalPrice: 109800,
      },
    ];

    setOrders(mockOrders);
  }, []);

  return (
    <div className="max-w-5xl mx-auto mt-10 p-6 bg-white shadow rounded">
      <h2 className="text-xl font-bold mb-4 text-center">All Orders</h2>
      <table className="w-full table-auto border">
        <thead>
          <tr className="bg-gray-100">
            <th className="border px-4 py-2">Order ID</th>
            <th className="border px-4 py-2">User</th>
            <th className="border px-4 py-2">Product</th>
            <th className="border px-4 py-2">Quantity</th>
            <th className="border px-4 py-2">Total Price</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order) => (
            <tr key={order.id}>
              <td className="border px-4 py-2">{order.id}</td>
              <td className="border px-4 py-2">{order.userName}</td>
              <td className="border px-4 py-2">{order.productName}</td>
              <td className="border px-4 py-2">{order.quantity}</td>
              <td className="border px-4 py-2">
                ₹{order.totalPrice.toLocaleString()}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Orders;
