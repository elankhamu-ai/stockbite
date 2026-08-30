
function Footer() {
  return (
    <footer className="mt-12 bg-gray-950 text-white">
      <div className="max-w-7xl mx-auto px-4 py-8">

        <div className="flex flex-col md:flex-row items-center justify-between gap-6">

          {/* Brand */}
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 bg-orange-500 rounded-xl flex items-center justify-center text-xl">
              🍴
            </div>

            <div>
              <h2 className="font-bold text-lg">
                Stock<span className="text-orange-400">Bite</span>
              </h2>

              <p className="text-gray-500 text-sm">
                Smart restaurant inventory management
              </p>
            </div>
          </div>

          {/* Links */}
          <div className="flex gap-6 text-sm text-gray-400">
            <a href="#" className="hover:text-orange-400 transition">
              Dashboard
            </a>

            <a href="#" className="hover:text-orange-400 transition">
              Inventory
            </a>

            <a href="#" className="hover:text-orange-400 transition">
              Reports
            </a>
          </div>

        </div>

        <div className="border-t border-gray-800 mt-7 pt-5 text-center">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} StockBite. All rights reserved.
          </p>
        </div>

      </div>
    </footer>
  );
}

export default Footer;
