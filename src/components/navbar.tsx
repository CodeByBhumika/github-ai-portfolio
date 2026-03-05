import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-gray-900 text-white px-8 py-4 flex justify-between items-center">
      
      {/* Logo / Name */}
      <Link to="/" className="text-xl font-bold hover:text-gray-300">
        DevPortfolio
      </Link>

      {/* Navigation Links */}
      <div className="flex gap-6">
        <Link to="/" className="hover:text-gray-300">
          Home
        </Link>

        <a
          href="https://github.com/YOUR_USERNAME"
          target="_blank"
          className="hover:text-gray-300"
        >
          GitHub
        </a>

        <a
          href="https://linkedin.com"
          target="_blank"
          className="hover:text-gray-300"
        >
          LinkedIn
        </a>
      </div>
    </nav>
  );
}

export default Navbar;