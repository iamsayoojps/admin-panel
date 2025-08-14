interface StatCardProps {
  title: string;
  value: number | string;
  colorClass: string;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, colorClass }) => {
  return (
    <div className="bg-white shadow-md rounded-xl p-6 hover:shadow-lg transition-shadow duration-300 text-center">
      <h2 className="text-gray-700 text-base font-semibold mb-2">{title}</h2>
      <p className={`text-3xl font-bold ${colorClass}`}>{value}</p>
    </div>
  );
};

export default StatCard;
