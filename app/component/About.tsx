'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import React, { useState } from 'react';

const AboutUs: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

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

  const faqItems = [
    {
      question: 'What makes MORYN ANETWORK different from other consultancies?',
      answer: 'We provide structured academic mentorship rather than generic advice. Our four-tier system (Academic Assist™, Coursework Advance™, Dissertation Mentorship™, and Research Elite™) ensures students receive appropriate guidance at every stage of their academic journey.'
    },
    {
      question: 'Do you guarantee admissions or specific grades?',
      answer: 'We provide professional guidance and structured support to strengthen applications and academic work. Admissions and grades depend on multiple factors including student effort, university requirements, and assessment criteria. Our role is to mentor, not guarantee outcomes.'
    },
    {
      question: 'Which universities do you work with?',
      answer: 'We support students applying to universities across the UK, Australia, Canada, and Europe. Our guidance covers application processes, documentation, and academic preparation for a wide range of institutions.'
    },
    {
      question: 'Is your service available for undergraduate and postgraduate students?',
      answer: 'Yes. Academic Assist™ is designed for undergraduate students, while Coursework Advance™ and Dissertation Mentorship™ serve postgraduate and Master\'s students. Research Elite™ supports PhD candidates and academic professionals.'
    },
    {
      question: 'How does the consultation process work?',
      answer: 'Book an initial consultation where we discuss your academic goals, current challenges, and desired outcomes. We then recommend the appropriate service tier and assign a dedicated mentor to guide you through the process.'
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-white to-gray-50 relative overflow-hidden">
      {/* Decorative elements */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.5 }}
        transition={{ duration: 1.5 }}
        className="absolute top-1/3 -right-20 w-96 h-96 rounded-full bg-blue-50 blur-3xl"
      ></motion.div>
      
      <div className="max-w-6xl mx-auto px-4 relative z-10">
        {/* Header - Animated */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <motion.span 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="text-xs uppercase tracking-wider font-medium text-blue-600 bg-gray-100 px-4 py-2 rounded-full inline-block"
          >
            About Us
          </motion.span>
          <div className="mt-8 max-w-4xl mx-auto">
            <motion.h2 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="text-3xl md:text-3xl font-light text-gray-900 mb-6 leading-tight"
            >
              Structured Academic{' '}
              <span className="font-medium text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-blue-500">
                Mentorship Worldwide
              </span>
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="text-md text-gray-600 leading-relaxed"
            >
              MORYN ANETWORK provides professional academic consultancy for students pursuing international education. Our structured guidance framework helps students navigate admissions, coursework, dissertations, and research with clarity and confidence.
            </motion.p>
          </div>
        </motion.div>

        {/* Content - Animated */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid lg:grid-cols-2 gap-12 items-center"
        >
          {/* Enhanced Image Section */}
          <motion.div 
            variants={itemVariants}
            className="relative group"
          >
            <motion.div 
              whileHover="hover"
              variants={hoverVariants}
              className="relative aspect-[4/3] rounded-xl overflow-hidden shadow-xl"
            >
              <Image 
                src="/gp.jpg" 
                alt="Global academic mentorship connecting students worldwide" 
                layout="fill"
                objectFit="cover"
                className="transition-transform duration-700 group-hover:scale-105"
              />
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              viewport={{ once: true }}
              className="absolute -bottom-6 -right-6 bg-white p-6 rounded-xl shadow-lg w-3/4 border border-gray-100"
            >
              <div className="flex items-center">
                <div className="bg-blue-100 p-1 rounded-lg mr-4">
                  <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">Global Student Network</h4>
                  <p className="text-sm text-gray-600">Supporting students across 12+ countries</p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* FAQ Section - Enhanced */}
          <motion.div 
            variants={itemVariants}
            className="bg-white rounded-xl shadow-lg overflow-hidden"
          >
            <div className="p-8 border-b border-gray-100">
              <h3 className="text-xl font-semibold text-gray-900 flex items-center">
                <svg className="w-5 h-5 text-blue-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Frequently Asked Questions
              </h3>
            </div>
            <div className="divide-y divide-gray-100">
              {faqItems.map(({ question, answer }, index) => (
                <motion.div 
                  key={index}
                  variants={itemVariants}
                  whileHover="hover"
                  className="group p-6 hover:bg-gray-50 transition-colors duration-200"
                >
                  <div 
                    className="flex cursor-pointer items-center justify-between"
                    onClick={() => toggleFAQ(index)}
                  >
                    <h4 className={`text-base font-medium ${openIndex === index ? 'text-blue-600' : 'text-gray-900'} group-hover:text-blue-600 transition-colors`}>
                      {question}
                    </h4>
                    <span className={`ml-4 flex-shrink-0 rounded-full p-1 ${openIndex === index ? 'bg-blue-100 text-blue-600' : 'bg-gray-100 text-gray-500'} group-hover:bg-blue-100 group-hover:text-blue-600 transition-colors`}>
                      <svg 
                        className={`h-5 w-5 transform transition-transform duration-300 ${openIndex === index ? 'rotate-45' : ''}`} 
                        fill="none" 
                        stroke="currentColor" 
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                      </svg>
                    </span>
                  </div>
                  {openIndex === index && (
                    <motion.p 
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className="mt-3 text-gray-600 leading-relaxed overflow-hidden"
                    >
                      {answer}
                    </motion.p>
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutUs;