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

    return (
        <div className='relative min-h-screen mt-14 bg-white'>
            <Head>
                <title>Professional Outsourcing Solutions | Business Excellence</title>
                <meta name="description" content="Expert outsourcing services for businesses seeking operational excellence. Streamlined solutions that drive efficiency and growth." />
                <meta name="keywords" content="outsourcing, business solutions, operational excellence, professional services, business growth" />
                <meta name="author" content="AscendMind United" />
                <link rel="icon" href="/favicon.ico" />
            </Head>

            {/* Subtle Grid Pattern */}
            <div className="absolute inset-0 opacity-5">
                <div className="h-full w-full" style={{
                    backgroundImage: `
                        linear-gradient(rgba(0, 0, 0, 0.1) 1px, transparent 1px),
                        linear-gradient(90deg, rgba(0, 0, 0, 0.1) 1px, transparent 1px)
                    `,
                    backgroundSize: '50px 50px'
                }}></div>
            </div>

            {/* Geometric Accent */}
            <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-blue-50 to-transparent opacity-60"></div>
            
            <main className="relative h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
                <div className="grid lg:grid-cols-2 gap-12 items-center w-full">
                    
                    {/* Left Content */}
                    <motion.div
                        initial="hidden"
                        animate={isVisible ? "visible" : "hidden"}
                        variants={staggerContainer}
                        className="space-y-8"
                    >
                        <motion.div 
                            className="inline-flex items-center px-4 py-2 border border-blue-600 rounded-full text-blue-600 text-sm font-medium"
                            variants={fadeInUp}
                        >
                            Trusted by Fortune 500 Companies
                        </motion.div>

                        <motion.h1 
                            className="text-5xl lg:text-6xl font-bold text-black leading-tight"
                            variants={fadeInUp}
                        >
                            Professional
                            <br />
                            <span className="text-blue-600">Outsourcing</span>
                            <br />
                            Solutions
                        </motion.h1>

                        <motion.p 
                            className="text-lg text-gray-600 leading-relaxed max-w-xl"
                            variants={fadeInUp}
                        >
                            Transform your business operations with our expert outsourcing services. 
                            We deliver measurable results that drive efficiency and sustainable growth.
                        </motion.p>

                        <motion.div 
                            className="flex flex-col sm:flex-row gap-4"
                            variants={fadeInUp}
                        >
                            <motion.a 
                                href="/services" 
                                className="inline-flex items-center justify-center px-8 py-4 bg-blue-600 text-white font-semibold rounded-full hover:bg-blue-700 transition-colors duration-200"
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                            >
                                View Our Services
                            </motion.a>
                            
                            <motion.a 
                                href="/contact" 
                                className="inline-flex items-center justify-center px-8 py-4 border-2 border-black text-black font-semibold rounded-full hover:bg-black hover:text-white transition-all duration-200"
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                            >
                                Schedule Consultation
                            </motion.a>
                        </motion.div>

                        {/* Key Benefits */}
                        <motion.div
                            className="grid grid-cols-3 gap-6 pt-8 border-t border-gray-200"
                            variants={fadeInUp}
                        >
                            <div className="text-center">
                                <div className="text-2xl font-bold text-blue-600 mb-1">50%</div>
                                <div className="text-sm text-gray-600">Cost Reduction</div>
                            </div>
                            <div className="text-center">
                                <div className="text-2xl font-bold text-blue-600 mb-1">24/7</div>
                                <div className="text-sm text-gray-600">Support</div>
                            </div>
                            <div className="text-center">
                                <div className="text-2xl font-bold text-blue-600 mb-1">99.9%</div>
                                <div className="text-sm text-gray-600">Reliability</div>
                            </div>
                        </motion.div>
                    </motion.div>

                    {/* Right Visual */}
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
                            animate={{ y: [-5, 5, -5] }}
                            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                        ></motion.div>
                        
                        <motion.div
                            className="absolute -bottom-4 -left-4 w-8 h-8 border-4 border-black rounded-full"
                            animate={{ rotate: [0, 360] }}
                            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                        ></motion.div>
                    </motion.div>
                </div>
            </main>
        </div>
    );
}

export default Hero;