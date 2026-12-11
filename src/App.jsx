
import Navbar from "./components/Navbar";
import CourseCard from "./components/CourseCard";
import Footer from "./components/Footer";
import Home from "../src/pages/home";
import Dashboard from "../src/pages/dashboard";

function App() {
  return (
    <div className="min-h-screen bg-gray-100">

      {/* Navigation Bar */}
      <Navbar />
     
      <Dashboard />

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-6 py-10">

        {/* Welcome Section */}
        <section className="mb-10">
          <h1 className="text-3xl font-bold text-slate-800 mb-3">
            Welcome to LMS Zone
          </h1>

          <p className="text-gray-600">
            Learn, Grow and Succeed with Bahar University.
          </p>
        </section>

        {/* Courses Section */}
        <section>
          <h2 className="text-2xl font-bold text-slate-800 mb-6">
            Available Courses
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

            <CourseCard
              title="Web Development"
              teacher="Mr. Ahmad"
              students={35}
            />

            <CourseCard
              title="Database Systems"
              teacher="Ms. Sara"
              students={28}
            />

            <CourseCard
              title="Artificial Intelligence"
              teacher="Mr. Ali"
              students={40}
            />

            <CourseCard
              title="Data Structure"
              teacher="Mr. Ali"
              students={40}
            />

          </div>
        </section>

      </main>

      {/* Footer */}
      <Footer />

    </div>
  );
}

export default App;
