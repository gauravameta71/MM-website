'use client';

import React from "react";
import { motion } from "framer-motion";

const WhatWeDo: React.FC = () => {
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

  return (
    <section className="py-16 bg-white relative overflow-hidden">
      {/* Minimal decorative elements */}
      <div className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-gray-100 via-gray-300 to-gray-100"></div>
      
      <div className="container mx-auto px-5 max-w-6xl">
        {/* Your original heading section exactly as before */}
        <div className="text-center mb-16">
          <span className="text-xs uppercase tracking-wider font-medium text-blue-600 bg-gray-100 px-4 py-2 rounded-full inline-block">
            Academic Services
          </span>
          <h2 className="mt-6 text-3xl md:text-3xl font-light text-gray-900 leading-tight">
            Structured <span className="font-medium text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-blue-500">Academic Support</span>
          </h2>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid lg:grid-cols-3 gap-12"
        >
          <ServiceFeature 
            number="01"
            title="Academic Assist™"
            description="Structured guidance for assignment structuring, referencing, formatting, and submission readiness. Designed for students building academic confidence."
            variants={itemVariants}
            hoverVariants={hoverVariants}
          />
          <ServiceFeature 
            number="02"
            title="Coursework Advance™"
            description="Comprehensive support for demanding modules including case studies, technical reports, presentations, and deadline-focused academic assistance."
            variants={itemVariants}
            hoverVariants={hoverVariants}
          />
          <ServiceFeature 
            number="03"
            title="Dissertation Mentorship™"
            description="End-to-end thesis consultancy from proposal to submission. Chapter-by-chapter guidance with supervisor feedback integration."
            variants={itemVariants}
            hoverVariants={hoverVariants}
          />
        </motion.div>

        {/* Stats section with subtle animation */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-24 pt-8 border-t border-gray-100"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <StatItem value="4" label="Specialized Tiers" delay={0.1} />
            <StatItem value="1:1" label="Mentorship Model" delay={0.2} />
            <StatItem value="100+" label="University Pathways" delay={0.3} />
            <StatItem value="24/7" label="Guidance Access" delay={0.4} />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const ServiceFeature: React.FC<{
  number: string;
  title: string;
  description: string;
  variants: any;
  hoverVariants: any;
}> = ({ number, title, description, variants, hoverVariants }) => {
  return (
    <motion.div 
      variants={variants}
      whileHover="hover"
      className="group"
    >
      <motion.div 
        variants={hoverVariants}
        className="p-8 bg-gray-50 rounded-xl h-full flex flex-col"
      >
        <div className="mb-6">
          <span className="text-2xl font-light text-gray-400">{number}</span>
        </div>
        <h3 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
          {title}
        </h3>
        <p className="text-gray-600 leading-relaxed mb-6">
          {description}
        </p>
        <div className="mt-auto pt-4 border-t border-gray-200">
          {/* <span className="text-sm text-gray-400 group-hover:text-gray-600 transition-colors">
            Learn more →
          </span> */}
        </div>
      </motion.div>
    </motion.div>
  );
};

const StatItem: React.FC<{ value: string; label: string; delay: number }> = ({ value, label, delay }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.6 }}
      viewport={{ once: true }}
    >
      <p className="text-4xl font-light text-gray-900 mb-2">{value}</p>
      <p className="text-sm text-gray-500 tracking-wider">{label}</p>
    </motion.div>
  );
};

export default WhatWeDo;