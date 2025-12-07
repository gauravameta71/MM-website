'use client';
import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, BookOpen, Briefcase, GraduationCap } from 'lucide-react';

const MorynHomepagePart1Revised = () => {
  return (
    <div className="font-sans text-slate-900 bg-white">
      
      {/* 1. HERO SECTION */}
      <section className="pt-40 pb-16 md:pt-32 md:pb-20 bg-gradient-to-br from-indigo-50 to-white px-4">
        <div className="max-w-6xl mx-auto text-center">
          
          {/* Badge - Improved visual hierarchy */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center justify-center px-4 py-2 rounded-full text-sm font-semibold uppercase tracking-wide bg-indigo-100 text-indigo-700 mb-6 border border-indigo-200"
          >
            <span className="inline-block w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></span>
            Trusted by 100+ students & parents
          </motion.div>

          {/* Main Heading - Better typography and spacing */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="text-4xl sm:text-5xl md:text-6xl font-bold text-slate-900 leading-tight mb-6 max-w-4xl mx-auto"
          >
            From Confusion to
            <span className="text-indigo-600 block mt-2">Your Dream University</span>
          </motion.h1>

          {/* Subheading - Clearer messaging */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="text-lg md:text-xl text-slate-600 max-w-3xl mx-auto mb-10 leading-relaxed"
          >
            Get structured, ethical guidance for SOPs, LORs, CV, university shortlisting, scholarships, and visa preparation.
          </motion.p>

          {/* Single CTA Button - Removed "View Mentorship Roadmap" */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="flex justify-center"
          >
            <Link
              href="https://cal.com/moryn-network"
              className="group inline-flex items-center justify-center gap-3 px-8 py-4 bg-indigo-600 text-white rounded-xl font-semibold text-lg hover:bg-indigo-700 transition-all duration-300 shadow-xl shadow-indigo-300/50 hover:shadow-2xl hover:shadow-indigo-300/70"
            >
              Get Started
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* 2. SERVICE BUCKETS - Improved layout and styling */}
      <section className="py-8 px-4 bg-white -mt-12 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Bucket 1: Per-Project Help */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-xl p-8 shadow-lg border border-gray-100 hover:shadow-xl hover:border-indigo-100 transition-all duration-300"
            >
              <div className="flex flex-col items-center text-center">
                <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mb-4">
                  <Briefcase className="w-6 h-6 text-indigo-600" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">Per‑Project Help</h3>
                <p className="text-slate-600 mb-4 leading-relaxed">
                  Expert assistance for SOPs, LORs, CVs, university lists, and visa preparation.
                </p>
                {/* <Link 
                  href="/services/per-project" 
                  className="text-indigo-600 font-semibold hover:text-indigo-800 transition-colors inline-flex items-center gap-1"
                >
                  Learn more
                  <ArrowRight className="w-4 h-4" />
                </Link> */}
              </div>
            </motion.div>
            
            {/* Bucket 2: Premium Mentorship */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-xl p-8 shadow-lg border border-gray-100 hover:shadow-xl hover:border-indigo-100 transition-all duration-300"
            >
              <div className="flex flex-col items-center text-center">
                <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mb-4">
                  <GraduationCap className="w-6 h-6 text-indigo-600" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">Premium Mentorship</h3>
                <p className="text-slate-600 mb-4 leading-relaxed">
                  Personalized 1:1 long‑term guidance for your entire study abroad journey.
                </p>
                {/* <Link 
                  href="/services/mentorship" 
                  className="text-indigo-600 font-semibold hover:text-indigo-800 transition-colors inline-flex items-center gap-1"
                >
                  See packages
                  <ArrowRight className="w-4 h-4" />
                </Link> */}
              </div>
            </motion.div>
            
            {/* Bucket 3: Self-Study Resources */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: 0.3 }}
              className="bg-white rounded-xl p-8 shadow-lg border border-gray-100 hover:shadow-xl hover:border-indigo-100 transition-all duration-300"
            >
              <div className="flex flex-col items-center text-center">
                <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mb-4">
                  <BookOpen className="w-6 h-6 text-indigo-600" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">Free Resources</h3>
                <p className="text-slate-600 mb-4 leading-relaxed">
                  Blogs, country guides, templates, and databases to support your journey.
                </p>
                {/* <Link 
                  href="/resources" 
                  className="text-indigo-600 font-semibold hover:text-indigo-800 transition-colors inline-flex items-center gap-1"
                >
                  Browse resources
                  <ArrowRight className="w-4 h-4" />
                </Link> */}
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default MorynHomepagePart1Revised;