'use client'
import React from 'react';
import { GraduationCap, Briefcase, ArrowRight, Users, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';

// Reusable Minimalist Card
const SelectionCard = ({
  title,
  subtitle,
  description,
  icon: Icon,
  href,
  theme
}: {
  title: string;
  subtitle: string;
  description: string;
  icon: any;
  href: string;
  theme: 'blue' | 'indigo';
}) => {
  
  // Theme configuration
  const styles = {
    blue: {
      iconBg: 'bg-blue-50',
      iconColor: 'text-blue-600',
      hoverBorder: 'group-hover:border-blue-200',
      hoverShadow: 'group-hover:shadow-blue-200/50'
    },
    indigo: {
      iconBg: 'bg-indigo-50',
      iconColor: 'text-indigo-600',
      hoverBorder: 'group-hover:border-indigo-200',
      hoverShadow: 'group-hover:shadow-indigo-200/50'
    }
  };

  const currentStyle = styles[theme];

  return (
    <motion.a
      href={href}
      className={`group relative flex flex-col h-full p-8 md:p-10 bg-white rounded-2xl border border-gray-100 transition-all duration-300 hover:shadow-xl ${currentStyle.hoverBorder} ${currentStyle.hoverShadow}`}
      whileHover={{ y: -4 }}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
    >
      <div className="flex items-start justify-between mb-6">
        <div className={`p-4 rounded-xl transition-colors duration-300 ${currentStyle.iconBg}`}>
          <Icon className={`w-8 h-8 ${currentStyle.iconColor} stroke-[1.5]`} />
        </div>
        <div className="p-2 rounded-full bg-gray-50 group-hover:bg-blue-50 transition-colors duration-300">
          <ArrowRight className={`w-5 h-5 text-gray-400 ${currentStyle.iconColor} transition-colors`} />
        </div>
      </div>

      <div className="flex-grow">
        <span className="block text-xs font-bold tracking-wider text-gray-400 uppercase mb-2">
          {subtitle}
        </span>
        <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4 group-hover:text-blue-900 transition-colors">
          {title}
        </h3>
        <p className="text-gray-500 leading-relaxed text-base md:text-lg">
          {description}
        </p>
      </div>
      
      <div className="mt-8 pt-6 border-t border-gray-50 flex items-center justify-between">
        <span className="text-sm font-bold text-blue-600 group-hover:text-blue-700 transition-colors">
          Visit Division
        </span>
        <ArrowRight className="w-4 h-4 text-blue-600 transform group-hover:translate-x-1 transition-transform duration-300" />
      </div>
    </motion.a>
  );
};

const ServiceGateway = () => {
  return (
    <div className="min-h-screen mt-20 bg-gradient-to-b from-blue-50/50 via-white to-white flex flex-col justify-center py-16 px-4 sm:px-6 lg:px-8">
      
      <div className="max-w-6xl mx-auto w-full">
        {/* Minimal Header */}
        <div className="mb-8 md:mb-12 text-center max-w-2xl mx-auto">
          <motion.h1 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight mb-6"
          >
            How can we help you?
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-gray-500"
          >
            Please select the division that matches your needs.
          </motion.p>
        </div>

        {/* REDESIGNED: Virtual Team Outsourcing Announcement */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto mb-16"
        >
          <div className="relative bg-gradient-to-br from-indigo-600 to-indigo-700 rounded-2xl p-8 md:p-10 shadow-xl overflow-hidden">
            {/* Decorative elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500 rounded-full opacity-20 blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-blue-500 rounded-full opacity-20 blur-3xl"></div>
            
            <div className="relative z-10">
              {/* Header with Icon */}
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-white/10 backdrop-blur-sm rounded-xl">
                  <Users className="w-7 h-7 text-white" />
                </div>
                <h2 className="text-2xl md:text-3xl font-bold text-white">
                  Virtual Teams & Outsourcing
                </h2>
              </div>

              {/* Main Description */}
              <p className="text-indigo-50 text-base md:text-lg leading-relaxed mb-6">
                We provide specialized virtual teams on request for various domains through our outsourcing model.
              </p>

              {/* Key Points */}
              <div className="space-y-3 mb-6">
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-indigo-200 flex-shrink-0 mt-0.5" />
                  <p className="text-indigo-100 text-sm md:text-base">
                    Services delivered through <span className="font-semibold text-white">Moryn Education Consultancy</span> and <span className="font-semibold text-white">Moryn Career Guidance</span>
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-indigo-200 flex-shrink-0 mt-0.5" />
                  <p className="text-indigo-100 text-sm md:text-base">
                    Clear verification and professional standards for all packages
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-indigo-200 flex-shrink-0 mt-0.5" />
                  <p className="text-indigo-100 text-sm md:text-base">
                    General domain team outsourcing available upon request
                  </p>
                </div>
              </div>

              {/* CTA Button */}
              <div className="mt-6 flex justify-center">
        <a 
          href="/contact" 
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 
                     px-4 py-2 sm:px-6 sm:py-3  /* Adjusted Padding */
                     bg-white text-indigo-700 rounded-lg font-semibold 
                     hover:bg-indigo-50 transition-colors shadow-lg text-lg" 
        >
          Contact Us for Custom Teams
          <ArrowRight className="w-4 h-4" />
        </a>
      </div>
            </div>
          </div>
        </motion.div>

        {/* The Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10">
          
          {/* Card 1: UK Education */}
          <SelectionCard
            theme="blue"
            subtitle="Study Abroad"
            title="Moryn Education Consultancy"
            description="Expert guidance for students seeking admission to top United Kingdom universities. Visa support, applications, and university selection."
            icon={GraduationCap}
            href="/mec"
          />

          {/* Card 2: Career Guidance */}
          <SelectionCard
            theme="indigo"
            subtitle="Professional Growth"
            title="Moryn Career Guidance (PSW)"
            description="Strategic career planning, personalized coaching, and skill development to help you navigate your professional journey with confidence."
            icon={Briefcase}
            href="/mcg"
          />

        </div>

        {/* Subtle Footer */}
      
      </div>
    </div>
  );
};

export default ServiceGateway;