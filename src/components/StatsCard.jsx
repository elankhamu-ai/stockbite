
function StatsCard({ title, value, icon, color }) {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-md border border-orange-100 hover:shadow-xl hover:-translate-y-1 transition duration-300">

      <div className="flex items-center justify-between">

        <div>
          <p className="text-gray-500 text-sm font-medium">
            {title}
          </p>

          <h2 className="text-4xl font-bold text-gray-900 mt-2">
            {value}
          </h2>
        </div>

        <div
          className={`${color} w-14 h-14 rounded-2xl flex items-center justify-center text-2xl shadow-md`}
        >
          {icon}
        </div>

      </div>

      <div className="mt-5 h-1 bg-orange-100 rounded-full">
        <div className="h-1 bg-orange-500 rounded-full w-2/3"></div>
      </div>

    </div>
  );
}

export default StatsCard;

