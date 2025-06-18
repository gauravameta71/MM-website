'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

const SubCompanies = () => {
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
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.7,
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

  const companies = [
    {
      name: "AscendMind United",
      description: "Your Trusted Education Consultancy, Powered by Moryn Network.",
      backgroundColor: "bg-gradient-to-br from-blue-600 to-blue-800",
      logo: "/amu.webp",
      link: "https://www.ascendmindunited.com/",
      pattern: "pattern1"
    },
    {
      name: "Scene Blend",
      description: "Creative storytelling & digital experiences division",
      backgroundColor: "bg-gradient-to-br from-red-600 to-red-800",
      logo: "/sblogo.jpeg",
      link: "https://www.sceneblend.com/",
      pattern: "pattern2"
    },
  ];

  return (
    <section className="py-16 bg-gradient-to-b from-gray-50 to-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Animated Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.span 
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="inline-block text-xs uppercase tracking-wider font-medium text-indigo-600 bg-indigo-50 px-4 py-2 rounded-full mb-4"
          >
            Our Ecosystem
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="text-3xl md:text-4xl font-light text-gray-900 mb-3"
          >
            Strategic <span className="font-medium text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-blue-500">Divisions</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-lg text-gray-600 max-w-2xl mx-auto"
          >
            Specialized entities working in synergy under the Moryn Network umbrella
          </motion.p>
        </motion.div>

        {/* Animated Companies Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-2 gap-8 lg:gap-12"
        >
          {companies.map((company, index) => (
            <motion.div 
              key={company.name}
              variants={itemVariants}
              whileHover="hover"
              className={`group relative overflow-hidden rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500 ${company.backgroundColor}`}
            >
              {/* Decorative elements */}
              <div className="absolute inset-0 opacity-10">
                {company.pattern === "pattern1" ? (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: 0.4, duration: 0.8 }}
                    className="absolute inset-0 bg-[url('/pattern-dots.svg')] bg-[length:40px_40px]"
                  ></motion.div>
                ) : (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: 0.4, duration: 0.8 }}
                    className="absolute inset-0 bg-[url('/pattern-grid.svg')] bg-[length:40px_40px]"
                  ></motion.div>
                )}
              </div>
              
              {/* Content */}
              <div className="relative h-full flex flex-col p-8 lg:p-10">
                <div className="flex flex-col md:flex-row gap-8 items-start">
                  {/* Logo Container */}
                  <motion.div 
                    whileHover={{ rotate: 5, scale: 1.05 }}
                    className="relative w-24 h-24 rounded-xl bg-black/20 backdrop-blur-sm border border-white/10 flex items-center justify-center p-4"
                  >
                    <Image
                      src={company.logo}
                      alt={`${company.name} logo`}
                      width={96}
                      height={96}
                      className={`object-contain w-full h-full ${
                        company.name === "AscendMind United" ? "brightness-0 invert" : ""
                      }`}
                    />
                  </motion.div>

                  {/* Text Content */}
                  <div className="flex-1 space-y-4">
                    <motion.h3 
                      whileHover={{ x: 3 }}
                      className="text-2xl lg:text-3xl font-bold text-white"
                    >
                      {company.name}
                    </motion.h3>
                    <motion.p 
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      transition={{ delay: 0.5, duration: 0.8 }}
                      className="text-white/90 leading-relaxed"
                    >
                      {company.description}
                    </motion.p>
                    
                    <motion.div
                      whileHover={{ x: 3 }}
                    >
                      <Link
                        href={company.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center text-sm font-medium text-white/90 hover:text-white transition-colors mt-6"
                      >
                        Explore Division
                        <motion.span
                          whileHover={{ x: 3, y: -3 }}
                        >
                          <ArrowUpRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                        </motion.span>
                      </Link>
                    </motion.div>
                  </div>
                </div>

                {/* Floating elements */}
                <motion.div 
                  initial={{ scale: 0.8, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.6, duration: 0.8 }}
                  className="absolute -right-10 -bottom-10 w-40 h-40 rounded-full bg-white/5 backdrop-blur-sm group-hover:scale-110 transition-transform duration-700"
                ></motion.div>
                <motion.div 
                  initial={{ scale: 0.8, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.7, duration: 0.8 }}
                  className="absolute -left-5 -top-5 w-20 h-20 rounded-full bg-white/5 backdrop-blur-sm group-hover:scale-125 transition-transform duration-700"
                ></motion.div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default SubCompanies;