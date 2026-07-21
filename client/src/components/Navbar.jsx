import { NavLink } from "react-router-dom";

function Navbar() {

  const getNavLinkClass = ({ isActive}) => {
    return `transion-colors duration-300 hover:text-yellow-400
    ${isActive ? "text-yellow-500" : "hover:text-yellow-400"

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
    <nav className="flex items-center justify-between px-10 py-6 border-b border-gray-100 bg-black">

      <h2 className="text-2xl font-bold  text-gray-300 ">Insurance Advisor</h2>

      <ul className="flex items-center gap-8 list-none text-lg font-semibold text-gray-400">

        {navLinks.map((link) => (
          <li key={link.path}>
            <NavLink to={link.path} className={getNavLinkClass}>
              {link.name}
            </NavLink>
          </li>
        ))}
      </ul>

      <button className="bg-yellow-400 px-5 py-2 rounded-lg font-semibold hover:bg-yellow-500 transition cursor-pointer">
        Find My Plan
      </button>
    </nav>
  );
}

export default Navbar;

            