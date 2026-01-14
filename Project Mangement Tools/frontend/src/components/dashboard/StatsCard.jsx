export default function StatsCard({ title, value, icon: Icon, color = "blue" }) {
  const colors = {
    blue: "bg-blue-100 text-blue-700",
    green: "bg-green-100 text-green-700",
    purple: "bg-purple-100 text-purple-700",
    red: "bg-red-100 text-red-700",
    yellow: "bg-yellow-100 text-yellow-700",
  };

  return (
    <div className="bg-white p-5 rounded-lg shadow border hover:shadow-md transition">
      <div className="flex items-center gap-4">
        {Icon && (
          <div
            className={`w-12 h-12 rounded-full flex items-center justify-center text-2xl ${colors[color]}`}
          >
            <Icon />
          </div>
        )}

        <div>
          <p className="text-gray-500 text-sm">{title}</p>
          <h3 className="text-2xl font-semibold">{value}</h3>
        </div>
      </div>
    </div>
  );
}
