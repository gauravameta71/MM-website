'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import React, { useState, useEffect } from 'react';

const HiringBanner = () => {
  const [currentAvatars, setCurrentAvatars] = useState<string[]>([]);

  // Fetch realistic avatars from randomuser.me
  const fetchRealisticAvatars = async (count: number) => {
    try {
      const res = await fetch(`https://randomuser.me/api/?results=${count}&inc=picture`);
      const data = await res.json();
      const avatarUrls = data.results.map((user: any) => user.picture.large);
      return avatarUrls;
    } catch (error) {
      console.error("Error fetching avatars:", error);
      return [];
    }
  };

  // Load initial avatars and set up interval
  useEffect(() => {
    const loadAvatars = async () => {
      const avatars = await fetchRealisticAvatars(5);
      setCurrentAvatars(avatars);
    };

    loadAvatars();

    const interval = setInterval(async () => {
      const avatars = await fetchRealisticAvatars(5);
      setCurrentAvatars(avatars);
    }, 5000); // Refresh every 5 seconds

    return () => clearInterval(interval);
  }, []);

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  const hoverVariants = {
    hover: {
      y: -5,
      transition: { duration: 0.3, ease: 'easeOut' },
    },
  };

  return (
    <div className="relative bg-gradient-to-r from-indigo-50 to-blue-50 py-12 px-6 rounded-2xl shadow-xl overflow-hidden">
      {/* Decorative Elements */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 0.5 }}
        transition={{ duration: 1.5 }}
        className="absolute -right-10 -top-10 w-40 h-40 rounded-full bg-indigo-100"
      ></motion.div>
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 0.5 }}
        transition={{ duration: 1.5, delay: 0.2 }}
        className="absolute -left-10 -bottom-10 w-60 h-60 rounded-full bg-blue-100"
      ></motion.div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        className="relative z-10 flex flex-col items-center"
      >
        <motion.div variants={itemVariants} className="mb-2">
          <span className="inline-block text-xs uppercase tracking-wider font-medium text-indigo-600 bg-white px-4 py-2 rounded-full shadow-sm">
            We're Hiring
          </span>
        </motion.div>

        <motion.h1 variants={itemVariants} className="text-3xl md:text-4xl font-light text-center text-gray-900 mb-2">
          Source <span className="font-medium text-indigo-600">smarter</span>. Hire <span className="font-medium text-indigo-600">faster</span>.
        </motion.h1>

        <motion.p variants={itemVariants} className="text-xl md:text-2xl text-gray-600 mb-8 text-center">
          Spend less, achieve more with our global talent network
        </motion.p>

        <motion.div variants={itemVariants} className="flex items-center mb-8 relative">
          <div className="flex relative pr-16">
            {currentAvatars.map((avatar, index) => (
              <motion.div
                key={`${avatar}-${index}`}
                whileHover="hover"
                variants={hoverVariants}
                className="w-12 h-12 md:w-16 md:h-16 rounded-full overflow-hidden border-4 border-white shadow-lg relative"
                style={{
                  marginLeft: index !== 0 ? '-12px' : '0',
                  zIndex: currentAvatars.length - index,
                }}
              >
                <Image
                  src={avatar}
                  alt={`Team member ${index + 1}`}
                  width={80}
                  height={80}
                  className="object-cover w-full h-full"
                  loading="lazy"
                  onError={(e) => {
                    e.currentTarget.src = '/fallback-avatar.png'; // Optional fallback image
                  }}
                />
              </motion.div>
            ))}
          </div>

          {/* Number badge */}
          <motion.div
            initial={{ scale: 0, x: -20 }}
            whileInView={{ scale: 1, x: 0 }}
            transition={{ delay: 0.5, duration: 0.5, type: 'spring', stiffness: 200 }}
            viewport={{ once: true }}
            className="absolute right-0 top-1/2 transform -translate-y-1/2 bg-white text-indigo-600 text-sm font-bold px-3 py-2 rounded-full shadow-lg border-2 border-indigo-100 z-50"
          >
            <motion.span
              animate={{
                textShadow: ['0 0 0px rgba(99, 102, 241, 0)', '0 0 8px rgba(99, 102, 241, 0.5)', '0 0 0px rgba(99, 102, 241, 0)'],
              }}
              transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
            >
              +760
            </motion.span>
          </motion.div>
        </motion.div>

        <motion.div variants={itemVariants} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
          <a href="/hire">
            <button className="bg-gradient-to-r from-indigo-600 to-blue-600 text-white font-medium py-3 px-8 rounded-full text-sm md:text-base shadow-lg hover:shadow-xl transition-all duration-300 hover:from-indigo-700 hover:to-blue-700 relative overflow-hidden group">
              <motion.div
                className="absolute inset-0 bg-white/20"
                animate={{
                  x: ['-100%', '100%'],
                  opacity: [0, 1, 0],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  repeatDelay: 3,
                }}
                style={{
                  background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)',
                }}
              />
              <span className="relative z-10">Start Hiring Today</span>
              <motion.svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-4 h-4 ml-2 inline relative z-10"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                animate={{ x: 0 }}
                whileHover={{ x: 3 }}
                transition={{ type: 'spring', stiffness: 400 }}
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </motion.svg>
            </button>
          </a>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default HiringBanner;