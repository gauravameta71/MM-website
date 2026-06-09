'use client'
import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Home, Zap, Users, Building, FileText, Gem, MessageCircle } from 'lucide-react';

const Navbar = () => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const [hoveredItem, setHoveredItem] = useState<string | null>(null);
    const mobileMenuRef = useRef<HTMLDivElement>(null);
    const pathname = usePathname();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };

        const handleOutsideClick = (event: MouseEvent) => {
            if (mobileMenuRef.current && !mobileMenuRef.current.contains(event.target as Node)) {
                setIsMobileMenuOpen(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        document.addEventListener("mousedown", handleOutsideClick);
        
        return () => {
            window.removeEventListener('scroll', handleScroll);
            document.removeEventListener("mousedown", handleOutsideClick);
        };
    }, []);

    const navItems = [
        { href: '/', label: 'Home', icon: Home },
        { href: '/services', label: 'Academic Services', icon: Zap },
        { href: '/students-pathway', label: 'Student Pathways', icon: Users },
        // { href: '/insights', label: 'Insights', icon: FileText },
        { href: '/about', label: 'About', icon: Building },
        { href: '/contact', label: 'Contact', icon: MessageCircle },
       
    ];

    const menuVariants = {
        closed: {
            opacity: 0,
            x: "100%",
            transition: {
                type: "spring",
                stiffness: 400,
                damping: 40,
                staggerChildren: 0.1,
                staggerDirection: -1
            }
        },
        open: {
            opacity: 1,
            x: "0%",
            transition: {
                type: "spring",
                stiffness: 400,
                damping: 40,
                staggerChildren: 0.1,
                delayChildren: 0.1
            }
        }
    };

    const itemVariants = {
        closed: { opacity: 0, x: 50 },
        open: { opacity: 1, x: 0 }
    };

    // Function to check if the current path matches the nav item
    const isActive = (href: string) => {
        if (href === '/') {
            return pathname === '/';
        }
        return pathname.startsWith(href);
    };

    return (
        <>
            <nav className={`fixed top-0 left-1/2 transform -translate-x-1/2 w-11/12 max-w-7xl mt-4 rounded-2xl shadow-2xl z-50 transition-all duration-500 ${
                isScrolled 
                    ? 'bg-white/98 backdrop-blur-2xl border border-gray-200/60 shadow-xl' 
                    : 'bg-white/95 backdrop-blur-xl border border-gray-100/40 shadow-lg'
            }`}>
                <div className="px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-16">
                        
                        {/* Enhanced Logo */}
                        <div className="flex items-center flex-shrink-0">
                            <Link href="/" className="flex items-center space-x-3 group">
                                <div className="relative">
                                    <motion.div
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                        className="relative"
                                    >
                                        <Image 
                                            src="/Moryn.png" 
                                            alt="Moryn Logo" 
                                            width={40} 
                                            height={40} 
                                            className="transition-all duration-300 group-hover:drop-shadow-lg" 
                                        />
                                        <motion.div
                                            className="absolute -inset-1 bg-gradient-to-r from-blue-500 via-purple-500 to-indigo-500 rounded-full opacity-0 group-hover:opacity-20 blur-sm transition-opacity duration-300"
                                            animate={{ rotate: 360 }}
                                            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                                        />
                                    </motion.div>
                                </div>
                                <div className="flex flex-col">
                                    <motion.span 
                                        className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-gray-900 via-blue-800 to-purple-800 bg-clip-text text-transparent"
                                        whileHover={{ scale: 1.02 }}
                                        transition={{ type: "spring", stiffness: 400 }}
                                    >
                                        MORYN
                                    </motion.span>
                                    <span className="text-xs sm:text-sm font-medium text-gray-600 -mt-1 tracking-wider">
                                        NETWORK
                                    </span>
                                </div>
                            </Link>
                        </div>

                        {/* Enhanced Desktop Navigation - Fixed z-index and positioning */}
                        <div className="hidden lg:flex items-center space-x-1 relative z-10">
                            {navItems.map((item) => {
                                const IconComponent = item.icon;
                                const active = isActive(item.href);
                                return (
                                    <Link
                                        key={item.href}
                                        href={item.href}
                                        className={`relative px-4 py-2.5 text-sm font-medium rounded-xl transition-all duration-300 flex items-center z-20 ${
                                            active 
                                                ? 'text-blue-600 bg-gradient-to-r from-blue-50 to-indigo-50' 
                                                : 'text-gray-700 hover:text-blue-600'
                                        }`}
                                        onMouseEnter={() => setHoveredItem(item.href)}
                                        onMouseLeave={() => setHoveredItem(null)}
                                    >
                                        <span className="relative z-30">{item.label}</span>
                                        
                                        {/* Enhanced hover background - Fixed z-index */}
                                        {hoveredItem === item.href && !active && (
                                            <motion.div
                                                className="absolute inset-0 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl z-10"
                                                layoutId="hover-bg"
                                                initial={{ opacity: 0 }}
                                                animate={{ opacity: 1 }}
                                                exit={{ opacity: 0 }}
                                            />
                                        )}
                                        
                                        {/* Enhanced bottom border - shows for active or hovered */}
                                        <motion.div
                                            className="absolute inset-x-0 bottom-0 h-0.5 bg-gradient-to-r from-blue-500 via-purple-500 to-indigo-600 rounded-full z-10"
                                            initial={{ scaleX: 0 }}
                                            animate={{ scaleX: (active || hoveredItem === item.href) ? 1 : 0 }}
                                            transition={{ duration: 0.3, ease: "easeInOut" }}
                                        />

                                        {/* Active indicator dot */}
                                        {active && (
                                            <motion.div
                                                className="absolute -top-1 -right-1 w-2 h-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full z-30"
                                                initial={{ scale: 0 }}
                                                animate={{ scale: 1 }}
                                                transition={{ type: "spring", stiffness: 400 }}
                                            />
                                        )}
                                    </Link>
                                );
                            })}
                        </div>

                        {/* Enhanced CTA Button */}
                        <div className="hidden lg:flex items-center relative z-10">
                            <motion.div
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                <Link
                                    href="https://wa.me/443308285951"
                                    className="relative inline-flex items-center px-6 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 rounded-full shadow-lg hover:shadow-2xl transition-all duration-300 group overflow-hidden"
                                >
                                    {/* Animated background */}
                                    <motion.div
                                        className="absolute inset-0 bg-gradient-to-r from-blue-700 via-purple-700 to-indigo-700"
                                        initial={{ x: "-100%" }}
                                        whileHover={{ x: "0%" }}
                                        transition={{ duration: 0.3 }}
                                    />
                                    
                                    {/* Shimmer effect */}
                                    <motion.div
                                        className="absolute inset-0 bg-white/20"
                                        animate={{ 
                                            x: ["-100%", "100%"],
                                            opacity: [0, 1, 0]
                                        }}
                                        transition={{ 
                                            duration: 2,
                                            repeat: Infinity,
                                            repeatDelay: 3
                                        }}
                                        style={{
                                            background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)"
                                        }}
                                    />
                                    
                                    <span className="relative z-10">Speak With an Advisor</span>
                                    <motion.svg 
                                        className="relative z-10 ml-2 w-4 h-4" 
                                        fill="none" 
                                        stroke="currentColor" 
                                        viewBox="0 0 24 24"
                                        animate={{ x: 0 }}
                                        whileHover={{ x: 3 }}
                                        transition={{ type: "spring", stiffness: 400 }}
                                    >
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                                    </motion.svg>
                                </Link>
                            </motion.div>
                        </div>

                        {/* Enhanced Mobile Menu Button */}
                        <div className="lg:hidden">
                            <motion.button
                                className="inline-flex items-center justify-center p-2 text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-all duration-200"
                                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                                whileTap={{ scale: 0.95 }}
                            >
                                <span className="sr-only">Open main menu</span>
                                <div className="w-6 h-6 relative">
                                    <motion.span 
                                        className="absolute block w-full h-0.5 bg-current rounded-full"
                                        animate={{
                                            top: isMobileMenuOpen ? "11px" : "4px",
                                            rotate: isMobileMenuOpen ? 45 : 0
                                        }}
                                        transition={{ duration: 0.3 }}
                                    />
                                    <motion.span 
                                        className="absolute block w-full h-0.5 bg-current rounded-full top-2.5"
                                        animate={{ opacity: isMobileMenuOpen ? 0 : 1 }}
                                        transition={{ duration: 0.3 }}
                                    />
                                    <motion.span 
                                        className="absolute block w-full h-0.5 bg-current rounded-full"
                                        animate={{
                                            top: isMobileMenuOpen ? "11px" : "18px",
                                            rotate: isMobileMenuOpen ? -45 : 0
                                        }}
                                        transition={{ duration: 0.3 }}
                                    />
                                </div>
                            </motion.button>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Enhanced Mobile Menu */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        ref={mobileMenuRef}
                        initial="closed"
                        animate="open"
                        exit="closed"
                        variants={menuVariants}
                        className="fixed inset-0 bg-white/98 backdrop-blur-xl z-50 lg:hidden"
                    >
                        <div className="flex flex-col h-full">
                            {/* Enhanced Mobile Header */}
                            <motion.div 
                                className="flex items-center justify-between p-4 border-b border-gray-200/60 bg-white/50"
                                variants={itemVariants}
                            >
                                <Link href="/" className="flex items-center space-x-3" onClick={() => setIsMobileMenuOpen(false)}>
                                    <div className="relative">
                                        <Image src="/Moryn.png" alt="Moryn Logo" width={36} height={36} />
                                        <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full opacity-20 blur-sm"></div>
                                    </div>
                                    <div className="flex flex-col">
                                        <span className="text-xl font-bold bg-gradient-to-r from-gray-900 to-blue-800 bg-clip-text text-transparent">
                                            MORYN
                                        </span>
                                        <span className="text-xs font-medium text-gray-600 -mt-1 tracking-wider">
                                            NETWORK
                                        </span>
                                    </div>
                                </Link>
                                <motion.button
                                    className="p-2 text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-colors duration-200"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    whileTap={{ scale: 0.95 }}
                                >
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                    </svg>
                                </motion.button>
                            </motion.div>

                            {/* Enhanced Mobile Navigation */}
                            <motion.div 
                                className="flex flex-col p-4 space-y-2"
                                variants={itemVariants}
                            >
                                {navItems.map((item, index) => {
                                    const IconComponent = item.icon;
                                    const active = isActive(item.href);
                                    return (
                                        <motion.div
                                            key={item.href}
                                            variants={itemVariants}
                                            custom={index}
                                        >
                                            <Link
                                                href={item.href}
                                                className={`flex items-center space-x-3 px-4 py-3 text-lg font-medium rounded-xl transition-all duration-300 group relative ${
                                                    active 
                                                        ? 'text-blue-600 bg-gradient-to-r from-blue-50 to-indigo-50 border-l-4 border-blue-500' 
                                                        : 'text-gray-700 hover:text-blue-600 hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50'
                                                }`}
                                                onClick={() => setIsMobileMenuOpen(false)}
                                            >
                                                <IconComponent 
                                                    size={20} 
                                                    className={`transition-all duration-300 ${
                                                        active ? 'opacity-100 text-blue-600' : 'opacity-70 group-hover:opacity-100'
                                                    }`} 
                                                />
                                                <span>{item.label}</span>
                                                
                                                {/* Active indicator for mobile */}
                                                {active ? (
                                                    <motion.div
                                                        className="ml-auto w-2 h-2 bg-blue-500 rounded-full"
                                                        initial={{ scale: 0 }}
                                                        animate={{ scale: 1 }}
                                                        transition={{ type: "spring", stiffness: 400 }}
                                                    />
                                                ) : (
                                                    <motion.div
                                                        className="ml-auto w-2 h-2 bg-blue-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                                                        whileHover={{ scale: 1.2 }}
                                                    />
                                                )}
                                            </Link>
                                        </motion.div>
                                    );
                                })}
                                
                                <motion.div 
                                    className="pt-4"
                                    variants={itemVariants}
                                >
                                    <Link
                                        href="/hire"
                                        className="relative block w-full text-center px-6 py-3 text-white font-semibold bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group"
                                        onClick={() => setIsMobileMenuOpen(false)}
                                    >
                                        <motion.div
                                            className="absolute inset-0 bg-gradient-to-r from-blue-700 via-purple-700 to-indigo-700"
                                            initial={{ x: "-100%" }}
                                            whileHover={{ x: "0%" }}
                                            transition={{ duration: 0.3 }}
                                        />
                                        <span className="relative z-10">Get Started</span>
                                    </Link>
                                </motion.div>
                            </motion.div>

                            {/* Mobile Footer */}
                            <motion.div 
                                className="mt-auto p-4 border-t border-gray-200/60 bg-gray-50/50"
                                variants={itemVariants}
                            >
                                <div className="text-center">
                                    <p className="text-sm text-gray-600">
                                        Transform your business with
                                    </p>
                                    <p className="text-sm font-semibold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                                        Professional Solutions
                                    </p>
                                </div>
                            </motion.div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default Navbar;