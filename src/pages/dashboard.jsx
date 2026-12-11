
function Dashboard() {
  return (
    <div className="min-h-screen bg-gray-100 p-8">

      {/* Dashboard Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-800">
          Student Dashboard
        </h1>
        <p className="text-gray-500 mt-2">
          Welcome back! Here is your learning overview.
        </p>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

        <div className="bg-white p-6 rounded-xl shadow">
          <h3 className="text-gray-500">My Courses</h3>
          <p className="text-3xl font-bold text-blue-600 mt-3">5</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <h3 className="text-gray-500">Assignments</h3>
          <p className="text-3xl font-bold text-orange-500 mt-3">3</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <h3 className="text-gray-500">Completed Courses</h3>
          <p className="text-3xl font-bold text-green-600 mt-3">2</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <h3 className="text-gray-500">Average Grade</h3>
          <p className="text-3xl font-bold text-purple-600 mt-3">85%</p>
        </div>

      </div>

      {/* Recent Activities */}
      <div className="bg-white p-6 rounded-xl shadow mt-8">
        <h2 className="text-xl font-bold text-slate-800 mb-5">
          Recent Activities
        </h2>

        <ul className="space-y-4 text-gray-600">
          <li>✓ Web Development course updated</li>
          <li>✓ Database assignment submitted</li>
          <li>✓ Artificial Intelligence lesson completed</li>
        </ul>
      </div>

    </div>
  );
}

export default Dashboard;
