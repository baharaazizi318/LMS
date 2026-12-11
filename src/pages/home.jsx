
function Home() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-16">

      {/* Hero Section */}
      <section className="bg-slate-900 rounded-2xl p-10 md:p-16 text-white">

        <div className="max-w-2xl">

          <p className="text-amber-400 font-semibold mb-4">
            Welcome to Bahar University
          </p>

          <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
            Learn Today, Build Your Future
          </h1>

          <p className="text-gray-300 text-lg leading-8 mb-8">
            Access your courses, learn from experienced teachers,
            and improve your skills through our Learning Management System.
          </p>

          <button className="bg-amber-500 hover:bg-amber-600 text-white px-7 py-3 rounded-lg font-semibold transition">
            Explore Courses
          </button>

        </div>

      </section>

      {/* Features Section */}
      <section className="mt-16">

        <h2 className="text-3xl font-bold text-slate-800 text-center mb-10">
          Why Choose Our LMS?
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          <div className="bg-white p-6 rounded-xl shadow-md">
            <h3 className="text-xl font-bold mb-3 text-slate-800">
              Online Learning
            </h3>
            <p className="text-gray-600 leading-7">
              Study your courses anytime and anywhere.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-md">
            <h3 className="text-xl font-bold mb-3 text-slate-800">
              Expert Teachers
            </h3>
            <p className="text-gray-600 leading-7">
              Learn from experienced university teachers.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-md">
            <h3 className="text-xl font-bold mb-3 text-slate-800">
              Track Progress
            </h3>
            <p className="text-gray-600 leading-7">
              Follow your learning progress and achievements.
            </p>
          </div>

        </div>

      </section>

    </div>
  );
}

export default Home;
