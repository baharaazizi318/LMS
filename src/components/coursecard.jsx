
function CourseCard({ title, teacher, students }) {
  return (
    <div className="bg-white shadow-lg rounded-xl p-6 border border-gray-200 hover:shadow-xl transition">

      <h2 className="text-xl font-bold text-slate-800 mb-3">
        {title}
      </h2>

      <p className="text-gray-600 mb-2">
        Teacher: {teacher}
      </p>

      <p className="text-gray-600 mb-4">
        Students: {students}
      </p>

      <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg">
        View Course
      </button>

    </div>
  );
}

export default CourseCard;
