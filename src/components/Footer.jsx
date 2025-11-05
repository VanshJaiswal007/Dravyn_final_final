import React from 'react';
import { motion } from 'framer-motion';
import { FaTwitter, FaGithub, FaLinkedin } from 'react-icons/fa';

const Footer = () => {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="bg-white border-t border-gray-200 py-8 px-4 text-center"
    >
      <div className="flex justify-center space-x-6 mb-4 text-blue-800 text-xl">
        <a href="https://www.linkedin.com/company/dravyntech" className="hover:text-blue-600 transition-colors duration-300" aria-label="LinkedIn">
          <FaLinkedin />
        </a>
      </div>
      <p className="text-gray-500 text-sm">
        &copy; {new Date().getFullYear()} <span className="font-semibold text-blue-800">Dravyn</span>. All rights reserved.
      </p>
    </motion.footer>
  );
};

export default Footer;
