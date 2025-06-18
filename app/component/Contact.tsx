'use client';

import { motion } from 'framer-motion';
import React, { useState, useEffect } from 'react';
import { Mail, Phone, MapPin, MessageSquare } from 'lucide-react';

const ContactForm = () => {
  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1]
      }
    }
  };

  const hoverVariants = {
    hover: {
      y: -3,
      transition: { duration: 0.2, ease: "easeOut" }
    }
  };

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    contact: '',
    needs: '',
    message: '',
  });

  useEffect(() => {
    const wasSubmitted = sessionStorage.getItem('formSubmitted');
    if (wasSubmitted) {
      sessionStorage.removeItem('formSubmitted');
      setFormData({
        name: '',
        email: '',
        contact: '',
        needs: '',
        message: '',
      });
    }
  }, []);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    sessionStorage.setItem('formSubmitted', 'true');
    (e.currentTarget as HTMLFormElement).submit();
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section className="py-16 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Animated Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <motion.span 
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="inline-block text-xs uppercase tracking-wider font-medium text-indigo-600 bg-indigo-50 px-4 py-2 rounded-full mb-4"
          >
            Get In Touch
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="text-3xl md:text-4xl font-light text-gray-900 mb-4"
          >
            Let's <span className="font-medium text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-blue-500">Collaborate</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-lg text-gray-600 max-w-2xl mx-auto"
          >
            Share your requirements and we'll craft the perfect outsourcing solution for your business
          </motion.p>
        </motion.div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-2 gap-12"
        >
          {/* Contact Information */}
          <div className="space-y-8">
            <motion.div 
              variants={itemVariants}
              className="bg-white rounded-xl shadow-md p-6 border border-gray-100"
            >
              <h2 className="text-xl font-semibold text-gray-900 mb-6">Contact Information</h2>
              
              <div className="space-y-6">
                <motion.div 
                  whileHover="hover"
                  variants={hoverVariants}
                  className="flex items-start"
                >
                  <div className="bg-indigo-100 p-3 rounded-lg text-indigo-600 mr-4">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wider mb-1">Address</h3>
                    <p className="text-gray-600">Remote Operations, United Kingdom</p>
                  </div>
                </motion.div>

                <motion.div 
                  whileHover="hover"
                  variants={hoverVariants}
                  className="flex items-start"
                >
                  <div className="bg-indigo-100 p-3 rounded-lg text-indigo-600 mr-4">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wider mb-1">Email</h3>
                    <p className="text-gray-600">contact@morynnetwork.com</p>
                  </div>
                </motion.div>

                <motion.div 
                  whileHover="hover"
                  variants={hoverVariants}
                  className="flex items-start"
                >
                  <div className="bg-indigo-100 p-3 rounded-lg text-indigo-600 mr-4">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wider mb-1">Phone</h3>
                    <p className="text-gray-600">+44 843 122 8161</p>
                    <p className="text-gray-600 mt-1">WhatsApp: +44 330 822 5951</p>
                  </div>
                </motion.div>
              </div>
            </motion.div>

            <motion.div 
              variants={itemVariants}
              className="bg-white rounded-xl shadow-md p-6 border border-gray-100"
            >
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Why Contact Us?</h2>
              <ul className="space-y-3 text-gray-600">
                {[
                  "Customized outsourcing solutions",
                  "24-48 hour response time",
                  "Free consultation and quote"
                ].map((item, index) => (
                  <motion.li 
                    key={index}
                    variants={itemVariants}
                    className="flex items-start"
                  >
                    <div className="bg-green-100 p-1 rounded-full mr-3 mt-1">
                      <svg className="w-3 h-3 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <span>{item}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </div>

          {/* Contact Form */}
          <motion.div 
            variants={itemVariants}
            className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200"
          >
            <div className="p-8">
              <motion.h2 
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.6 }}
                className="text-2xl font-semibold text-gray-900 mb-6"
              >
                Send us a message
              </motion.h2>
              
              <form
                action="https://formspree.io/f/xrbzqawl"
                method="POST"
                encType="multipart/form-data"
                onSubmit={handleSubmit}
                className="space-y-6"
              >
                <motion.div 
                  variants={containerVariants}
                  className="grid grid-cols-1 gap-6 sm:grid-cols-2"
                >
                  <motion.div variants={itemVariants}>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      id="name"
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                      placeholder="Your name"
                      value={formData.name}
                      onChange={handleChange}
                    />
                  </motion.div>
                  <motion.div variants={itemVariants}>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                      Email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      id="email"
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                      placeholder="your.email@example.com"
                      value={formData.email}
                      onChange={handleChange}
                    />
                  </motion.div>
                </motion.div>

                <motion.div variants={itemVariants}>
                  <label htmlFor="contact" className="block text-sm font-medium text-gray-700 mb-1">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="contact"
                    id="contact"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                    placeholder="+44 ___ ___ ____"
                    value={formData.contact}
                    onChange={handleChange}
                  />
                </motion.div>

                <motion.div variants={itemVariants}>
                  <label htmlFor="needs" className="block text-sm font-medium text-gray-700 mb-1">
                    Service Needed *
                  </label>
                  <select
                    name="needs"
                    id="needs"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                    value={formData.needs}
                    onChange={handleChange}
                  >
                    <option value="">Select a service</option>
                    <option value="IT Services">IT Services</option>
                    <option value="BPO">Business Process Outsourcing</option>
                    <option value="Creative & Design">Creative & Design</option>
                    <option value="Digital Marketing">Digital Marketing</option>
                    <option value="Content Creation">Content Creation</option>
                    <option value="Engineering & CAD">Engineering & CAD</option>
                    <option value="Legal Services">Legal Services</option>
                    <option value="Education Services">Education Services</option>
                    <option value="Financial Services">Financial Services</option>
                    <option value="Other">Other</option>
                  </select>
                </motion.div>

                <motion.div variants={itemVariants}>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
                    Your Message *
                  </label>
                  <textarea
                    name="message"
                    id="message"
                    rows={4}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                    placeholder="Tell us about your project requirements..."
                    value={formData.message}
                    onChange={handleChange}
                  ></textarea>
                </motion.div>

                <motion.div 
                  variants={itemVariants}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <button
                    type="submit"
                    className="w-full px-6 py-3 bg-gradient-to-r from-indigo-600 to-blue-600 text-white font-medium rounded-full shadow-md hover:from-indigo-700 hover:to-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all"
                  >
                    Send Message
                    <MessageSquare className="w-4 h-4 ml-2 inline" />
                  </button>
                </motion.div>
              </form>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactForm;