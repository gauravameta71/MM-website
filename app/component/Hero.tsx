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
    <div className='relative min-h-[100dvh] lg:mt-20 bg-white overflow-hidden'>
      <Head>
        <title>MORYN ANETWORK | Global Academic Consultancy</title>
        <meta name="description" content="Premium international academic consultancy for students seeking structured guidance to global education opportunities. Trusted mentorship for university admissions and career pathways." />
        <meta name="keywords" content="academic consultancy, international education, university admissions, study abroad guidance, dissertation mentorship, research consultancy" />
        <meta name="author" content="MORYN ANETWORK" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      {/* Subtle Grid Pattern */}
      <div className="fixed inset-0 pt-8 opacity-5">
        <div className="h-full w-full" style={{
          backgroundImage: `
            linear-gradient(rgba(0, 0, 0, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0, 0, 0, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px'
        }}></div>
      </div>

      {/* Mobile Background Elements - Global Academic Network Theme */}
      <div className="lg:hidden overflow-hidden">
        {/* Dynamic Gradient Backgrounds */}
        <div className="absolute top-0 right-0 w-4/5 h-80 bg-gradient-to-bl from-blue-100 via-purple-50 to-transparent opacity-70"></div>
        <div className="absolute bottom-0 left-0 w-3/5 h-48 bg-gradient-to-tr from-emerald-50 via-blue-25 to-transparent opacity-60"></div>
        <div className="absolute top-1/3 left-0 w-2/3 h-32 bg-gradient-to-r from-orange-50 to-transparent opacity-40"></div>
        
        {/* Floating Global Network Elements */}
        {/* Large Globe Icon */}
        <motion.div
          className="absolute top-16 right-4 w-12 h-12 text-blue-500 opacity-40"
          animate={{
            rotate: [0, 360],
            scale: [1, 1.1, 1],
            y: [-8, 8, -8],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </motion.div>

        {/* Connected Dots Network */}
        <motion.div
          className="absolute top-28 left-6 w-8 h-8 text-purple-400 opacity-35"
          animate={{
            x: [-6, 6, -6],
            y: [-4, 4, -4],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
        </motion.div>

        {/* Academic Cap */}
        <motion.div
          className="absolute top-48 right-8 w-10 h-10 text-cyan-400 opacity-30"
          animate={{
            y: [-12, 12, -12],
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
          </svg>
        </motion.div>

        {/* Mentorship/Users Icon */}
        <motion.div
          className="absolute top-72 left-4 w-9 h-9 text-emerald-500 opacity-35"
          animate={{
            rotate: [0, -15, 15, 0],
            x: [-5, 5, -5],
            scale: [1, 1.15, 1],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
          </svg>
        </motion.div>

        {/* Global Opportunities Compass */}
        <motion.div
          className="absolute bottom-72 right-6 w-8 h-8 text-orange-400 opacity-40"
          animate={{
            rotate: [0, 360],
            y: [-6, 6, -6],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
          </svg>
        </motion.div>

        {/* Scholarship/Growth */}
        <motion.div
          className="absolute bottom-56 left-8 w-7 h-7 text-green-500 opacity-35"
          animate={{
            scale: [1, 1.3, 1],
            rotate: [0, 5, -5, 0],
            x: [-3, 3, -3],
          }}
          transition={{
            duration: 4.5,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
          </svg>
        </motion.div>

        {/* Career Path Arrow */}
        <motion.div
          className="absolute bottom-40 right-12 w-9 h-9 text-blue-600 opacity-45"
          animate={{
            y: [-10, -20, -10],
            x: [0, 5, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 3.5,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
          </svg>
        </motion.div>

        {/* Trust/Shield */}
        <motion.div
          className="absolute bottom-28 left-12 w-6 h-6 text-indigo-500 opacity-30"
          animate={{
            scale: [1, 1.1, 1],
            y: [-4, 4, -4],
            rotate: [0, 10, -10, 0],
          }}
          transition={{
            duration: 5.5,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
          </svg>
        </motion.div>

        {/* Structure/Gear */}
        <motion.div
          className="absolute top-96 right-16 w-7 h-7 text-gray-500 opacity-25"
          animate={{
            rotate: [0, 360],
            scale: [1, 1.15, 1],
            x: [-3, 3, -3],
          }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
        </motion.div>

        {/* Communication/Support */}
        <motion.div
          className="absolute top-80 left-16 w-6 h-6 text-pink-400 opacity-30"
          animate={{
            y: [-8, 8, -8],
            rotate: [0, 15, -15, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
          </svg>
        </motion.div>

        {/* Floating Geometric Shapes */}
        <motion.div
          className="absolute top-32 left-20 w-4 h-4 bg-blue-400 rounded-full opacity-20"
          animate={{
            y: [-15, 15, -15],
            x: [-8, 8, -8],
            scale: [1, 1.5, 1],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />

        <motion.div
          className="absolute bottom-48 right-20 w-3 h-3 bg-purple-400 opacity-25"
          style={{ clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)' }}
          animate={{
            rotate: [0, 360],
            y: [-10, 10, -10],
            scale: [1, 1.3, 1],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />

        <motion.div
          className="absolute top-64 right-4 w-5 h-5 bg-emerald-400 opacity-15"
          style={{ clipPath: 'polygon(20% 0%, 80% 0%, 100% 20%, 100% 80%, 80% 100%, 20% 100%, 0% 80%, 0% 20%)' }}
          animate={{
            rotate: [0, -360],
            scale: [1, 1.4, 1],
            x: [-6, 6, -6],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>

      {/* Desktop Geometric Accent */}
      <div className="hidden lg:block fixed top-0 right-0 w-1/3 h-full bg-gradient-to-l from-blue-50 to-transparent opacity-60"></div>

      <main className="relative flex items-center justify-center px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto min-h-[100dvh] lg:pt-4 lg:pb-8">
        <div className="grid lg:grid-cols-2 gap-6 lg:gap-12 items-center w-full py-8 lg:py-0">
          {/* Left Content */}
          <motion.div
            initial="hidden"
            animate={isVisible ? "visible" : "hidden"}
            variants={staggerContainer}
            className="space-y-4 md:space-y-6 lg:space-y-8 relative z-10"
          >
            <motion.div
              className="inline-flex items-center px-3 py-1.5 md:px-4 md:py-2 border border-blue-600 rounded-full text-blue-600 text-xs md:text-sm font-medium bg-blue-50/50 backdrop-blur-sm"
              variants={fadeInUp}
            >
              Trusted Global Academic Network
            </motion.div>

            <motion.h1
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-black leading-tight"
              variants={fadeInUp}
            >
              Global{' '}
              <span className="text-blue-600 relative">
                Academic
                {/* Mobile accent line */}
                <div className="lg:hidden absolute -bottom-1 left-0 w-full h-0.5 bg-gradient-to-r from-blue-600 to-blue-400"></div>
              </span>{' '}
              Guidance
            </motion.h1>

            <motion.p
              className="text-sm sm:text-base md:text-lg text-gray-600 leading-relaxed max-w-xl"
              variants={fadeInUp}
            >
              Structured academic consultancy for students pursuing international education. From admissions to dissertation, receive professional mentorship across your entire academic journey.
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-2"
              variants={fadeInUp}
            >
              <motion.a
                href="/services"
                className="inline-flex items-center justify-center px-6 py-3 sm:px-8 sm:py-4 bg-blue-600 text-white font-semibold rounded-full hover:bg-blue-700 transition-all duration-200 text-sm sm:text-base shadow-lg hover:shadow-xl"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Explore Services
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
                Book Consultation
              </motion.a>
            </motion.div>

            {/* Enhanced Key Benefits - Optimized spacing */}
            <motion.div
              className="pt-4 md:pt-6 lg:pt-8"
              variants={fadeInUp}
            >
              {/* Mobile: Compact Vertical Stack */}
              <div className="sm:hidden space-y-3">
                <div className="bg-white/80 backdrop-blur-sm rounded-xl p-4 border border-gray-100 shadow-sm">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-2xl font-bold text-blue-600 mb-1">4+</div>
                      <div className="text-sm text-gray-600">Service Tiers</div>
                    </div>
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                      <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                      </svg>
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-white/80 backdrop-blur-sm rounded-xl p-3 border border-gray-100 shadow-sm text-center">
                    <div className="text-xl font-bold text-blue-600 mb-1">100+</div>
                    <div className="text-xs text-gray-600">University Pathways</div>
                  </div>
                  <div className="bg-white/80 backdrop-blur-sm rounded-xl p-3 border border-gray-100 shadow-sm text-center">
                    <div className="text-xl font-bold text-blue-600 mb-1">1:1</div>
                    <div className="text-xs text-gray-600">Mentorship</div>
                  </div>
                </div>
              </div>

              {/* Desktop: Horizontal Layout */}
              <div className="hidden sm:grid grid-cols-3 gap-4 sm:gap-6 pt-6 md:pt-8 border-t border-gray-200">
                <div className="text-center">
                  <div className="text-xl sm:text-2xl font-bold text-blue-600 mb-1">4+</div>
                  <div className="text-xs sm:text-sm text-gray-600">Specialized Service Tiers</div>
                </div>
                <div className="text-center">
                  <div className="text-xl sm:text-2xl font-bold text-blue-600 mb-1">100+</div>
                  <div className="text-xs sm:text-sm text-gray-600">Global University Connections</div>
                </div>
                <div className="text-center">
                  <div className="text-xl sm:text-2xl font-bold text-blue-600 mb-1">1:1</div>
                  <div className="text-xs sm:text-sm text-gray-600">Dedicated Academic Mentorship</div>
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
                    <div className="text-sm font-semibold text-gray-900">Mentorship</div>
                    <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
                  </div>
                  <div className="text-xs text-gray-600 mt-1">Structured academic guidance</div>
                </div>
                <div className="bg-white p-4 rounded-lg shadow-lg border border-gray-200 w-48 ml-8">
                  <div className="flex items-center justify-between">
                    <div className="text-sm font-semibold text-gray-900">Global Access</div>
                    <div className="w-3 h-3 bg-black rounded-full"></div>
                  </div>
                  <div className="text-xs text-gray-600 mt-1">International university pathways</div>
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