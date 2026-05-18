'use client';
import React from 'react';
import { motion } from 'framer-motion';

const MissionAndValues = () => {
  return (
    <section className="w-full bg-gray-50">
      {/* Hero Section - All animations preserved */}
      <div className="relative h-[30vh] flex items-center justify-center">
        <div className="text-center px-4 max-w-3xl mx-auto">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-xs uppercase tracking-wider font-medium text-blue-600 bg-gray-100 px-4 py-2 rounded-full inline-block mb-6"
          >
            OUR MISSION & VALUES
          </motion.span>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl font-light text-gray-900 mb-2"
          >
            Shaping the future of{' '}
            <span className="font-medium text-blue-600">Academic Success</span>
          </motion.h1>
        </div>

        {/* Preserved animated arrow */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <svg 
            xmlns="http://www.w3.org/2000/svg" 
            className="h-6 w-6 text-gray-400 animate-bounce" 
            fill="none" 
            viewBox="0 0 24 24" 
            stroke="currentColor"
          >
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeWidth={1.5} 
              d="M19 14l-7 7m0 0l-7-7m7 7V3" 
            />
          </svg>
        </motion.div>
      </div>

      {/* Values Section - All animations preserved */}
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              title: 'Our Vision',
              subtitle: 'Looking Forward',
              content: 'To become the most trusted academic consultancy for international students, providing structured guidance that transforms educational aspirations into achievable outcomes.'
            },
            {
              title: 'Our Mission',
              subtitle: 'Taking Action',
              content: 'Empowering students worldwide with professional academic mentorship, clear pathways to global education, and structured support from admissions through to research completion.'
            },
            {
              title: 'Our Values',
              subtitle: 'Standing Strong',
              content: 'We believe in integrity, clarity, and structured guidance. Every student receives honest advice, professional mentorship, and transparent support throughout their academic journey.'
            }
          ].map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group bg-white p-8 rounded-lg transition-all duration-300 hover:shadow-lg"
            >
              <span className="text-xs uppercase tracking-wider font-medium text-gray-500 block mb-4">
                {item.subtitle}
              </span>
              <h2 className="text-xl font-medium text-gray-900 mb-4">
                {item.title}
              </h2>
              <p className="text-sm text-gray-600 leading-relaxed">
                {item.content}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MissionAndValues;