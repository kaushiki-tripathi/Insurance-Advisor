import { useState } from "react";
import { NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen((prev) => !prev);
  const closeMenu = () => setIsOpen(false);

  const getNavLinkClass = ({ isActive }) => {
    return `transition-colors duration-300 hover:text-yellow-400 ${
      isActive ? "text-yellow-500 font-semibold" : "text-gray-300"
    }`;
  };

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Plans", path: "/plans" },
    { name: "About", path: "/about" },
    { name: "Testimonials", path: "/testimonials" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <nav className="bg-black border-b border-gray-800 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-4 flex items-center justify-between">
        {/* Brand Logo / Name */}
        <NavLink to="/" onClick={closeMenu} className="text-lg sm:text-2xl font-bold text-gray-200 hover:text-yellow-400 transition">
          Insurance Advisor
        </NavLink>

        {/* Desktop Navigation Links */}
        <ul className="hidden md:flex items-center gap-8 list-none text-base font-medium">
          {navLinks.map((link) => (
            <li key={link.path}>
              <NavLink to={link.path} className={getNavLinkClass}>
                {link.name}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Desktop CTA Button */}
        <div className="hidden md:block">
          <NavLink
            to="/contact"
            className="bg-yellow-400 hover:bg-yellow-500 text-black px-5 py-2.5 rounded-lg font-semibold transition cursor-pointer inline-block"
          >
            Find My Plan
          </NavLink>
        </div>

        {/* Mobile Hamburger Toggle Button */}
        <button
          onClick={toggleMenu}
          className="md:hidden text-gray-300 hover:text-yellow-400 focus:outline-none p-1 cursor-pointer"
          aria-label="Toggle navigation menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation Drawer - Balanced Mobile Size */}
      {isOpen && (
        <div className="md:hidden bg-[#111111] border-b border-gray-800 px-4 py-4 transition-all duration-300">
          <ul className="flex flex-col gap-2 list-none text-sm font-medium">
            {navLinks.map((link) => (
              <li key={link.path}>
                <NavLink
                  to={link.path}
                  onClick={closeMenu}
                  className={({ isActive }) =>
                    `block py-2 px-3 rounded-lg transition-colors ${
                      isActive
                        ? "bg-yellow-400/10 text-yellow-400 font-semibold"
                        : "text-gray-300 hover:bg-white/5 hover:text-yellow-400"
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              </li>
            ))}
          </ul>
          <div className="mt-4 pt-3 border-t border-gray-800">
            <NavLink
              to="/contact"
              onClick={closeMenu}
              className="block w-full text-center bg-yellow-400 hover:bg-yellow-500 text-black py-2.5 rounded-lg text-sm font-semibold transition"
            >
              Find My Plan
            </NavLink>
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;

