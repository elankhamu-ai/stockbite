
function Header() {
  return (
    <header className="bg-gray-950 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 py-5 flex items-center justify-between">

        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-orange-500 rounded-2xl flex items-center justify-center text-2xl shadow-lg">
            🍴
          </div>

          <div>
            <h1 className="text-2xl font-bold">
              Stock<span className="text-orange-400">Bite</span>
            </h1>

            <p className="text-gray-400 text-xs">
              Restaurant Inventory
            </p>
          </div>
        </div>

        {/* Status */}
        <div className="hidden sm:flex items-center gap-2 bg-gray-800 px-4 py-2 rounded-full">
          <span className="w-2 h-2 bg-green-400 rounded-full"></span>
          <span className="text-sm text-gray-300">
            System Online
          </span>
        </div>

      </div>
    </header>
  );
}

export default Header;

