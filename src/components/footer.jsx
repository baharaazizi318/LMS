
function Footer() {
  return (
    <footer className="bg-slate-900 text-white mt-16">

      <div className="max-w-6xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-3 gap-8">

        {/* University Information */}
        <div>
          <h2 className="text-xl font-bold text-amber-400 mb-4">
            Bahar University
          </h2>

          <p className="text-gray-300 leading-7">
            Welcome to Bahar University LMS.
            Learn new skills and build your future with us.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold mb-4">
            Quick Links
          </h3>

          <ul className="space-y-3 text-gray-300">
            <li className="hover:text-amber-400 cursor-pointer">Home</li>
            <li className="hover:text-amber-400 cursor-pointer">Courses</li>
            <li className="hover:text-amber-400 cursor-pointer">About</li>
            <li className="hover:text-amber-400 cursor-pointer">Contact</li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-lg font-semibold mb-4">
            Contact Us
          </h3>

          <p className="text-gray-300 mb-2">
            Email: info@baharuniversity.com
          </p>

          <p className="text-gray-300">
            Phone: +93 700 000 000
          </p>
        </div>

      </div>

      {/* Copyright */}
      <div className="border-t border-gray-700 text-center py-5 text-gray-400">
        © 2026 Bahar University. All Rights Reserved.
      </div>

    </footer>
  );
}

export default Footer;
