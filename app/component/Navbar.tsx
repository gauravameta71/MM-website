'use client'
import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const mobileMenuRef = useRef(null);

    useEffect(() => {
        const handleOutsideClick = (event: MouseEvent) => {
            if (mobileMenuRef.current && !(mobileMenuRef.current as HTMLElement).contains(event.target as Node)) {
                setIsMobileMenuOpen(false);
            }
        };

        document.addEventListener("mousedown", handleOutsideClick);
        return () => document.removeEventListener("mousedown", handleOutsideClick);
    }, []);

    const navItems = [
        { href: '/', label: 'Home' },
        { href: '/services', label: 'Services' },
        { href: '/company', label: 'Company' },
        { href: '/sample', label: 'Sample' },
        { href: '/blog', label: 'Blog' },
        { href: '/pricing', label: 'Pricing' },
    ];

    return (
        <nav className="text-black bg-white shadow-md">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center py-4">
                    <Link href="/" className="flex items-center">
                        <Image src="/MM.png" alt="MindMosaic Logo" width={40} height={40} className="mr-2" />
                        <span className="text-2xl sm:text-3xl font-bold text-black">MindMosaic.</span>
                    </Link>
                    <div className="hidden md:flex items-center space-x-6">
                        {navItems.map((item) => (
                            <Link key={item.href} href={item.href} className="text-gray-600 hover:text-indigo-600 transition-colors duration-300">
                                {item.label}
                            </Link>
                        ))}
                        <Link href="/hire" className="inline-flex relative items-center px-8 py-1 overflow-hidden text-base font-medium border-2 border-black hover:border-indigo-600 rounded-full hover:text-white group hover:bg-gray-50">
                            <span className="absolute left-0 block w-full h-0 transition-all bg-indigo-600 opacity-100 group-hover:h-full top-1/2 group-hover:top-0 duration-400 ease"></span>
                            <span className="absolute right-0 flex items-center justify-start w-5 h-5 duration-300 transform translate-x-full group-hover:translate-x-0 ease">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
                            </span>
                            <span className="relative text-sm">Hire</span>
                        </Link>
                    </div>
                    <div className="md:hidden">
                        <button
                            className="text-gray-600 hover:text-indigo-600 focus:outline-none transition-colors duration-300"
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        >
                            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                            </svg>
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        ref={mobileMenuRef}
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.3 }}
                        className="fixed inset-0 bg-white z-50 overflow-y-auto"
                    >
                        <div className="flex justify-between items-center p-4 border-b">
                            <Link href="/" className="flex items-center" onClick={() => setIsMobileMenuOpen(false)}>
                                <Image src="/MM.png" alt="MindMosaic Logo" width={32} height={32} className="mr-2" />
                                <span className="text-xl font-bold text-black">MindMosaic.</span>
                            </Link>
                            <button
                                className="text-gray-600 hover:text-indigo-600 focus:outline-none transition-colors duration-300"
                                onClick={() => setIsMobileMenuOpen(false)}
                            >
                                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>
                        <div className="flex flex-col space-y-4 p-4">
                            {navItems.map((item) => (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    className="text-gray-600 hover:text-indigo-600 transition-colors duration-300 text-lg"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                >
                                    {item.label}
                                </Link>
                            ))}
                            <Link
                                href="/hire"
                                className="inline-block border-2 border-black rounded-full px-4 py-2 hover:bg-black hover:text-white transition-colors duration-300"
                                onClick={() => setIsMobileMenuOpen(false)}
                            >
                                Hire
                            </Link>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;