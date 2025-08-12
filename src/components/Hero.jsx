import React from "react";
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from "framer-motion";

import {
  FaGithub,
  FaLinkedin,
  FaTwitter,
  FaFacebook,
} from "react-icons/fa";

import image from "../images/PortfolioImage.jpeg";


const socials = [
  {
    name: "GitHub",
    icon: <FaGithub />,
    link: "https://github.com/yourusername",
  },
  {
    name: "LinkedIn",
    icon: <FaLinkedin />,
    link: "https://linkedin.com/in/yourusername",
  },
  {
    name: "Twitter",
    icon: <FaTwitter />,
    link: "https://twitter.com/yourusername",
  },
  {
    name: "Facebook",
    icon: <FaFacebook />,
    link: "https://facebook.com/yourusername",
  },
];

const Hero = () => {
  return (
    <section
      id="home"
      className="min-h-screen flex flex-col md:flex-row items-center justify-center max-w-7xl mx-auto px-6 md:px-12 py-20 gap-12 md:gap-24"
    >
      {/* Left Side: Text */}
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="flex-1 flex flex-col items-start"
      >
        <h1 className="text-5xl md:text-6xl font-extrabold text-indigo-600 mb-4 leading-tight">
          Hi, I'm Shamin Yeasir
        </h1>
        <h2 className="text-2xl md:text-3xl font-semibold text-gray-400 mb-6">
          Frontend & Full Stack Developer
        </h2>
        <p className="text-gray-600 max-w-lg mb-8 leading-relaxed">
          Crafting sleek, modern, and responsive web applications using the
          latest technologies like React, Node.js, and Tailwind CSS.
        </p>

        <div className="flex items-center gap-6">
          {/* Resume Download Button */}
          <a
            href="/resume.pdf"
            download
            className="inline-block px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-semibold shadow-lg shadow-indigo-500/50 transition transform hover:scale-105"
          >
            Download Resume
          </a>

          {/* Social Links */}
          <div className="flex gap-5 text-gray-300 text-3xl">
            {socials.map(({ name, icon, link }) => (
              <a
                key={name}
                href={link}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={name}
                className="hover:text-indigo-400 transition-colors duration-300"
              >
                {icon}
              </a>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Right Side: Professional Photo */}
      <motion.div
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="flex-1 flex justify-center"
      >
        <img
          src={image}
          alt="Shamin Yeasir"
          className="rounded-3xl shadow-2xl max-w-[320px] md:max-w-sm object-cover"
          loading="lazy"
        />
      </motion.div>
    </section>
  );
};

export default Hero;
