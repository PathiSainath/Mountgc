import React, { useState } from "react";
import { Search, Menu, X } from "lucide-react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="bg-gray-900 text-white px-6 py-3 flex items-center justify-between relative">
      {/* ✅ Logo (links to homepage) */}
      <Link
        to="/"
        className="flex items-center space-x-2 hover:opacity-90 transition"
      >
        <div className="bg-yellow-400 w-10 h-10 flex items-center justify-center rounded">
          <span className="text-gray-900 font-extrabold text-lg">M</span>
        </div>
        <span className="text-yellow-400 font-bold text-xl">MountGC</span>
      </Link>

      {/* ✅ Desktop Search Bar */}
      <div className="hidden md:block relative w-1/3">
        <Search className="absolute top-2 left-3 text-gray-400" size={18} />
        <input
          type="text"
          placeholder="Search users on MountGC"
          className="w-full bg-white text-gray-800 placeholder-gray-400 rounded-md pl-9 pr-3 py-2 text-sm focus:outline-none"
        />
      </div>

      {/* ✅ Desktop Buttons */}
      <div className="hidden md:flex space-x-5 items-center">
        <Link
          to="/signin"
          className="hover:underline text-sm font-medium transition"
        >
          Sign In
        </Link>
        <Link
          to="/signup"
          className="hover:underline text-sm font-medium transition"
        >
          Sign Up
        </Link>
      </div>

      {/* ✅ Mobile Menu Toggle */}
      <button
        className="md:hidden focus:outline-none"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle menu"
      >
        {menuOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* ✅ Mobile Dropdown Menu */}
      {menuOpen && (
        <div className="absolute top-14 left-0 w-full bg-gray-800 flex flex-col items-center space-y-3 py-3 md:hidden animate-fadeIn z-50">
          <div className="relative w-11/12">
            <Search className="absolute top-2 left-3 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Search users on MountGC"
              className="w-full bg-white text-gray-800 placeholder-gray-400 rounded-md pl-9 pr-3 py-2 text-sm focus:outline-none"
            />
          </div>
          <Link
            to="/signin"
            className="hover:underline text-sm font-medium"
            onClick={() => setMenuOpen(false)}
          >
            Sign In
          </Link>
          <Link
            to="/signup"
            className="hover:underline text-sm font-medium"
            onClick={() => setMenuOpen(false)}
          >
            Sign Up
          </Link>
        </div>
      )}
    </nav>
  );
};

/* ✅ Smooth fade-in animation for mobile menu */
const style = document.createElement("style");
style.innerHTML = `
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(-5px); }
  to { opacity: 1; transform: translateY(0); }
}
.animate-fadeIn { animation: fadeIn 0.25s ease-out; }
`;
document.head.appendChild(style);

export default Navbar;
