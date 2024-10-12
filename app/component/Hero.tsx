"use client";

import { useState, useRef, useEffect } from 'react';
import Head from 'next/head';

const Hero = () => {
    return (
        <div className='h-full pl-6 pr-6 pt-4'>
            <Head>
                <title>Expert Outsourcing Solutions | Reliable & Cost-Effective Services</title>
                <meta name="description" content="Discover top-notch outsourcing services designed to streamline your business operations. Our expert team offers reliable and cost-effective solutions to meet your needs. Explore our range of services and boost your business efficiency today!" />
                <link rel="icon" href="/favicon.ico" />
            </Head>
            <div className="border-blue-500 rounded-xl h-[680px] relative">
                <main className="relative h-full rounded-xl overflow-hidden">
                    <video
                        autoPlay
                        loop
                        muted
                        className="absolute inset-0 w-full h-full object-cover"
                        style={{ zIndex: -1 }}
                    >
                        <source src="https://cdn.pixabay.com/video/2016/05/12/3132-166335897_large.mp4" type="video/mp4" />
                        Your browser does not support the video tag.
                    </video>

                    <div className="absolute inset-0 bg-black opacity-50"></div>
                    <div className="relative z-10 flex flex-col items-center justify-center h-full text-white text-center px-4">
                        <h1 className="text-2xl sm:text-2xl md:text-4xl font-bold mb-4">Expert Outsourcing Solutions for Seamless Business Growth</h1>
                        <p className="text-md mb-6 text-sm">Unlock Efficiency with Our Tailored Outsourcing Services. From Content Creation to Administrative Support, We have Got You Covered.</p>
                        <div className="space-x-2 sm:space-x-4 flex flex-wrap justify-center">
                            <a href="/services" className="relative inline-flex items-center justify-start px-4 py-2 overflow-hidden font-medium transition-all bg-white rounded hover:bg-white group">
                                <span className="w-40 h-40 rounded rotate-[-40deg] bg-indigo-600 absolute bottom-0 left-0 -translate-x-full ease-out duration-500 transition-all translate-y-full mb-7 ml-7 group-hover:ml-0 group-hover:mb-24 group-hover:translate-x-0"></span>
                                <span className="relative w-full text-left text-black transition-colors duration-300 ease-in-out group-hover:text-white">Explore Services</span>
                            </a>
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