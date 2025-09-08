import React, { useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react"; 
import { Link } from "react-router-dom";

const navLinks = [
  { label: "VEHICLES", dropdown: ["SUVs", "Sedans", "EV Series"] },
  { label: "LOCATE DEALER", dropdown: ["By City", "By State"] },
  { label: "SERVICES", dropdown: ["Maintenance", "Repairs", "Warranty"] },
  { label: "BOOK NOW", dropdown: ["Book Car", "Book Service"] },
  { label: "CONTACT Us", path: "/contact" }, // 
  { label: "MORE", dropdown: ["About Us", "Careers"] },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full bg-white text-white z-50">
      <div className="p-2 lg:px-12 text-sm lg:text-[1rem] flex items-center justify-between bg-black container mx-auto">
        {/* Logo → Link to Home */}
        <Link to="/" className="flex items-center justify-center text-sm">
          <div className="w-8 h-8 rounded-full border-2 border-white flex items-center justify-center font-bold">
            D
          </div>
          <span className="ml-2 font-medium text-[14px] lg:text-sm">
            Daksho MG Motors XYZ
          </span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex flex-wrap justify-center items-center font-semibold text-[10px] lg:gap-8 gap-2">
          {navLinks.map((link, i) => (
            <div key={i} className="group relative cursor-pointer">
              {/* If link has a path, make it clickable */}
              {link.path ? (
                <Link to={link.path} className="flex items-center gap-1">
                  {link.label}
                </Link>
              ) : (
                <div className="flex items-center gap-1">
                  {link.label}
                  {link.dropdown && <ChevronDown size={14} />}
                </div>
              )}

              {/* Dropdown */}
              {link.dropdown && (
                <div className="absolute hidden group-hover:block top-full mt-2 bg-white text-black shadow-lg rounded-md z-20">
                  <ul className="min-w-[180px] py-2">
                    {link.dropdown.map((item, idx) => (
                      <li
                        key={idx}
                        className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* CTA Button */}
       <Link to="/">
        <button className="hidden md:block border px-2 py-1 border-red-600 text-[8px] lg:text-sm rounded hover:bg-red-600 hover:text-white transition">
          REQ A TEST DRIVE
        </button>
       </Link>

        {/* Mobile Toggle */}
        <button
          className="md:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-black px-6 py-4 border-t border-gray-700">
          <ul className="flex flex-col gap-4 text-sm">
            {navLinks.map((link, i) => (
              <li key={i} className="flex flex-col">
                {link.path ? (
                  <Link
                    to={link.path}
                    className="flex items-center justify-between"
                    onClick={() => setMobileOpen(false)} // close menu on click
                  >
                    {link.label}
                  </Link>
                ) : (
                  <div className="flex items-center justify-between">
                    {link.label}
                    {link.dropdown && <ChevronDown size={14} />}
                  </div>
                )}
                {link.dropdown && (
                  <ul className="ml-4 mt-2 flex flex-col gap-2 text-gray-300">
                    {link.dropdown.map((item, idx) => (
                      <li
                        key={idx}
                        className="hover:text-white cursor-pointer"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
          <button className="mt-4 w-full border border-red-600 text-sm px-4 py-2 rounded hover:bg-red-600 hover:text-white transition">
            REQ A TEST DRIVE
          </button>
        </div>
      )}
    </nav>
  );
}
