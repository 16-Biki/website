import { useState } from "react";
import { Link } from "react-router-dom";

function Header() {
  const [showInfo, setShowInfo] = useState(false);

  return (
    <header className="bg-blue-600 text-white p-4 flex justify-between items-center relative">
      <h1 className="text-xl font-bold">My Website</h1>
      <nav className="space-x-6 flex items-center relative">
        {/* Information dropdown */}
        <div
          className="relative"
          onMouseEnter={() => setShowInfo(true)}
          onMouseLeave={() => setShowInfo(false)}
        >
          <span className="hover:underline cursor-pointer">Information</span>

          {/* Dropdown info box */}
          {showInfo && (
            <div className="absolute left-0 mt-2 w-64 bg-white text-gray-800 p-3 rounded shadow-lg z-10">
              <h2 className="text-sm font-bold">Website Information</h2>
              <p className="text-xs">
                This website is built using React and Tailwind CSS. It has pages
                for Home, About, Contact, Signup, and Login.
              </p>
            </div>
          )}
        </div>
        <Link to="/home" className="hover:underline">
          Home
        </Link>
        <Link to="/about" className="hover:underline">
          About
        </Link>
        <Link to="/contact" className="hover:underline">
          Contact
        </Link>
        <Link to="/signup" className="hover:underline">
          Signup
        </Link>
        <Link to="/login" className="hover:underline">
          Login
        </Link>
      </nav>
    </header>
  );
}

export default Header;
