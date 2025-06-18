"use client"

import React from 'react';
import Link from "next/link";
import Image from "next/image";
import dynamic from 'next/dynamic';

const MotionDiv = dynamic(() => import('framer-motion').then((mod) => mod.motion.div), { ssr: false });
const MotionHr = dynamic(() => import('framer-motion').then((mod) => mod.motion.hr), { ssr: false });

const Footer: React.FC = () => {
  const footerSections = [
    {
      title: "Contact Us",
      items: [
        { icon: "/assets/location.png", text: "Bruche, Warrington, England, UK" },
        { icon: "/assets/mail.png", text: "contact@morynnetwork.com", href: "mailto:contact@morynnetwork.com" },
        { icon: "/assets/whatsapp.png", text: "+44 330-828-5961", href: "https://wa.me/443308225961" },
      ],
    },
    {
      title: "Policies",
      items: [
        { text: "Privacy Policy", href: "/privacy_and_policy" },
        { text: "Refund Policy", href: "/refund_policy" },
        { text: "Cancellation Policy", href: "/cancellation_policy" },
        { text: "Terms and Conditions", href: "/tc" },
      ],
    },
    {
      title: "Quick Links",
      items: [
        { text: "Blog", href: "/blog" },
        { text: "Contact", href: "/contact" },
        { text: "Internship", href: "/internship" },
      ],
    },
  ];

  return (
    <footer className="bg-white text-gray-900 border-t border-gray-200">
      <div className="mx-auto max-w-[980px] px-4 py-12">
        <MotionDiv
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <Link href="/" className="flex items-center">
            <Image src="/Moryn.png" alt="Moryn Network Logo" width={40} height={40} className="mr-2" />
            <span className="text-2xl font-semibold text-gray-900">Moryn Network</span>
          </Link>
          <p className="mt-4 text-sm text-gray-600 max-w-md">
            Empowering businesses through innovative outsourcing solutions.
          </p>
        </MotionDiv>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {footerSections.map((section, index) => (
            <MotionDiv
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <h2 className="text-sm font-semibold mb-4 text-blue-600">{section.title}</h2>
              <ul className="space-y-3">
                {section.items.map((item, itemIndex) => (
                  <li key={itemIndex}>
                    {('icon' in item) ? (
                      <Link 
                        href={item.href || '#'} 
                        className="flex items-center text-sm text-gray-600 hover:text-blue-600 transition-colors"
                      >
                        <Image 
                          src={item.icon} 
                          alt="" 
                          width={16} 
                          height={16} 
                          className="mr-2" 
                        />
                        <span>{item.text}</span>
                      </Link>
                    ) : (
                      <Link 
                        href={item.href} 
                        className="text-sm text-gray-600 hover:text-blue-600 transition-colors"
                      >
                        {item.text}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </MotionDiv>
          ))}
        </div>

        <MotionHr
          className="my-8 border-gray-200"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        />

        <div className="flex flex-col items-start justify-between space-y-4 text-sm text-gray-500 sm:flex-row sm:items-center sm:space-y-0">
          <MotionDiv
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.8 }}
          >
            © 2024 <Link href="/" className="hover:text-blue-600 transition-colors">Moryn Network™</Link>. All Rights Reserved.
          </MotionDiv>
          
          <MotionDiv
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 1 }}
            className="flex space-x-4"
          >
            <Link 
              href="https://wa.me/443308225961" 
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center hover:text-blue-600 transition-colors"
            >
              <Image 
                src="whatsapp.svg" 
                alt="WhatsApp" 
                width={72} 
                height={40} 
                className="mr-1" 
              />
              {/* Chat with us */}
            </Link>
            <Link 
              href="https://www.linkedin.com/company/moryn-network" 
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center hover:text-blue-600 transition-colors"
            >
              <Image 
                src="/linkedin.svg" 
                alt="LinkedIn" 
                width={54} 
                height={40} 
                className="mr-1" 
              />
              {/* LinkedIn */}
            </Link>
          </MotionDiv>
        </div>
      </div>
    </footer>
  );
};

export default Footer;