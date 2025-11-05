import React from 'react';
import { motion } from 'framer-motion';

const features = [
  {
    title: 'Speed & Agility',
    desc: 'We move fast, think lean, and drastically reduce time-to-market',
    icon: '⚡',
  },
  {
    title: 'Scalable Solutions',
    desc: 'Building fast, scalable, and intelligent digital solutions',
    icon: '📈',
  },
  {
    title: 'Cutting-Edge AI Tools',
    desc: 'Leveraging the latest AI technologies and low-code frameworks',
    icon: '🤖',
  },
  {
    title: 'Premium Quality',
    desc: 'Maintaining premium quality while delivering at speed',
    icon: '🎯',
  },
];

const Features = () => {
  return (
    <section className="bg-gradient-to-b from-white to-blue-50 py-20 px-4">
      <div className="max-w-5xl mx-auto text-center">
        <h2 className="text-4xl font-extrabold text-blue-900 mb-4">
          Modern IT Consulting Led by Young Brains
        </h2>
        <p className="text-lg text-gray-600 mb-12">
          Dravyn is built on speed, simplicity, and smart tech — delivering future-ready solutions with fresh minds.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              viewport={{ once: true }}
              className="flex items-start bg-white shadow-xl border-l-4 border-blue-800 rounded-xl p-6 hover:scale-[1.02] transition-transform duration-300"
            >
              <div className="text-3xl mr-4 animate-bounce-slow">{f.icon}</div>
              <div className="text-left">
                <h3 className="text-xl font-bold text-gray-800 mb-1">{f.title}</h3>
                <p className="text-gray-600">{f.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
