
function Navbar() {
  return (
    <header className="h-20 bg-white shadow-sm px-8 flex items-center justify-between">

      {/* Search */}
      <div className="w-80">
        <input
          type="text"
          placeholder="Search courses..."
          className="w-full bg-slate-100 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-6">

        {/* Notifications */}
        <button className="text-xl hover:text-blue-600">
          🔔
        </button>

        {/* Student Profile */}
        <div className="flex items-center gap-3">

          <div className="w-11 h-11 bg-blue-100 rounded-full flex items-center justify-center text-blue-700 font-bold">
            BA
          </div>

          <div>
            <h3 className="font-semibold text-slate-800">
              Bahar Azizi
            </h3>

            <p className="text-sm text-slate-500">
              Student
            </p>
          </div>

        </div>

      </div>

    </header>
  );
}

export default Navbar;
