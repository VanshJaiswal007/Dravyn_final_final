// src/components/Contact.jsx
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import emailjs from '@emailjs/browser';

const Contact = () => {
  const [email, setEmail] = useState('');
  const [consult, setConsult] = useState('');
  const [sending, setSending] = useState(false);
  const [toast, setToast] = useState(null);

  const SERVICE_ID  = import.meta.env.VITE_EMAILJS_SERVICE_ID  ?? 'service_zkl3v1o';
  const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID ?? 'template_ez1j3gb';
  const PUBLIC_KEY  = import.meta.env.VITE_EMAILJS_PUBLIC_KEY  ?? '9kt6y6zGa8nZD58Y7';

  useEffect(() => {
    if (PUBLIC_KEY && emailjs?.init) {
      try { emailjs.init(PUBLIC_KEY); } catch (err) { console.warn('emailjs.init error', err); }
    }
  }, [PUBLIC_KEY]);

  const showToast = (type, text) => {
    setToast({ type, text });
    setTimeout(() => setToast(null), 4000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !consult) {
      showToast('error', 'Please fill both fields.');
      return;
    }

    setSending(true);

    const templateParams = {
      client_email: email,           // used in template body & subject
      reply_to: email,               // used in Reply-To header field
      message: consult,
      subject: `New contact form from ${email}`,
    };

    try {
      await emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams);
      showToast('success', 'Message sent successfully — we will get back to you!');
      setEmail('');
      setConsult('');
    } catch (err) {
      console.error('EmailJS send error:', err);
      showToast('error', 'Failed to send. Try again later.');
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
          <input
            type="email"
            required
            value={email}
            onChange={e => setEmail(e.target.value)}
            className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
            placeholder="your.email@company.com"
          />
        </div>
        <div>
          <label className="block text-left mb-2 text-gray-800 font-semibold">What consulting do you need?</label>
          <textarea
            value={consult}
            onChange={e => setConsult(e.target.value)}
            rows="5"
            className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
            placeholder="Describe your project..."
          />
        </div>
        <button type="submit" disabled={sending} className="w-full bg-blue-800 hover:bg-blue-700 transition-all text-white font-semibold py-3 px-6 rounded-lg shadow-lg hover:shadow-xl">
          {sending ? 'Sending…' : '🚀 Send Message'}
        </button>
      </motion.form>

      {toast && (
        <div className={`fixed right-6 bottom-6 z-50 max-w-xs px-4 py-3 rounded-lg shadow-lg text-white ${toast.type === 'success' ? 'bg-green-600' : 'bg-red-600'}`} role="status">
          {toast.text}
        </div>
      )}
    </section>
  );
};

export default Contact;
