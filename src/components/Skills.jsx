import React from "react";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";

const skills = {
  Frontend: [
    { name: "React", level: 90 },
    { name: "JavaScript", level: 85 },
    { name: "HTML5", level: 95 },
    { name: "CSS3 / Tailwind", level: 90 },
  ],
  Backend: [
    { name: "Node.js", level: 80 },
    { name: "Express.js", level: 75 },
    { name: "MongoDB", level: 75 },
  ],
  Tools: [
    { name: "Git / GitHub", level: 85 },
    { name: "VS Code", level: 90 },
    { name: "Postman", level: 70 },
  ],
};

const categoryStyles = {
  Frontend: {
    bg: "bg-gradient-to-tr from-teal-800 via-teal-700 to-teal-900",
    text: "text-teal-300",
    border: "border-teal-500",
    bar: "bg-teal-400 shadow-teal-500/70",
  },
  Backend: {
    bg: "bg-gradient-to-tr from-amber-900 via-amber-800 to-amber-900",
    text: "text-amber-300",
    border: "border-amber-500",
    bar: "bg-amber-400 shadow-amber-500/70",
  },
  Tools: {
    bg: "bg-gradient-to-tr from-purple-900 via-purple-800 to-purple-900",
    text: "text-purple-300",
    border: "border-purple-500",
    bar: "bg-purple-400 shadow-purple-500/70",
  },
};

const SkillBar = ({ skill, level, barClass }) => {
  return (
    <div className="mb-4">
      <div className={`flex justify-between mb-1 font-semibold ${barClass.replace('bg-', 'text-').replace('-400', '-300')}`}>
        <span>{skill}</span>
        <span>{level}%</span>
      </div>
      <div className="w-full bg-gray-800 rounded-full h-4">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
          className={`h-4 rounded-full ${barClass}`}
        />
      </div>
    </div>
  );
};

const Skills = () => {
  return (
    <section id="skills" className="max-w-7xl mx-auto px-6 md:px-12 py-20">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-4xl font-bold text-gray-200 mb-12 text-center md:text-left"
      >
        Skills
      </motion.h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-5xl mx-auto md:mx-0">
        {Object.entries(skills).map(([category, skillList]) => {
          const { bg, text, border, bar } = categoryStyles[category];
          return (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className={`${bg} rounded-xl p-6 shadow-lg shadow-black/50 border-2 ${border}`}
            >
              <h3 className={`${text} text-xl font-semibold mb-6 border-b ${border} pb-2`}>
                {category}
              </h3>
              {skillList.map(({ name, level }) => (
                <SkillBar key={name} skill={name} level={level} barClass={bar} />
              ))}
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};

export default Skills;
