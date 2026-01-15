import React, { useState } from "react";
import logo from "../assets/logo.png";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 w-full bg-white z-50 border-b">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">

        {/* LOGO */}
        <div className="flex items-center gap-2">
          <img src={logo} alt="Northern Softech" className="h-10" />
        </div>

        {/* DESKTOP MENU */}
        <nav className="hidden lg:flex items-center gap-10 font-medium text-gray-800">
          <a className="nav-link active">Home</a>

          <div className="relative group">
            <span className="nav-link cursor-pointer">
              Services ▾
            </span>

            {/* DROPDOWN */}
            <div className="absolute top-8 left-0 hidden group-hover:block bg-white shadow-lg rounded w-48">
              <a className="dropdown-item">Web Development</a>
              <a className="dropdown-item">App Development</a>
              <a className="dropdown-item">Digital Marketing</a>
            </div>
          </div>

          <a className="nav-link">Careers</a>
          <a className="nav-link">Blog</a>
          <a className="nav-link">About</a>
        </nav>

        {/* CONTACT BUTTON */}
        <button className="hidden lg:block bg-orange-500 text-white px-6 py-2 rounded-md font-medium hover:bg-orange-600">
          Contact
        </button>

        {/* MOBILE ICON */}
        <button
          className="lg:hidden text-2xl"
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>
      </div>

      {/* MOBILE MENU */}
      {open && (
        <div className="lg:hidden bg-white px-6 py-4 shadow">
          <a className="block py-2">Home</a>
          <a className="block py-2">Services</a>
          <a className="block py-2">Careers</a>
          <a className="block py-2">Blog</a>
          <a className="block py-2">About</a>
          <button className="mt-3 w-full bg-orange-500 text-white py-2 rounded">
            Contact
          </button>
        </div>
      )}
    </header>
  );
};

export default Navbar;
