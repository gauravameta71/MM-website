'use client';
import React from 'react';
import { motion } from 'framer-motion';

const MissionAndValues = () => {
  return (
    <div className="w-full bg-white">
      {/* Hero Section */}
      <div className="relative h-[40vh] flex items-center justify-center overflow-hidden bg-gray-50">
        <div className="absolute inset-0 bg-gradient-to-b from-white to-gray-50 opacity-90" />
        <div className="relative z-10 text-center px-2">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-xs mb-3 sm:text-sm md:text-base lg:text-sm xl:text-sm text-white inline-block bg-black py-2 px-4 rounded-full"
          >
         Why Choose Us 
          </motion.h2>
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-3xl md:text-4xl font-bold text-gray-900 mb-1"
          >
            Shaping the future of
          </motion.h1>
          <motion.span 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent"
          >
            Digital Business.
          </motion.span>
        </div>
        <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2">
          <div className="animate-bounce">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        </div>
      </div>

      {/* Values Section */}
      <div className="max-w-5xl mx-auto px-2 py-8">
        <div className="grid md:grid-cols-3 gap-4">
          {[
            {
              title: 'Our Vision',
              subtitle: 'Looking Forward',
              content: 'To be the catalyst that revolutionizes business operations in the digital age, seamlessly blending cutting-edge technology with unparalleled human expertise.'
            },
            {
              title: 'Our Mission',
              subtitle: 'Taking Action',
              content: 'Empowering global businesses with innovative outsourcing solutions, leveraging advanced technology and diverse talent to drive unprecedented growth and efficiency.'
            },
            {
              title: 'Our Values',
              subtitle: 'Standing Strong',
              content: 'We champion innovation and excellence in every endeavor. Our core values of collaboration and integrity drive our partnerships and interactions.'
            }
          ].map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="group p-3 rounded-lg hover:bg-gray-50 transition-all duration-300"
            >
              <h3 className="text-xs font-semibold text-indigo-500 mb-1 tracking-wide">
                {item.subtitle}
              </h3>
              <h2 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-indigo-600 transition-colors duration-300">
                {item.title}
              </h2>
              <p className="text-sm text-gray-600 leading-relaxed">
                {item.content}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MissionAndValues;