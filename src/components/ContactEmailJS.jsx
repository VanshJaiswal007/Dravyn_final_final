// ContactEmailJS.jsx
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import emailjs from '@emailjs/browser';

const Contact = () => {
  const [email, setEmail] = useState('');
  const [consult, setConsult] = useState('');
  const [sending, setSending] = useState(false);

  // Read env vars (CRA uses REACT_APP_ prefix)
  const SERVICE_ID  = process.env.REACT_APP_EMAILJS_SERVICE_ID  || 'service_zkl3v1o';
  const TEMPLATE_ID = process.env.REACT_APP_EMAILJS_TEMPLATE_ID || 'template_ez1j3gb';
  const PUBLIC_KEY  = process.env.REACT_APP_EMAILJS_PUBLIC_KEY  || '9kt6y6zGa8nZD58Y7';

  useEffect(() => {
    // Initialize with public key (optional but recommended)
    if (PUBLIC_KEY && emailjs && emailjs.init) {
      try { emailjs.init(PUBLIC_KEY); } catch (e) { /* ignore init errors */ }
    }
  }, [PUBLIC_KEY]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);

    const templateParams = {
      from_email: email,
      message: consult,
    };

    try {
      await emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams);
      alert('Message sent — check your Gmail!');
      setEmail('');
      setConsult('');
    } catch (err) {
      console.error('EmailJS send error:', err);
      alert('Error sending message — try again later.');
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="py-24 px-4 bg-gradient-to-b from-white to-blue-50">
      <div className="max-w-2xl mx-auto text-center mb-12">
        <motion.h2 initial={{ opacity: 0, y: -20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="text-4xl font-extrabold text-blue-900 mb-4">
          Contact Us
        </motion.h2>
        <p className="text-gray-600 mb-2">We're excited to partner with you. Please feel free to reach out.</p>
        <p className="text-blue-800 font-medium mb-2">📧 dravyntech@gmail.com</p>
        <p className="text-gray-600">Let’s build something amazing together.</p>
      </div>

      <motion.form onSubmit={handleSubmit} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="max-w-xl mx-auto bg-white/70 backdrop-blur-md shadow-xl rounded-xl p-8 space-y-6">
        <div>
          <label className="block text-left mb-2 text-gray-800 font-semibold">Your Email *</label>
          <input type="email" required value={email} onChange={e => setEmail(e.target.value)} className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 transition" placeholder="your.email@company.com" />
        </div>
        <div>
          <label className="block text-left mb-2 text-gray-800 font-semibold">What consulting do you need?</label>
          <textarea value={consult} onChange={e => setConsult(e.target.value)} rows="5" className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 transition" placeholder="Describe your project..." />
        </div>
        <button type="submit" disabled={sending} className="w-full bg-blue-800 hover:bg-blue-700 transition-all text-white font-semibold py-3 px-6 rounded-lg shadow-lg hover:shadow-xl">
          {sending ? 'Sending…' : '🚀 Send Message'}
        </button>
      </motion.form>
    </section>
  );
};

export default Contact;
