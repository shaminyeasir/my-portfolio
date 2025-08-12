import React from "react";
import { motion } from "framer-motion";

const education = [
  {
    institution: "Bangladesh University of Engineering and Technology (BUET)",
    degree: "B.Sc. in Electrical and Electronic Engineering",
    duration: "2016 - 2021",
    details:
      "Completed a rigorous program focusing on electrical systems, electronics, and engineering principles.",
  },
];

const Education = () => {
  return (
    <section id="education" className="max-w-7xl mx-auto px-6 md:px-12 py-20">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-4xl font-bold text-indigo-600 mb-12 text-center md:text-left"
      >
        Education
      </motion.h2>

      <div className="max-w-4xl mx-auto md:mx-0 space-y-10">
        {education.map(({ institution, degree, duration, details }, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: idx * 0.2 }}
            className="bg-indigo-900/80 rounded-xl p-6 shadow-lg border border-indigo-700"
          >
            <h3 className="text-indigo-300 text-2xl font-semibold mb-2">
              {institution}
            </h3>
            <p className="text-indigo-400 font-medium mb-1">{degree}</p>
            <p className="text-indigo-500 italic mb-4">{duration}</p>
            <p className="text-gray-300 leading-relaxed">{details}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Education;
