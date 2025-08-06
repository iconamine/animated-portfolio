import { motion } from "framer-motion";

const projects = [
  {
    title: "FeelScope Dashboard",
    description:
      "Full-stack sentiment analysis app using React, Flask, and MongoDB. Includes dashboard, AI/NLP, charts, and Reddit analysis.",
    link: "https://github.com/yourusername/feelscope",
  },
  {
    title: "Weather App",
    description:
      "Weather forecast app using OpenWeather API with live search and animated icons.",
    link: "https://github.com/yourusername/weather-app",
  },
  {
    title: "Animated Portfolio",
    description:
      "This very portfolio — built with React, Tailwind CSS, Framer Motion, and deployed to GitHub Pages!",
    link: "#",
  },
];

const Projects = () => {
  return (
    <section className="bg-gray-100 py-20 px-4">
      <h2 className="text-4xl font-bold text-center mb-12">Projects</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.05 }}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
            viewport={{ once: true }}
            className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300"
          >
            <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
            <p className="text-gray-600 mb-4">{project.description}</p>
            <a
              href={project.link}
              target="_blank"
              rel="noreferrer"
              className="text-blue-600 hover:underline"
            >
              View Project →
            </a>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
