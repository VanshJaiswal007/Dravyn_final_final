import React from 'react';
import { motion } from 'framer-motion';

const Navbar = () => {
  return (
    <motion.nav
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-white/60 border-b border-gray-200 shadow-sm px-6 py-4 flex justify-between items-center"
    >
      <div className="text-3xl font-extrabold text-blue-800 tracking-tight hover:tracking-wider transition-all duration-300">
        Dravyn
      </div>
      <ul className="hidden md:flex space-x-8 text-lg font-medium">
        <li>
          <a href="#work" className="text-gray-700 hover:text-blue-700 transition-colors duration-300">
            Our Work
          </a>
        </li>
        <li>
          <a href="#contact" className="text-gray-700 hover:text-blue-700 transition-colors duration-300">
            Contact
          </a>
        </li>
      </ul>
    </motion.nav>
  );
};

export default Navbar;
