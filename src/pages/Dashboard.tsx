import StatCard from "../common/StatCard";

const Dashboard = () => {
  const dashboardStats = {
    users: 145,
    orders: 80,
    revenue: 32500,
  };

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-8 text-center text-gray-800">
        Admin Dashboard
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <StatCard
          title="Total Users"
          value={dashboardStats.users}
          colorClass="text-blue-600"
        />
        <StatCard
          title="Total Orders"
          value={dashboardStats.orders}
          colorClass="text-green-600"
        />
        <StatCard
          title="Revenue"
          value={`$${dashboardStats.revenue}`}
          colorClass="text-yellow-600"
        />
      </div>
    </div>
  );
};

export default Dashboard;
