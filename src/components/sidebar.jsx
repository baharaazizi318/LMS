
function Sidebar() {
  return (
    <aside className="w-64 min-h-screen bg-slate-900 text-white p-6">

      {/* Logo */}
      <div className="mb-10">
        <h1 className="text-2xl font-bold text-blue-400">
          LMS Zone
        </h1>
        <p className="text-slate-400 text-sm mt-2">
          Bahar University
        </p>
      </div>

      {/* Menu */}
      <nav className="space-y-3">

        <a href="#" className="block bg-blue-600 p-3 rounded-lg">
          Dashboard
        </a>

        <a href="#" className="block p-3 rounded-lg hover:bg-slate-700">
          My Courses
        </a>

        <a href="#" className="block p-3 rounded-lg hover:bg-slate-700">
          Assignments
        </a>

        <a href="#" className="block p-3 rounded-lg hover:bg-slate-700">
          Grades
        </a>

        <a href="#" className="block p-3 rounded-lg hover:bg-slate-700">
          Schedule
        </a>

        <a href="#" className="block p-3 rounded-lg hover:bg-slate-700">
          Messages
        </a>

        <a href="#" className="block p-3 rounded-lg hover:bg-slate-700">
          Profile
        </a>

      </nav>

      {/* Logout */}
      <div className="mt-12">
        <button className="w-full text-left p-3 rounded-lg text-red-400 hover:bg-slate-700">
          Logout
        </button>
      </div>

    </aside>
  );
}

export default Sidebar;
