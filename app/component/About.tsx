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
      question: 'How does your outsourcing drive business growth?',
      answer: 'We implement cost-optimized talent solutions that typically reduce operational expenses by 40-60% while providing access to specialized skills unavailable locally. Our clients report 30% faster project delivery timelines.'
    },
    {
      question: 'What makes your IT services different?',
      answer: 'Our IT specialists undergo 5-stage vetting and maintain certifications from AWS, Microsoft, and Google. We provide dedicated teams that integrate seamlessly with your workflows, offering 24/5 coverage across time zones.'
    },
    {
      question: 'Can you support large-scale training initiatives?',
      answer: 'Weve deployed learning solutions for enterprises up to 15,000 employees, with proprietary LMS platforms achieving 92% course completion rates. Our instructional designers create content in 8 languages.'
    },
    {
      question: 'How do you ensure creative quality?',
      answer: 'Our creative network includes award-winning designers and strategists. We implement a 3-tier review process with brand consistency checks, delivering agency-quality work at fractional costs.'
    },
    {
      question: 'What industries do you specialize in?',
      answer: 'While we serve clients across sectors, we have deep expertise in technology (SaaS, fintech), education (edtech, corporate training), and digital commerce (e-commerce platforms, marketplaces).'
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-white to-gray-50 relative overflow-hidden">
      {/* Decorative elements */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.5 }}
        transition={{ duration: 1.5 }}
        className="absolute top-1/3 -right-20 w-96 h-96 rounded-full bg-indigo-50 blur-3xl"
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
            className="text-xs uppercase tracking-wider font-medium text-indigo-600 bg-gray-100 px-4 py-2 rounded-full inline-block"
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
              Strategic Workforce Solutions for{' '}
              <span className="font-medium text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-blue-500">
                Scalable Success
              </span>
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="text-md text-gray-600 leading-relaxed"
            >
              We architect global talent partnerships that transform business operations, combining cutting-edge outsourcing methodologies with personalized outstaffing strategies.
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
                alt="Our global team collaborating" 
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
                <div className="bg-indigo-100 p-1 rounded-lg mr-4">
                  <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">Client Reach</h4>
                  <p className="text-sm text-gray-600">Serving clients across 12 countries</p>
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
                <svg className="w-5 h-5 text-indigo-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
                    <h4 className={`text-base font-medium ${openIndex === index ? 'text-indigo-600' : 'text-gray-900'} group-hover:text-indigo-600 transition-colors`}>
                      {question}
                    </h4>
                    <span className={`ml-4 flex-shrink-0 rounded-full p-1 ${openIndex === index ? 'bg-indigo-100 text-indigo-600' : 'bg-gray-100 text-gray-500'} group-hover:bg-indigo-100 group-hover:text-indigo-600 transition-colors`}>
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