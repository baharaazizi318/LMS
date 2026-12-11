
function Navbar() {
  return (
    <nav className="bg-slate-900 text-white px-8 py-4 flex justify-between items-center">

      {/* University Name */}
      <h2 className="text-2xl font-bold text-amber-400">
        Bahar University
      </h2>

      {/* Navigation Links */}
      <ul className="flex gap-8">
        <li className="hover:text-amber-400 cursor-pointer">Home</li>
        <li className="hover:text-amber-400 cursor-pointer">Courses</li>
        <li className="hover:text-amber-400 cursor-pointer">About</li>
        <li className="hover:text-amber-400 cursor-pointer">Contact</li>
      </ul>

      {/* Login Button */}
      <button className="bg-amber-500 hover:bg-amber-600 text-white px-5 py-2 rounded-lg">
        Login
      </button>

    </nav>
  );
}

export default Navbar;
