// src/data/projectsData.js

const projectsData = [
  {
    id: 1,
    title: "Micro-Task & Earning Platform",
    description: "A platform where workers can complete tasks to earn coins, and employers can post tasks. Role-based dashboards for Worker, Buyer, and Admin.",
    technologies: ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS", "Firebase", "Stripe"],
    image: "/images/micro-task.png",
    details: "This project includes features like Stripe payment, task creation, submission approval, withdrawal requests, and notifications. It uses JWT for secure authorization and Firebase for authentication."
  },
  {
    id: 2,
    title: "WhatsApp Message Scheduler",
    description: "Python script to schedule and send messages to WhatsApp groups based on Excel data.",
    technologies: ["Python", "PyWhatKit", "Pandas"],
    image: "/images/whatsapp-scheduler.png",
    details: "Automates WhatsApp group messaging using Excel as a schedule source. Supports batch sending, duplicate prevention, and early morning message queuing."
  },
  {
    id: 3,
    title: "Portfolio Website",
    description: "A responsive personal portfolio built with React and Tailwind CSS.",
    technologies: ["React", "Tailwind CSS", "React Router"],
    image: "/images/portfolio.png",
    details: "Showcases skills, experience, and projects with a clean design. Includes a project details page and smooth navigation."
  }
];

export default projectsData;
