import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => (
  <section
    id="about"
    className="flex-1 flex flex-col justify-center items-center text-center px-4 py-28 bg-gradient-to-b from-white via-blue-50 to-white"
  >
    <motion.h1
      initial={{ opacity: 0, y: -30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
      className="text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-800 to-indigo-600 mb-4"
    >
      Dravyn
    </motion.h1>

    <motion.p
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3, duration: 0.7 }}
      className="text-2xl text-gray-700 mb-6"
    >
      We Connect Ideas to Execution
    </motion.p>

    <motion.p
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.6, duration: 0.7 }}
      className="max-w-2xl text-gray-600 mb-10 px-4"
    >
      Modern IT consulting for the digital age. We specialize in AI solutions, low-code development,
      and rapid deployment to transform your ideas into reality.
    </motion.p>

    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1, duration: 0.5 }}
      className="flex flex-wrap justify-center gap-4"
    >
      <button className="bg-blue-800 text-white px-8 py-3 rounded-full shadow-md hover:bg-blue-700 transition-all duration-300">
        <a href="#contact">
        Start Your Project
        </a>
      </button>
    </motion.div>
  </section>
);

export default Hero;
