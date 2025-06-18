'use client'
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Head from 'next/head';

const Hero = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1
      }
    }
  };

  const floatingAnimation = {
    y: [-5, 5, -5],
    transition: {
      duration: 3,
      repeat: Infinity,
      ease: "easeInOut"
    }
  };

  const rotateAnimation = {
    rotate: [0, 360],
    transition: {
      duration: 8,
      repeat: Infinity,
      ease: "linear"
    }
  };

  return (
    <div className='relative min-h-[100dvh] mt-20 bg-white overflow-hidden'>
      <Head>
        <title>Professional Outsourcing Solutions | Business Excellence</title>
        <meta name="description" content="Expert outsourcing services for businesses seeking operational excellence. Streamlined solutions that drive efficiency and growth." />
        <meta name="keywords" content="outsourcing, business solutions, operational excellence, professional services, business growth" />
        <meta name="author" content="AscendMind United" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      {/* Subtle Grid Pattern */}
      <div className="fixed inset-0 opacity-5">
        <div className="h-full w-full" style={{
          backgroundImage: `
            linear-gradient(rgba(0, 0, 0, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0, 0, 0, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px'
        }}></div>
      </div>

      {/* Mobile Background Elements - FIXED: Removed interfering elements */}
      <div className="lg:hidden">
        {/* Top Right Gradient */}
        <div className="absolute top-0 right-0 w-2/3 h-48 bg-gradient-to-bl from-blue-50 via-transparent to-transparent opacity-80"></div>
        
        {/* REMOVED: Floating elements that were interfering with navigation */}
        {/* These elements were positioned with absolute positioning and could interfere with mobile navigation */}
        
        {/* Mobile Visual Card - Repositioned to avoid navigation area */}
        <div className="absolute top-1/2 -translate-y-1/2 right-4 w-20 bg-white rounded-lg shadow-lg border border-gray-100 p-3 opacity-90 pointer-events-none">
          <div className="flex items-center justify-between mb-2">
            <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
            <div className="text-xs font-semibold text-gray-800">Active</div>
          </div>
          <div className="w-full h-1 bg-gray-200 rounded-full">
            <div className="w-3/4 h-1 bg-blue-600 rounded-full"></div>
          </div>
        </div>

        {/* Mobile Stats Card - Added pointer-events-none to prevent interference */}
        <div className="absolute bottom-20 left-4 bg-white rounded-xl shadow-lg border border-gray-100 p-4 opacity-95 pointer-events-none">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg flex items-center justify-center">
              <div className="w-3 h-3 bg-white rounded-sm"></div>
            </div>
            <div>
              <div className="text-sm font-bold text-gray-900">99.9%</div>
              <div className="text-xs text-gray-600">Success Rate</div>
            </div>
          </div>
        </div>
      </div>

      {/* Desktop Geometric Accent */}
      <div className="hidden lg:block fixed top-0 right-0 w-1/3 h-full bg-gradient-to-l from-blue-50 to-transparent opacity-60"></div>

      <main className="relative pt-4 pb-8 flex items-center justify-center px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto h-full">
        <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-center w-full">
          {/* Left Content */}
          <motion.div
            initial="hidden"
            animate={isVisible ? "visible" : "hidden"}
            variants={staggerContainer}
            className="space-y-6 md:space-y-8 relative z-10"
          >
            <motion.div
              className="inline-flex items-center px-3 py-1.5 md:px-4 md:py-2 border border-blue-600 rounded-full text-blue-600 text-xs md:text-sm font-medium bg-blue-50/50 backdrop-blur-sm"
              variants={fadeInUp}
            >
              Delivering Excellence Since 2023
            </motion.div>

            <motion.h1
              className="text-4xl sm:text-5xl md:text-5xl lg:text-6xl font-bold text-black leading-tight md:leading-tight"
              variants={fadeInUp}
            >
              Professional{' '}
              <span className="text-blue-600 relative">
                Outsourcing
                {/* Mobile accent line */}
                <div className="lg:hidden absolute -bottom-1 left-0 w-full h-0.5 bg-gradient-to-r from-blue-600 to-blue-400"></div>
              </span>{' '}
              Solutions
            </motion.h1>

            <motion.p
              className="text-base md:text-lg text-gray-600 leading-relaxed max-w-xl"
              variants={fadeInUp}
            >
              Transform your business operations with our expert outsourcing services. We deliver measurable results that drive efficiency and sustainable growth.
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row gap-3 sm:gap-4"
              variants={fadeInUp}
            >
              <motion.a
                href="/services"
                className="inline-flex items-center justify-center px-6 py-3 sm:px-8 sm:py-4 bg-blue-600 text-white font-semibold rounded-full hover:bg-blue-700 transition-all duration-200 text-sm sm:text-base shadow-lg hover:shadow-xl"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                View Our Services
                <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </motion.a>

              <motion.a
                href="/contact"
                className="inline-flex items-center justify-center px-6 py-3 sm:px-8 sm:py-4 border-2 border-black text-black font-semibold rounded-full hover:bg-black hover:text-white transition-all duration-200 text-sm sm:text-base"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Schedule Consultation
              </motion.a>
            </motion.div>

            {/* Enhanced Key Benefits for Mobile */}
            <motion.div
              className="pt-6 md:pt-8"
              variants={fadeInUp}
            >
              {/* Mobile: Vertical Stack */}
              <div className="sm:hidden space-y-4">
                <div className="bg-white/80 backdrop-blur-sm rounded-xl p-4 border border-gray-100 shadow-sm">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-2xl font-bold text-blue-600 mb-1">50%</div>
                      <div className="text-sm text-gray-600">Cost Reduction</div>
                    </div>
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                      <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                      </svg>
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-white/80 backdrop-blur-sm rounded-xl p-4 border border-gray-100 shadow-sm text-center">
                    <div className="text-xl font-bold text-blue-600 mb-1">24/7</div>
                    <div className="text-xs text-gray-600">Support</div>
                  </div>
                  <div className="bg-white/80 backdrop-blur-sm rounded-xl p-4 border border-gray-100 shadow-sm text-center">
                    <div className="text-xl font-bold text-blue-600 mb-1">99.9%</div>
                    <div className="text-xs text-gray-600">Reliability</div>
                  </div>
                </div>
              </div>

              {/* Desktop: Horizontal Layout */}
              <div className="hidden sm:grid grid-cols-3 gap-4 sm:gap-6 pt-6 md:pt-8 border-t border-gray-200">
                <div className="text-center">
                  <div className="text-xl sm:text-2xl font-bold text-blue-600 mb-1">50%</div>
                  <div className="text-xs sm:text-sm text-gray-600">Cost Reduction</div>
                </div>
                <div className="text-center">
                  <div className="text-xl sm:text-2xl font-bold text-blue-600 mb-1">24/7</div>
                  <div className="text-xs sm:text-sm text-gray-600">Support</div>
                </div>
                <div className="text-center">
                  <div className="text-xl sm:text-2xl font-bold text-blue-600 mb-1">99.9%</div>
                  <div className="text-xs sm:text-sm text-gray-600">Reliability</div>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Visual - Desktop Only */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={isVisible ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            {/* Main Visual Container */}
            <div className="relative w-full h-96 bg-gray-50 rounded-2xl overflow-hidden">
              {/* Abstract Geometric Design */}
              <div className="absolute inset-0">
                <div className="absolute top-8 left-8 w-24 h-24 bg-blue-600 rounded-lg opacity-80"></div>
                <div className="absolute top-16 left-20 w-32 h-32 border-4 border-black rounded-lg"></div>
                <div className="absolute bottom-12 right-12 w-20 h-20 bg-black rounded-full"></div>
                <div className="absolute bottom-20 right-8 w-16 h-16 border-4 border-blue-600 rounded-full"></div>
                
                {/* Grid Pattern */}
                <div className="absolute inset-4 opacity-10" style={{
                  backgroundImage: `
                    linear-gradient(rgba(0, 0, 0, 1) 1px, transparent 1px),
                    linear-gradient(90deg, rgba(0, 0, 0, 1) 1px, transparent 1px)
                  `,
                  backgroundSize: '20px 20px'
                }}></div>
              </div>

              {/* Content Cards */}
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 space-y-4">
                <div className="bg-white p-4 rounded-lg shadow-lg border border-gray-200 w-48">
                  <div className="flex items-center justify-between">
                    <div className="text-sm font-semibold text-gray-900">Efficiency</div>
                    <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
                  </div>
                  <div className="text-xs text-gray-600 mt-1">Streamlined Operations</div>
                </div>
                <div className="bg-white p-4 rounded-lg shadow-lg border border-gray-200 w-48 ml-8">
                  <div className="flex items-center justify-between">
                    <div className="text-sm font-semibold text-gray-900">Growth</div>
                    <div className="w-3 h-3 bg-black rounded-full"></div>
                  </div>
                  <div className="text-xs text-gray-600 mt-1">Scalable Solutions</div>
                </div>
              </div>
            </div>

            {/* Floating Elements */}
            <motion.div
              className="absolute -top-4 -right-4 w-12 h-12 bg-blue-600 rounded-lg"
              animate={floatingAnimation}
            ></motion.div>
            <motion.div
              className="absolute -bottom-4 -left-4 w-8 h-8 border-4 border-black rounded-full"
              animate={rotateAnimation}
            ></motion.div>
          </motion.div>
        </div>
      </main>
    </div>
  );
}

export default Hero;