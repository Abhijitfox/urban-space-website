import React, { useState, useRef, useEffect } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronDown, faChevronUp } from "@fortawesome/free-solid-svg-icons";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null); // Track which dropdown is open
const dropdownRef = useRef(null);
useEffect(() => {
  function handleClickOutside(event) {
    if (
      dropdownRef.current &&
      !dropdownRef.current.contains(event.target)
    ) {
      setOpenDropdown(null); // close dropdown
    }
  }

  document.addEventListener("mousedown", handleClickOutside);
  return () => {
    document.removeEventListener("mousedown", handleClickOutside);
  };
}, []);

  const toggleDropdown = (name) => {
    setOpenDropdown((prev) => (prev === name ? null : name));
  };

  

  return (
    <nav className="w-full bg-white shadow-sm fixed top-0 left-0 z-50">
      <div className="max-w-[1400px] mx-auto flex items-center justify-between py-4 px-6 h-[80px]">

        {/* LEFT LOGO */}
          <Link to="/">
        <div className="flex items-center gap-3">
          <img src="/logo/urban-space-logo.png" alt="Logo" className="h-11 object-contain" />
          <div>
            <h1 className="text-[22px] font-semibold text-[#003366] leading-tight">Urban Space</h1>
            <p className="text-[11px] text-gray-800 -mt-1">
              Built to last… <span className="text-gray-500">since 0000</span>
            </p>
          </div>
        </div>
          </Link>

        {/* DESKTOP NAV */}
        <ul className="hidden lg:flex items-center gap-12 text-[13px] tracking-wide text-[#383737] mr-16">

          <li className="nav-item"><Link to="/about"> ABOUT </Link></li>
          <li className="nav-item"> <Link to="/board">BOARD</Link></li>

        {/* BUSINESSES DROPDOWN */}
<li className="nav-item relative cursor-pointer" ref={dropdownRef}>
  <div
    className="flex items-center gap-1"
    onClick={() => toggleDropdown("business")}
  >
    BUSINESSES
    <FontAwesomeIcon
      icon={openDropdown === "business" ? faChevronUp : faChevronDown}
      className="text-[10px]"
    />
  </div>

  <AnimatePresence>
    {openDropdown === "business" && (
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.25 }}
        className="
          fixed left-0 top-[80px] 
          w-full bg-white shadow-xl 
          z-50 py-12 border-t
        "
      >
        <div className="max-w-[1400px] mx-auto grid grid-cols-3 gap-16 px-20">

          {/* COLUMN 1 */}
          <div>
            <h3 className="text-[14px] text-gray-500 leading-relaxed">
              A globally diversified organisation delivering challenging projects
              in 40+ countries for over 160 years.
            </h3>
          </div>

          {/* COLUMN 2 */}
          <div className="space-y-8">
            <div>
              <h4 className="text-[18px] font-semibold text-[#003366]">
                Engineering & Construction
              </h4>
              <p className="text-gray-600 text-[14px]">
                Iconic civil and structural engineering landmarks.
              </p>
            </div>

            <div>
              <h4 className="text-[18px] font-semibold text-[#003366]">
                Infrastructure
              </h4>
              <p className="text-gray-600 text-[14px]">
                Assets in transportation, natural resources and power.
              </p>
            </div>
          </div>

          {/* COLUMN 3 */}
          <div className="space-y-8">
            <div>
              <h4 className="text-[18px] font-semibold text-[#003366]">
                Energy
              </h4>
              <p className="text-gray-600 text-[14px]">
                Solutions for energy resources and green power.
              </p>
            </div>

            <div>
              <h4 className="text-[18px] font-semibold text-[#003366]">Water</h4>
              <p className="text-gray-600 text-[14px]">
                Water & waste management treatment.
              </p>
            </div>

            <div>
              <h4 className="text-[18px] font-semibold text-[#003366]">
                Real Estate
              </h4>
              <p className="text-gray-600 text-[14px]">
                Purposeful spaces optimise life.
              </p>
            </div>
          </div>

        </div>
      </motion.div>
    )}
  </AnimatePresence>
</li>


          <li className="nav-item">TIMELINE</li>
          <li className="nav-item">IMPACT</li>
          <li className="nav-item">MEDIA</li>
          <li className="nav-item">CONTACT</li>
        </ul>

        {/* MOBILE HAMBURGER BUTTON */}
        <button className="lg:hidden text-2xl text-gray-700" onClick={() => setMobileOpen(true)}>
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
          <button className="text-2xl text-gray-700" onClick={() => setMobileOpen(false)}>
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
