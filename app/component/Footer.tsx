"use client"

import React from 'react';
import Link from "next/link";
import Image from "next/image";
import dynamic from 'next/dynamic';

const MotionDiv = dynamic(() => import('framer-motion').then((mod) => mod.motion.div), { ssr: false });
const MotionHr = dynamic(() => import('framer-motion').then((mod) => mod.motion.hr), { ssr: false });

type FooterItem = {
  text: string;
  icon?: string;
  href?: string;
  className?: string;
};

type FooterSection = {
  title: string;
  items: FooterItem[];
};

const Footer: React.FC = () => {
  const footerSections: FooterSection[] = [
    {
      title: "About MORYN ANETWORK",
      items: [
        { icon: "", text: "International Student Consultancy Network" },        { icon: "/assets/mail.png", text: "contact@moryn.network", href: "mailto:contact@morynnetwork" },
        { text: "Premium Academic Consultancy", className: "font-semibold text-gray-700 text-xs mt-2" },
      ],
    },
    {
      title: "Contact & Support",
      items: [
        { icon: "/assets/whatsapp.png", text: "UK: +44 330-828-5951", href: "https://wa.me/443308285951" },
        // { icon: "/assets/whatsapp.png", text: "India: +91 8290183083", href: "tel:+918290183083" },
        { text: "Primary Service Region: United Kingdom", className: "text-xs text-gray-600 mt-2 italic" },
        { text: "Supporting Students Globally", className: "text-xs text-gray-600 italic" },
      ],
    },
    {
      title: "Legal & Policies",
      items: [
        { text: "Privacy Policy", href: "/privacy_and_policy" },
        { text: "Cancellation Policy", href: "/cancellation_policy" },
        { text: "Terms and Conditions", href: "/tc" },
      ],
    },
    {
      title: "Quick Links",
      items: [
        { text: "Academic Services", href: "/services" },
        { text: "Success Stories", href: "/testimonials" },
        { text: "Book Consultation", href: "/contact" },
      ],
    },
  ];

  return (
    <footer className="bg-white text-gray-900 border-t border-gray-200">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12 py-12 md:py-16">
        
        {/* Company Header - Changed from text-center to left-aligned on mobile */}
        <MotionDiv
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-12 md:mb-16"
        >
          <Link href="/" className="inline-flex items-center mb-4">
            <Image src="/Moryn.png" alt="MORYN ANETWORK Logo" width={45} height={45} className="mr-3" />
            <span className="text-2xl font-bold text-gray-900">MORYN ANETWORK</span>
          </Link>
          <p className="text-sm text-gray-600 max-w-2xl">
            A elite international academic consultancy providing structured guidance for students pursuing global education opportunities. 
            Specialising in university admissions, coursework support, dissertation mentorship, and research consultancy.
          </p>
        </MotionDiv>

        {/* Footer Grid */}
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 mb-10 md:mb-12">
          {footerSections.map((section, index) => (
            <MotionDiv
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <h2 className="text-xs md:text-sm font-bold mb-4 text-blue-600 uppercase tracking-wider">
                {section.title}
              </h2>
              <ul className="space-y-3">
                {section.items.map((item, itemIndex) => (
                  <li key={itemIndex}>
                    {item.icon ? (
                      item.href ? (
                        <Link 
                          href={item.href} 
                          className="flex items-start text-xs md:text-sm text-gray-600 hover:text-blue-600 transition-colors"
                        >
                          <Image 
                            src={item.icon} 
                            alt="" 
                            width={16} 
                            height={16} 
                            className="mr-2 mt-0.5 flex-shrink-0" 
                          />
                          <span className="break-words">{item.text}</span>
                        </Link>
                      ) : (
                        <div className="flex items-start text-xs md:text-sm text-gray-600">
                          <Image 
                            src={item.icon} 
                            alt="" 
                            width={16} 
                            height={16} 
                            className="mr-2 mt-0.5 flex-shrink-0" 
                          />
                          <span className="break-words">{item.text}</span>
                        </div>
                      )
                    ) : item.href ? (
                      <Link 
                        href={item.href} 
                        className={`text-xs md:text-sm hover:text-blue-600 transition-colors block ${item.className || 'text-gray-600'}`}
                      >
                        {item.text}
                      </Link>
                    ) : (
                      <span className={`text-xs md:text-sm block ${item.className || 'text-gray-600'}`}>
                        {item.text}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </MotionDiv>
          ))}
        </div>

        {/* Important Notice */}
        <MotionDiv
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="mb-10 md:mb-12 bg-slate-50 border border-slate-200 rounded-lg p-5 md:p-6"
        >
          <p className="text-xs md:text-sm text-gray-600 leading-relaxed">
            <span className="font-semibold text-gray-800">About MORYN ANETWORK:</span> We are a elite academic consultancy providing structured guidance to students pursuing international education. 
            Our services include Academic Assist™, Coursework Advance™, Dissertation Mentorship™, and Research Elite™ designed to support students from undergraduate through PhD levels.
          </p>
        </MotionDiv>

        <MotionHr
          className="my-8 md:my-10 border-gray-200"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.7 }}
        />

        {/* Bottom Footer */}
        <div className="flex flex-col items-center justify-between space-y-6 text-xs md:text-sm text-gray-500 sm:flex-row sm:space-y-0">
          <MotionDiv
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.9 }}
            className="text-center sm:text-left"
          >
            © 2023-2024 <Link href="/" className="hover:text-blue-600 transition-colors font-semibold">MORYN ANETWORK</Link>. 
            All Rights Reserved. | The Standard for Structured Academic Mentorship
          </MotionDiv>
          
          
        </div>
      </div>
    </footer>
  );
};

export default Footer;