import { motion } from "framer-motion";

const Hero = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: -30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
      className="h-screen flex flex-col justify-center items-center bg-gradient-to-br from-purple-600 to-blue-500 text-white text-center px-4"
    >
      <h1 className="text-5xl font-bold mb-4">Hi, I'm Dido François 👋</h1>
      <p className="text-xl max-w-xl">
        I'm a software engineering student passionate about building creative, scalable, and user-centric web apps.
      </p>
    </motion.div>
  );
};

export default Hero;
