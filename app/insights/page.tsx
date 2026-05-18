'use client'
import React from 'react';
import { motion } from 'framer-motion';
import { 
  BookOpen, 
  TrendingUp, 
  Map, 
  Award, 
  FileCheck, 
  MessageCircle,
  ChevronRight,
  Globe,
  GraduationCap,
  Users,
  Compass
} from 'lucide-react';

const Insights = () => {
  const insightCards = [
    {
      title: "Choosing the Right Study Destination",
      summary: "A comparative guide to help students evaluate academic destinations based on career goals, budget, and lifestyle preferences.",
      category: "Guidance",
      icon: Map
    },
    {
      title: "UK vs Canada for International Students",
      summary: "Detailed analysis of post-study work opportunities, tuition structures, and quality of life for global learners.",
      category: "Comparison",
      icon: TrendingUp
    },
    {
      title: "Scholarship Opportunities Explained",
      summary: "Understanding merit-based, need-based, and destination-specific funding options for international education.",
      category: "Funding",
      icon: Award
    },
    {
      title: "Student Visa Preparation Guide",
      summary: "Essential documentation, timelines, and requirements for successful student visa applications worldwide.",
      category: "Process",
      icon: FileCheck
    },
    {
      title: "Future Global Career Trends",
      summary: "Emerging industries, in-demand skills, and long-term career pathways for internationally educated graduates.",
      category: "Career",
      icon: Globe
    },
    {
      title: "Personal Statements That Stand Out",
      summary: "Structured approach to crafting compelling applications that reflect your authentic academic journey.",
      category: "Application",
      icon: BookOpen
    }
  ];

  const stats = [
    { value: "15+", label: "Countries Supported" },
    { value: "2,000+", label: "Student Consultations" },
    { value: "4", label: "Service Tiers" },
    { value: "100+", label: "University Pathways" }
  ];

  return (
    <section className="bg-gradient-to-b from-gray-50 to-white py-20 md:py-28 px-4 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-6"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 rounded-full text-blue-600 text-xs font-medium uppercase tracking-wider mb-6">
            <BookOpen className="w-3 h-3" />
            Knowledge Hub
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-light text-gray-900 mb-4">
            <span className="font-medium text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-blue-500">
              Insights
            </span>
          </h2>
          <p className="text-gray-500 text-base md:text-lg max-w-2xl mx-auto">
            Perspectives, guidance, and updates for globally ambitious students
          </p>
        </motion.div>

        {/* Intro Subtext */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="max-w-3xl mx-auto text-center mb-16"
        >
          <p className="text-gray-600 leading-relaxed">
            Educational insights designed to help students make informed decisions 
            about their academic future from destination selection to career planning.
          </p>
        </motion.div>

        {/* Featured Insight Cards - Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20"
        >
          {insightCards.map((card, index) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.05 * index }}
                className="group bg-white border border-gray-200 rounded-2xl p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 hover:border-blue-300"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="p-3 bg-blue-50 rounded-xl group-hover:bg-blue-100 transition-colors">
                    <Icon className="w-5 h-5 text-blue-600" />
                  </div>
                  <span className="text-xs text-blue-600 uppercase tracking-wider bg-blue-50 px-2 py-1 rounded-full">
                    {card.category}
                  </span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                  {card.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-4">
                  {card.summary}
                </p>
                <div className="flex items-center gap-1 text-blue-600 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                  <span>Read more</span>
                  <ChevronRight className="w-4 h-4" />
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Educational Statistics Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mb-20"
        >
          <div className="bg-gray-50 border border-gray-200 rounded-2xl p-8 md:p-10">
            <div className="text-center mb-8">
              <h3 className="text-xl font-medium text-gray-800 mb-2">Our Global Reach</h3>
              <p className="text-gray-500 text-sm">Supporting students across continents</p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {stats.map((stat, idx) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.05 * idx }}
                  className="text-center"
                >
                  <p className="text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-blue-500 mb-2">
                    {stat.value}
                  </p>
                  <p className="text-gray-500 text-sm">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Quote / Thought Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="max-w-4xl mx-auto mb-20"
        >
          <div className="relative">
            <div className="absolute -top-4 -left-4 text-6xl text-blue-100 font-serif">“</div>
            <div className="absolute -bottom-4 -right-4 text-6xl text-blue-100 font-serif flex justify-end">”</div>
            <div className="bg-gradient-to-r from-blue-50 to-transparent rounded-2xl p-8 md:p-10 text-center">
              <p className="text-gray-700 text-lg md:text-xl leading-relaxed italic">
                Global education is not only about studying abroad — it is about 
                expanding perspective, opportunity, and future potential.
              </p>
              <div className="mt-6 flex justify-center gap-1">
                <div className="w-8 h-0.5 bg-blue-200 rounded-full"></div>
                <div className="w-3 h-0.5 bg-blue-400 rounded-full"></div>
                <div className="w-8 h-0.5 bg-blue-200 rounded-full"></div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Newsletter / Consultation CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="max-w-3xl mx-auto"
        >
          <div className="bg-gradient-to-r from-blue-50 to-blue-50/30 border border-blue-200 rounded-2xl p-8 md:p-10 text-center">
            <MessageCircle className="w-10 h-10 text-blue-600 mx-auto mb-4" />
            <h3 className="text-xl md:text-2xl font-semibold text-gray-800 mb-2">
              Stay informed with global academic insights
            </h3>
            <p className="text-gray-600 mb-6 max-w-md mx-auto">
              Connect with MORYN ANETWORK for personalised academic guidance and the latest updates.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a 
                href="/contact"
                className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition-all duration-300 shadow-md hover:shadow-lg"
              >
                Book Consultation
              </a>
              <a 
                href="/services"
                className="px-6 py-3 bg-white hover:bg-gray-50 text-gray-700 font-semibold rounded-xl transition-all duration-300 border border-gray-300 shadow-sm"
              >
                Explore Services
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Insights;