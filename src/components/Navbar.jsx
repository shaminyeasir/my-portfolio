
import React, { useState } from "react";
import { Link, useLocation } from "react-router";
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from "framer-motion";


const navLinks = [
  { name: "Home", id: "home" },
  { name: "About", id: "about" },
  { name: "Skills", id: "skills" },
  { name: "Projects", id: "projects" },
  { name: "Contact", id: "contact" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  const handleScroll = (e, id) => {
    e.preventDefault();
    setOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav className="fixed top-0 w-full z-50 backdrop-blur-lg bg-gradient-to-r from-indigo-900/80 via-indigo-800/70 to-indigo-900/80 border-b border-indigo-700 shadow-lg">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 md:px-12 py-3">
        <Link
          to="/"
          onClick={() => setOpen(false)}
          className="text-3xl font-extrabold tracking-tight text-indigo-300 hover:text-indigo-100 transition-transform duration-300 hover:scale-105"
        >
          Shamin Yeasir
        </Link>

        <ul className="hidden md:flex space-x-10 font-semibold text-indigo-200">
          {location.pathname === "/" ? (
            navLinks.map(({ name, id }) => (
              <li key={id} className="relative group cursor-pointer">
                <a
                  href={`#${id}`}
                  onClick={(e) => handleScroll(e, id)}
                  className="py-2 px-1 text-lg hover:text-indigo-100 transition-colors duration-300"
                >
                  {name}
                </a>
                <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-indigo-300 transition-all group-hover:w-full"></span>
              </li>
            ))
          ) : (
            navLinks.map(({ name }) => (
              <li key={name} className="relative group">
                <Link
                  to="/"
                  onClick={() => setOpen(false)}
                  className="py-2 px-1 text-lg text-indigo-200 hover:text-indigo-100 transition-colors duration-300"
                >
                  {name}
                </Link>
                <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-indigo-300 transition-all group-hover:w-full"></span>
              </li>
            ))
          )}

          <li>
            <a
              href="/resume.pdf"
              download
              className="inline-block px-5 py-2 rounded-full bg-indigo-600 text-white font-semibold shadow-lg shadow-indigo-700/50 hover:bg-indigo-700 hover:shadow-indigo-800/70 transition duration-300 transform hover:scale-105"
            >
              Resume
            </a>
          </li>
        </ul>

        <button
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          className="md:hidden relative w-8 h-8 focus:outline-none z-50"
        >
          <motion.span
            animate={open ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
            className="block absolute h-0.5 w-full bg-indigo-300 rounded-sm top-3 left-0"
          />
          <motion.span
            animate={open ? { opacity: 0 } : { opacity: 1 }}
            transition={{ duration: 0.1 }}
            className="block absolute h-0.5 w-full bg-indigo-300 rounded-sm top-5 left-0"
          />
          <motion.span
            animate={open ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
            className="block absolute h-0.5 w-full bg-indigo-300 rounded-sm top-7 left-0"
          />
        </button>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="fixed top-0 right-0 w-64 h-full bg-indigo-900/95 backdrop-blur-md shadow-lg flex flex-col p-8 space-y-6 z-40"
            >
              {location.pathname === "/" ? (
                navLinks.map(({ name, id }) => (
                  <a
                    key={id}
                    href={`#${id}`}
                    onClick={(e) => handleScroll(e, id)}
                    className="text-lg font-semibold text-indigo-200 hover:text-indigo-100 transition"
                  >
                    {name}
                  </a>
                ))
              ) : (
                navLinks.map(({ name }) => (
                  <Link
                    key={name}
                    to="/"
                    onClick={() => setOpen(false)}
                    className="text-lg font-semibold text-indigo-200 hover:text-indigo-100 transition"
                  >
                    {name}
                  </Link>
                ))
              )}

              <a
                href="/resume.pdf"
                download
                onClick={() => setOpen(false)}
                className="mt-auto inline-block px-5 py-2 rounded-full bg-indigo-600 text-white font-semibold shadow-lg shadow-indigo-700/50 hover:bg-indigo-700 hover:shadow-indigo-800/70 transition duration-300 text-center"
              >
                Resume
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
};

export default Navbar;
