'use client';
import React from 'react';
import { motion } from 'framer-motion';
import { 
  FileCheck, 
  DollarSign, 
  Clock, 
  Users, 
  Shield, 
  Zap 
} from 'lucide-react';

const WhyChooseMoryn = () => {
  const features = [
    {
      title: "Structured Academic Guidance Framework",
      icon: FileCheck,
      description: "Clear, step-by-step support across assignment structuring, referencing, formatting, and submission readiness. No confusion, no unnecessary complexity.",
      highlighted: true
    },
    {
      title: "Cost-Effective Tiered Support",
      icon: DollarSign,
      description: "Four specialized service tiers from foundational guidance to advanced research consultancy. Transparent structure with no hidden fees or unexpected charges."
    },
    {
      title: "Global Student Support Network",
      icon: Clock,
      description: "Guidance available across time zones for international students. Seamless support whether you're in London, Manchester, Birmingham, or studying remotely."
    },
    {
      title: "Qualified Academic Mentors",
      icon: Users,
      description: "Access to experienced mentors with proven academic backgrounds. Rigorous selection ensures professional, trustworthy guidance for every student."
    },
    {
      title: "Academic Integrity Focus",
      icon: Shield,
      description: "Professional guidance that prioritises original work and proper citation. Your academic journey is supported ethically and transparently."
    },
    {
      title: "Flexible Engagement Options",
      icon: Zap,
      description: "Adaptable support from single assignment assistance to full dissertation mentorship. Services structured around your specific academic needs."
    }
  ];

  return (
    <section className="w-full bg-gray-50 py-16">
      {/* Hero Section */}
      <div className="relative mb-12">
        <div className="text-center px-4 max-w-4xl mx-auto">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-xs uppercase tracking-wider font-medium text-blue-600 bg-gray-100 px-4 py-2 rounded-full inline-block mb-6"
          >
            Why Choose Us
          </motion.span>
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl font-light text-gray-900 mb-4"
          >
            Why Students Choose{' '}
            <span className="font-medium text-blue-600">MORYN ANETWORK</span>
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-sm text-gray-600 leading-relaxed max-w-2xl mx-auto"
          >
            We provide structured academic consultancy for students pursuing international education. 
            Clear guidance, professional mentorship, and transparent support across every stage of your academic journey.
          </motion.p>
        </div>
      </div>

      {/* Features Grid */}
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`group p-6 rounded-lg transition-all duration-300 hover:shadow-lg relative overflow-hidden ${
                  feature.highlighted 
                    ? 'bg-gradient-to-br from-blue-50 to-blue-50 border border-blue-100 hover:border-blue-200' 
                    : 'bg-white hover:shadow-lg'
                }`}
              >
                {/* Highlight indicator for featured card */}
                {feature.highlighted && (
                  <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-blue-500 to-transparent opacity-10 rounded-bl-3xl" />
                )}
                
                {/* Icon */}
                <div className={`inline-flex items-center justify-center w-12 h-12 rounded-lg mb-4 transition-all duration-300 group-hover:scale-110 ${
                  feature.highlighted 
                    ? 'bg-blue-100 text-blue-600 group-hover:bg-blue-200' 
                    : 'bg-gray-100 text-gray-600 group-hover:bg-blue-100 group-hover:text-blue-600'
                }`}>
                  <IconComponent size={24} />
                </div>
                
                {/* Content */}
                <h3 className={`text-lg font-medium mb-3 transition-colors duration-300 ${
                  feature.highlighted 
                    ? 'text-gray-900' 
                    : 'text-gray-900 group-hover:text-blue-600'
                }`}>
                  {feature.title}
                </h3>
                
                <p className="text-sm text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
                
                {/* Hover accent line */}
                <div className={`mt-4 h-0.5 w-0 transition-all duration-300 group-hover:w-full ${
                  feature.highlighted 
                    ? 'bg-gradient-to-r from-blue-500 to-blue-500' 
                    : 'bg-gradient-to-r from-blue-500 to-blue-500'
                }`} />
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Call-to-Action */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.8 }}
        className="text-center mt-12 px-4"
      >
        <div className="max-w-2xl mx-auto bg-white p-8 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-xl font-medium text-gray-900 mb-3">
            Ready to Begin Your Academic Journey?
          </h3>
          <p className="text-sm text-gray-600 mb-6">
            Let our structured guidance support your path to academic success. 
            Book a consultation to discuss your specific needs and goals.
          </p>
          <a href="/contact">
          
          <button className="inline-flex items-center px-6 py-3 text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-blue-600 rounded-lg hover:from-blue-700 hover:to-blue-700 transition-all duration-300 shadow-md hover:shadow-lg">
            Book Consultation
            <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </button></a>
        </div>
      </motion.div>
    </section>
  );
};

export default WhyChooseMoryn;