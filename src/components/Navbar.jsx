import React, { useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="w-full bg-white shadow-sm fixed top-0 left-0 z-50">
      <div className="max-w-[1400px] mx-auto flex items-center justify-between py-4 px-6 h-[80px]">

        {/* LEFT LOGO */}
        <div className="flex items-center gap-3">
          <img
            src="/logo/urban-space-logo.png"
            alt="Logo"
            className="h-11 object-contain"
          />
          <div>
            <h1 className="text-[22px] font-semibold text-[#003366] leading-tight">
              Urban Space
            </h1>
            <p className="text-[11px] text-gray-800 -mt-1">
              Built to last… <span className="text-gray-500">since 0000</span>
            </p>
          </div>
        </div>

        {/* DESKTOP NAV */}
        <ul className="hidden lg:flex items-center gap-12 text-[13px] tracking-wide text-[#383737] mr-16">
          <li className="nav-item">ABOUT</li>
          <li className="nav-item">BOARD</li>

          <li className="nav-item relative group">
            BUSINESSES
            <span className="ml-1 text-[10px]">▼</span>
          </li>

          <li className="nav-item relative group">
            COMPANIES
            <span className="ml-1 text-[10px]">▼</span>
          </li>

          <li className="nav-item">TIMELINE</li>
          <li className="nav-item">IMPACT</li>
          <li className="nav-item">MEDIA</li>
          <li className="nav-item">CONTACT</li>
        </ul>

        {/* MOBILE HAMBURGER BUTTON */}
        <button
          className="lg:hidden text-2xl text-gray-700"
          onClick={() => setMobileOpen(true)}
        >
          <FiMenu />
        </button>
      </div>

      {/* MOBILE MENU */}
      <div
        className={`fixed top-0 right-0 w-[75%] sm:w-[50%] h-full bg-white shadow-xl transform transition-transform duration-300 ${
          mobileOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex justify-between items-center p-6 border-b">
          <h2 className="text-lg font-semibold text-[#003366]">Menu</h2>
          <button
            className="text-2xl text-gray-700"
            onClick={() => setMobileOpen(false)}
          >
            <FiX />
          </button>
        </div>

        <ul className="flex flex-col gap-6 p-6 text-[15px] text-gray-800 tracking-wide">
          <li className="mobile-item">ABOUT</li>
          <li className="mobile-item">BOARD</li>
          <li className="mobile-item">BUSINESSES</li>
          <li className="mobile-item">COMPANIES</li>
          <li className="mobile-item">TIMELINE</li>
          <li className="mobile-item">IMPACT</li>
          <li className="mobile-item">MEDIA</li>
          <li className="mobile-item">CONTACT</li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
