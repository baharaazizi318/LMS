
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

function Dashboard() {
  return (
    <div className="min-h-screen bg-slate-100 flex">

      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="flex-1">

        {/* Navbar */}
        <Navbar />

        <main className="p-8">

          {/* Welcome */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-slate-800">
              Student Dashboard
            </h1>

            <p className="text-slate-500 mt-2">
              Welcome back! Here is your learning overview.
            </p>
          </div>

          {/* Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

            <div className="bg-white p-6 rounded-2xl shadow-sm">
              <p className="text-slate-500">My Courses</p>
              <h2 className="text-3xl font-bold mt-3">5</h2>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-sm">
              <p className="text-slate-500">Assignments</p>
              <h2 className="text-3xl font-bold mt-3">3</h2>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-sm">
              <p className="text-slate-500">Completed Courses</p>
              <h2 className="text-3xl font-bold mt-3">2</h2>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-sm">
              <p className="text-slate-500">Average Grade</p>
              <h2 className="text-3xl font-bold mt-3">85%</h2>
            </div>

          </div>

        </main>
      </div>
    </div>
  );
}

export default Dashboard;
