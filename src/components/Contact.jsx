import { motion } from "framer-motion";

const Contact = () => {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="py-20 bg-white text-center"
    >
      <h2 className="text-3xl font-bold mb-6">Let's Connect 👇</h2>
      <p className="text-gray-600 mb-8">
        I’m always open to new opportunities, collaborations, or just a chat!
      </p>

      <div className="flex justify-center gap-10 flex-wrap text-lg">
        <a
          href="https://www.linkedin.com/in/amine-ajana-3a78a0376/"
          target="_blank"
          rel="noreferrer"
          className="text-blue-700 hover:underline"
        >
          LinkedIn
        </a>
        <a
          href="https://github.com/iconamine"
          target="_blank"
          rel="noreferrer"
          className="text-gray-800 hover:underline"
        >
          GitHub
        </a>
        <a
          href="https://www.instagram.com/iconamine/?hl=en"
          target="_blank"
          rel="noreferrer"
          className="text-pink-600 hover:underline"
        >
          Instagram
        </a>
      </div>
    </motion.section>
  );
};

export default Contact;
