'use client';

import { motion } from 'framer-motion';
import React from 'react';

const DirectorsSection = () => {
  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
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
      y: -5,
      transition: { duration: 0.3, ease: "easeOut" }
    }
  };

  const fadeIn = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.8 } }
  };

  const directors = [
    {
      name: "Nick Aameta",
      role: "Founder",
      background:
        "Nikhil Aameta founded MORYN ANETWORK with a vision to create a premium academic consultancy that prioritises structured guidance, transparency, and student success. His understanding of international education systems and student challenges shapes the foundation of every service tier.",
      highlight:
        "His mission is to bridge the gap between student aspirations and academic achievement through professional, trustworthy mentorship.",
    },
    {
      name: "Gaurav Aameta",
      role: "Co-founder",
      background:
        "Gaurav Aameta brings operational excellence and strategic direction to MORYN ANETWORK. As Co-founder, he focuses on building structured processes that ensure every student receives consistent, high-quality academic guidance from initial consultation through to submission.",
      highlight:
        "He believes in creating clear pathways where students feel supported, informed, and confident in their academic decisions.",
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Animated Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12 md:mb-16"
        >
          <motion.span 
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="inline-block text-xs uppercase tracking-wider font-medium text-blue-600 bg-blue-50 px-4 py-2 rounded-full mb-4"
          >
            Our Leadership
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="text-3xl md:text-4xl font-light text-gray-900 mb-3"
          >
            Meet the{" "}
            <span className="font-medium text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-blue-500">
              Academic Mentors
            </span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-lg text-gray-600 max-w-2xl mx-auto"
          >
            The leadership behind your trusted academic guidance network
          </motion.p>
        </motion.div>

        {/* Animated Directors Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto"
        >
          {directors.map((director, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover="hover"
              className="bg-white p-8 rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300"
            >
              <div className="flex flex-col h-full justify-between">
                <div>
                  <motion.h3 
                    whileHover={{ x: 2 }}
                    className="text-xl md:text-2xl font-bold text-gray-900 mb-1"
                  >
                    {director.name}
                  </motion.h3>
                  <motion.p 
                    whileHover={{ x: 2 }}
                    className="text-blue-600 font-medium text-sm mb-4 uppercase tracking-wider"
                  >
                    {director.role}
                  </motion.p>
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: 48 }}
                    transition={{ delay: 0.4, duration: 0.6 }}
                    viewport={{ once: true }}
                    className="h-0.5 bg-blue-100 mb-4"
                  ></motion.div>
                </div>

                <div className="space-y-4">
                  <motion.p 
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: 0.5, duration: 0.8 }}
                    className="text-gray-600 text-sm leading-relaxed"
                  >
                    {director.background}
                  </motion.p>
                  <motion.p 
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: 0.6, duration: 0.8 }}
                    className="text-gray-800 font-medium text-sm leading-relaxed"
                  >
                    {director.highlight}
                  </motion.p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default DirectorsSection;