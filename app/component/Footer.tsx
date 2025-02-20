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
        { icon: "/assets/mail.png", text: "nick@themindmosaic.com", href: "mailto:nick@themindmosaic.com" },
        { icon: "/assets/whatsapp.png", text: "+44 330-828-5951", href: "https://wa.me/message/LBGOR7HIIXZPO1" },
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
    <footer className="bg-[#f5f5f7] text-[#1d1d1f]">
      <div className="mx-auto max-w-[980px] px-4 py-12">
        <MotionDiv
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <Link href="/" className="flex items-center">
            <Image src="/Moryn.png" alt="MindMosaic Logo" width={40} height={40} className="mr-2" />
            <span className="text-2xl font-semibold text-[#1d1d1f]">Moryn Network</span>
          </Link>
          <p className="mt-4 text-sm text-[#424245] max-w-md">
            Empowering minds through innovative mosaics of knowledge and growth. Join us on an extraordinary journey of self-discovery and personal transformation.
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
              <h2 className="text-sm font-semibold mb-4">{section.title}</h2>
              <ul className="space-y-3">
                {section.items.map((item, itemIndex) => (
                  <li key={itemIndex}>
                    {('icon' in item) ? (
                      <Link href={item.href || '#'} className="flex items-center text-[12px] text-[#424245] hover:underline">
                        <Image src={item.icon} alt="" width={14} height={14} className="mr-2" />
                        <span>{item.text}</span>
                      </Link>
                    ) : (
                      <Link href={item.href} className="text-[12px] text-[#424245] hover:underline">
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
          className="my-8 border-[#d2d2d7]"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        />

        <div className="flex flex-col items-start justify-between space-y-4 text-[12px] text-[#86868b] sm:flex-row sm:space-y-0">
          <MotionDiv
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.8 }}
          >
            © 2025 <Link href="/" className="hover:underline">Moryn Network™</Link>. All Rights Reserved.
          </MotionDiv>
          <MotionDiv
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 1 }}
          >
            {/* <Link href="http://wa.me/443308225961" className="text-[#424245] hover:underline">
              <Image src="/assets/whatsapp.png" alt="WhatsApp" width={16} height={16} className="inline mr-1" />
              WhatsApp
            </Link> */}
          </MotionDiv>
        </div>
      </div>
    </footer>
  );
};

export default Footer;