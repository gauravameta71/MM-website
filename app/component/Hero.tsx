'use client'
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Head from 'next/head';
import LottieAnimation from './LottieAnimation'; // Import the LottieAnimation component

const Hero = () => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        setIsVisible(true);
    }, []);

    const fadeInUp = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 }
    };

    return (
        <div className='relative min-h-screen bg-gradient-to-b from-blue-100 to-white text-gray-900 lg:bg-white'>
            <Head>
                <title>Expert Outsourcing Solutions for Business Growth</title>
                <meta name="description" content="Tailored outsourcing solutions designed to enhance your business growth and streamline operations. Our expert services simplify the outsourcing process for companies of all sizes." />
                <meta name="keywords" content="outsourcing, business solutions, streamline operations, expert services, business growth" />
                <meta name="author" content="AscendMind United" />
                <meta name="google-site-verification" content="U4IaW2S3zF8nVOWbFClhYFpOTiPs34LtCei1pT8TByA" />
                <link rel="icon" href="/favicon.ico" />
            </Head>

            {/* Lottie Animation */}
            <LottieAnimation className={undefined} />

            <main className="h-screen flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 pt-10 pb-[-900px] lg:pt-20 lg:pb-20 z-10">
                <motion.div
                    initial="hidden"
                    animate={isVisible ? "visible" : "hidden"}
                    variants={{ visible: { transition: { staggerChildren: 0.2 } } }}
                    className="text-center max-w-3xl"
                >
                    <motion.h1 
                        className="text-4xl sm:text-5xl font-semibold mb-2"
                        variants={fadeInUp}
                    >
                        Outsourcing Simplified
                    </motion.h1>
                    <motion.h2 
                        className="text-2xl sm:text-3xl font-light mb-4"
                        variants={fadeInUp}
                    >
                        Streamline. Optimize. Grow.
                    </motion.h2>
                    <motion.p 
                        className="text-base sm:text-lg mb-6"
                        variants={fadeInUp}
                    >
                        Expert services that adapt to your business needs. We make outsourcing simple, so you can focus on what matters.
                    </motion.p>
                    <motion.div 
                        className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-4"
                        variants={fadeInUp}
                    >
                        <a href="/services" className="px-6 py-3 bg-indigo-600 text-white rounded-full font-medium hover:bg-indigo-700 transition duration-300">
                            Our Services
                        </a>
                        <a href="/contact" className="px-6 py-3 border-2 border-indigo-600 text-indigo-600 rounded-full font-medium hover:bg-indigo-600 hover:text-white transition duration-300">
                            Get in Touch
                        </a>
                    </motion.div>
                </motion.div>
            </main>
        </div>
    );
}

export default Hero;
