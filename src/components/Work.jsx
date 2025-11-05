import React from 'react';
import { motion } from 'framer-motion';

const projects = [
  {
    title: 'CarFinder',
    desc: 'CarFinder is a smart and easy-to-use platform...',
    link: 'https://car-finder-flax.vercel.app/',
    img: '/Carfinder.webp',
  },
  {
    title: 'Brew Haven',
    desc: 'Brew Haven is a cozy, modern online café experience...',
    link: 'https://cafe-online-store.vercel.app/',
    img: '/Brew.webp',
  },
  {
    title: 'ReelRush',
    desc: 'Reel Rush is a fast, lightweight short-form video platform...',
    link: 'https://reelrush-5xyf.vercel.app/',
    img: '/Reel.webp',
  },
  {
    title: 'Messenger',
    desc: 'Messenger is a sleek, real-time chat application...',
    link: 'https://messenger-jet-six.vercel.app/',
    img: '/Messenger.webp',
  },
  {
    title: 'LinkUp Entertainment',
    desc: 'LinkUp Entertainment is a modern social platform...',
    link: 'https://link-up-rose.vercel.app/',
    img: '/LinkUp.webp',
  },
];

const Work = () => (
  <section id="work" className="py-20 px-4 bg-gradient-to-b from-blue-50 via-white to-blue-50">
    <div className="max-w-5xl mx-auto text-center mb-12">
      <h2 className="text-4xl font-extrabold text-blue-900 mb-2">Our Work</h2>
      <p className="text-gray-600 text-lg">
        Transforming innovative ideas into powerful digital solutions
      </p>
    </div>

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
      {projects.map((p, i) => (
        <motion.div
          key={p.title}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.1, duration: 0.5 }}
          viewport={{ once: true }}
          className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transform hover:-translate-y-1 transition duration-300"
        >
          <div className="overflow-hidden">
            <img
              src={p.img}
              alt={p.title}
              className="w-full h-48 object-cover transition-transform duration-500 hover:scale-105"
            />
          </div>
          <div className="p-5 text-left">
            <h3 className="text-xl font-bold text-gray-800 mb-2">{p.title}</h3>
            <p className="text-gray-600 text-sm mb-4">{p.desc}</p>
            <a
              href={p.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-5 py-2 bg-blue-800 text-white rounded-full hover:bg-blue-700 transition"
            >
              View Project →
            </a>
          </div>
        </motion.div>
      ))}
    </div>
  </section>
);

export default Work;
