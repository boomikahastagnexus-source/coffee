import { useState } from "react";
import { Link, NavLink } from "react-router-dom";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-4 left-1/2 -translate-x-1/2 z-50
      w-[90%] max-w-6xl bg-white/20 border border-white/30 shadow-lg">

      <div className="flex items-center justify-between px-8 py-3">

        {/* Logo */}
        <Link to="/" className="text-xl font-bold text-white">
          CupCafe
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex gap-8 text-white font-medium">
          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive ? "text-amber-400" : "hover:text-amber-300"
            }
          >
            Home
          </NavLink>

          <NavLink
            to="/about"
            className={({ isActive }) =>
              isActive ? "text-amber-400" : "hover:text-amber-300"
            }
          >
            About
          </NavLink>

          <NavLink
            to="/selection"
            className={({ isActive }) =>
              isActive ? "text-amber-400" : "hover:text-amber-300"
            }
          >
            Selection
          </NavLink>

          <NavLink
            to="/blog"
            className={({ isActive }) =>
              isActive ? "text-amber-400" : "hover:text-amber-300"
            }
          >
            Blog
          </NavLink>
        </div>

        {/* Mobile Button */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-white text-2xl"
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-black/70 backdrop-blur-md rounded-b-3xl px-6 pb-4">
          <NavLink
            to="/"
            onClick={() => setOpen(false)}
            className="block py-2 text-white hover:text-amber-400"
          >
            Home
          </NavLink>

          <NavLink
            to="/about"
            onClick={() => setOpen(false)}
            className="block py-2 text-white hover:text-amber-400"
          >
            About
          </NavLink>

          <NavLink
            to="/selection"
            onClick={() => setOpen(false)}
            className="block py-2 text-white hover:text-amber-400"
          >
            Selection
          </NavLink>

          <NavLink
            to="/blog"
            onClick={() => setOpen(false)}
            className="block py-2 text-white hover:text-amber-400"
          >
            Blog
          </NavLink>

          <NavLink
            to="/contact"
            onClick={() => setOpen(false)}
            className="block py-2 text-white hover:text-amber-400"
          >
            Contact
          </NavLink>
        </div>
      )}
    </nav>
  );
}
