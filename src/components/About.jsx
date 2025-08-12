import React from "react";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";

const About = () => {
  return (
    <section
      id="about"
      className="max-w-7xl mx-auto px-6 md:px-12 py-20"
    >
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-4xl font-bold text-indigo-600 mb-8 text-center md:text-left"
      >
        About Me
      </motion.h2>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="text-gray-600 max-w-4xl mx-auto md:mx-0 text-lg leading-relaxed space-y-6"
      >
        <p>
          My programming journey started several years ago with a passion for
          building user-friendly websites and applications. Over time, I’ve
          deepened my skills in JavaScript, React, Node.js, and many other
          technologies, striving to write clean, maintainable code.
        </p>
        <p>
          I enjoy creating responsive, accessible, and visually engaging web
          experiences. Working on full stack projects allows me to understand
          the bigger picture and deliver end-to-end solutions.
        </p>
        <p>
          Outside of programming, I’m an avid sports enthusiast — especially football and badminton — which help me maintain focus and discipline. I also enjoy painting, which fuels my creativity and attention to detail.
        </p>
        <p>
          I believe that a developer’s work is not just about code, but about solving real problems and connecting with users. That’s the kind of work I love.
        </p>
      </motion.div>
    </section>
  );
};

export default About;
