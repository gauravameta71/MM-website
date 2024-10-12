"use client";

import { useState, useRef, useEffect } from 'react';
import Head from 'next/head';

const Hero = () => {
    const [isServicesDropdownOpen, setIsServicesDropdownOpen] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement | null>(null);

    return (
        <div className='h-full pl-6 pr-6 pt-4'>
            <Head>
                <title>Expert Outsourcing Solutions | Reliable & Cost-Effective Services</title>
                <meta name="description" content="Discover top-notch outsourcing services designed to streamline your business operations. Our expert team offers reliable and cost-effective solutions to meet your needs. Explore our range of services and boost your business efficiency today!" />
                <link rel="icon" href="/favicon.ico" />
                {/* You can add other meta tags for SEO here if needed */}
            </Head>
            <div className="border-blue-500 rounded-xl h-[680px] relative">
                <main className="relative h-full rounded-xl overflow-hidden">
                    <video
                        autoPlay
                        loop
                        muted
                        className="absolute inset-0 w-full h-full object-cover"
                        style={{ zIndex: -1 }} // Ensures video stays behind other content
                    >
                        <source src="https://cdn.pixabay.com/video/2016/05/12/3132-166335897_large.mp4" type="video/mp4" />
                        Your browser does not support the video tag.
                    </video>

                    <div className="inset-0 opacity-100 relative z-20">
                        <nav className="flex justify-between items-center py-4 px-6">
                            <div className="text-2xl sm:text-3xl font-bold text-white">MindMosaic.</div>
                            <button
                                className="md:hidden text-white text-3xl"
                                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            >
                                ☰
                            </button>
                            <div className="hidden md:flex space-x-4">
                                <a href="/" className="text-white hover:text-gray-300">Home</a>

                                {/* SERVICES */}
                                {/* <div
                                    className="relative"
                                    onMouseEnter={() => setIsServicesDropdownOpen(true)}
                                    onMouseLeave={() => {
                                        setTimeout(() => setIsServicesDropdownOpen(false), 600); // 300ms delay
                                    }}
                                >
                                    <a href="/services" className="text-white hover:text-gray-300">Services</a>
                                    {isServicesDropdownOpen && (
                                        <div className="absolute left-0 mt-2 w-48 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5">
                                            <div className="py-1" role="menu" aria-orientation="vertical" aria-labelledby="options-menu">
                                                <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100" role="menuitem">Services</a>
                                                <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100" role="menuitem">Services Detail</a>
                                                <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100" role="menuitem">Industries</a>
                                                <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100" role="menuitem">Industries Detail</a>
                                            </div>
                                        </div>
                                    )}
                                </div> */}
                                {/* SERVICES */}

                                <a href="/services" className="text-white hover:text-gray-300">Services</a>
                                <a href="/company" className="text-white hover:text-gray-300">Company</a>
                                <a href="/sample" className="text-white hover:text-gray-300">Sample</a>
                                <a href="/blog" className="text-white hover:text-gray-300">Blog</a>
                                <a href="/pricing" className="text-white hover:text-gray-300">Pricing</a>
                            </div>
                            <a href="/hire" className="hidden md:inline-flex relative items-center px-8 py-1 overflow-hidden text-base font-medium border-2 border-white hover:border-indigo-600 rounded-full text-white hover:text-white group hover:bg-gray-50">
                                <span className="absolute left-0 block w-full h-0 transition-all bg-indigo-600 opacity-100 group-hover:h-full top-1/2 group-hover:top-0 duration-400 ease"></span>
                                <span className="absolute right-0 flex items-center justify-start w-5 h-5 duration-300 transform translate-x-full group-hover:translate-x-0 ease">
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
                                </span>
                                <span className="relative text-sm"> Hire</span>
                            </a>



                        </nav>
                    </div>

                    {/* Mobile Menu */}
                    {isMobileMenuOpen && (
                        <div className="fixed inset-0 bg-gray-800 bg-opacity-95 z-50">
                            <div className="flex justify-between items-center p-6">
                                <div className="text-2xl font-bold text-white">MindMosaic.</div>
                                <button
                                    className="text-white text-3xl"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                >
                                    ×
                                </button>
                            </div>
                            <div className="flex flex-col space-y-4 p-6">
                                <a href="#" className="text-white">Home</a>
                                {/* SERVICES */}
                                {/* <div
                                    className="relative"
                                    onMouseEnter={() => setIsServicesDropdownOpen(true)}
                                    onMouseLeave={() => {
                                        setTimeout(() => setIsServicesDropdownOpen(false), 600); // 300ms delay
                                    }}
                                >
                                    <a href="#" className="text-white hover:text-gray-300 text-xl">Services</a>
                                    {isServicesDropdownOpen && (
                                        <div className="absolute left-0 mt-2 w-48 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5">
                                            <div className="py-1" role="menu" aria-orientation="vertical" aria-labelledby="options-menu">
                                                <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100" role="menuitem">Services</a>
                                                <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100" role="menuitem">Services Detail</a>
                                                <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100" role="menuitem">Industries</a>
                                                <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100" role="menuitem">Industries Detail</a>
                                            </div>
                                        </div>
                                    )}
                                </div> */}
                                {/* SERVICES */}
                                <a href="/services" className="text-white hover:text-gray-300">Services</a>
                                <a href="/company" className="text-white hover:text-gray-300">Company</a>
                                <a href="/sample" className="text-white hover:text-gray-300">Sample</a>
                                <a href="/blog" className="text-white hover:text-gray-300">Blog</a>
                                <a href="/pricing" className="text-white hover:text-gray-300">Pricing</a>
                            </div>
                        </div>
                    )}

                    <div className="absolute inset-0 bg-black opacity-50"></div>
                    <div className="relative z-10 flex flex-col items-center justify-center h-full text-white text-center px-4">
                        <h1 className="text-2xl sm:text-2xl md:text-4xl font-bold mb-4">Expert Outsourcing Solutions for Seamless Business Growth</h1>

                        <p className="text-md mb-6 text-sm">Unlock Efficiency with Our Tailored Outsourcing Services. From Content Creation to Administrative Support, We have Got You Covered.</p>
                        <div className="space-x-2 sm:space-x-4 flex flex-wrap justify-center">
                            {/* <!-- Button 1 --> */}
                            <a href="/services" className="relative inline-flex items-center justify-start px-4 py-2 overflow-hidden font-medium transition-all bg-white rounded hover:bg-white group">
                                <span className="w-40 h-40 rounded rotate-[-40deg] bg-indigo-600 absolute bottom-0 left-0 -translate-x-full ease-out duration-500 transition-all translate-y-full mb-7 ml-7 group-hover:ml-0 group-hover:mb-24 group-hover:translate-x-0"></span>
                                <span className="relative w-full text-left text-black transition-colors duration-300 ease-in-out group-hover:text-white">Explore Services</span>
                            </a>
                            {/* <!-- Button 2 --> */}
                            <a href="/contact" className="relative inline-flex items-center justify-start px-4 py-2 overflow-hidden font-medium transition-all bg-white rounded hover:bg-white group">
                                <span className="w-40 h-40 rounded rotate-[-40deg] bg-indigo-600 absolute bottom-0 left-0 -translate-x-full ease-out duration-500 transition-all translate-y-full mb-7 ml-7 group-hover:ml-0 group-hover:mb-24 group-hover:translate-x-0"></span>
                                <span className="relative w-full text-left text-black transition-colors duration-300 ease-in-out group-hover:text-white">Contact</span>
                            </a>


                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
}

export default Hero;