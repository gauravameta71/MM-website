'use client';
import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, BookOpen, Users, CheckCircle, Target, Clock, Calendar, GraduationCap, Brain, BookCheck, FileCheck, Layers } from 'lucide-react';

const MorynHomepagePart2 = () => {
  const subjectCategories = [
    { 
      title: "Management", 
      desc: "Business Administration, Marketing, Finance, HR, Operations",
      icon: Brain 
    },
    { 
      title: "Computer Science", 
      desc: "Programming, Algorithms, Databases, Software Engineering, AI/ML",
      icon: Layers 
    },
    { 
      title: "Accounting & Finance", 
      desc: "Financial Accounting, Taxation, Auditing, Corporate Finance",
      icon: BookCheck 
    },
  ];

  const semesterPackages = [
    { 
      level: "Single Subject", 
      price: "From £150", 
      desc: "Focused guidance for one challenging subject",
      features: [
        "Weekly 1:1 video sessions",
        "Assignment review and feedback",
        "Exam preparation strategy",
        "Topic clarification support",
        "Email support (24-hour response)",
        "Study schedule planning"
      ],
      icon: BookOpen,
      bgColor: "#4f46e5", // indigo-600
      bgColorLight: "#4338ca" // indigo-700
    },
    { 
      level: "Three Subjects", 
      price: "From £400", 
      desc: "Comprehensive support for multiple core subjects",
      features: [
        "Personalized study plan",
        "All assignment reviews",
        "Priority email support",
        "Mid-term exam strategy",
        "Progress tracking",
        "Time management guidance",
        "Cross-subject integration"
      ],
      icon: Users,
      bgColor: "#2563eb", // blue-600
      bgColorLight: "#1d4ed8" // blue-700
    },
    { 
      level: "Full Semester", 
      price: "From £800", 
      desc: "Complete guidance for your entire semester",
      features: [
        "Dedicated consultant",
        "24/7 doubt clearance",
        "All assignment & essay help",
        "Final exam masterplan",
        "Presentation coaching",
        "Career guidance",
        "Parent updates",
        "Completion certificate"
      ],
      icon: GraduationCap,
      bgColor: "#7c3aed", // purple-600
      bgColorLight: "#6d28d9" // purple-700
    },
  ];

  const serviceHighlights = [
    {
      icon: Clock,
      title: "Flexible Scheduling",
      desc: "Book sessions according to your timetable"
    },
    {
      icon: Target,
      title: "Customized Approach",
      desc: "Personalized strategies for your learning style"
    },
    {
      icon: FileCheck,
      title: "Assignment Excellence",
      desc: "Guidance for top grades in coursework"
    },
    {
      icon: CheckCircle,
      title: "Exam Mastery",
      desc: "Comprehensive exam preparation"
    },
  ];

  // Helper function to generate the path for each package
  const generatePackagePath = (level: string) => {
    return `/services/semester-pack/${level.toLowerCase().replace(' ', '-')}`;
  };

  return (
    <div className="font-sans text-slate-900 bg-white">

      {/* 3. SEMESTER SUPPORT SECTION */}
      <section className="py-20 px-4 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center px-4 py-2 rounded-full bg-indigo-100 text-indigo-700 font-semibold text-sm mb-4"
            >
              <Calendar className="w-4 h-4 mr-2" />
              Semester-Based Tutoring
            </motion.div>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              Expert Guidance for Your Entire Semester
            </h2>
            <p className="text-lg text-slate-600 max-w-3xl mx-auto">
              From single subjects to full semester packages, get personalized 1:1 support 
              for assignments, projects, and exam preparation.
            </p>
          </div>

          {/* Subject Categories */}
          <div className="mb-16">
            <h3 className="text-2xl font-bold text-center mb-10 text-slate-800">
              We Cover All Major Degree Subjects
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {subjectCategories.map((subject, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white p-6 rounded-xl border border-gray-200 hover:border-indigo-300 hover:shadow-lg transition-all duration-300"
                >
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mr-4">
                      <subject.icon className="w-6 h-6 text-indigo-600" />
                    </div>
                    <h4 className="text-xl font-bold text-slate-900">{subject.title}</h4>
                  </div>
                  <p className="text-slate-600">{subject.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Semester Packages */}
          <div className="mb-16">
            <h3 className="text-2xl font-bold text-center mb-10 text-slate-800">
              Choose Your Support Package
            </h3>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {semesterPackages.map((pkg, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-shadow duration-300 border border-gray-200"
                >
                  <div 
                    className="p-8 h-full text-white"
                    style={{
                      background: `linear-gradient(to right, ${pkg.bgColor}, ${pkg.bgColorLight})`
                    }}
                  >
                    <div className="flex items-center justify-between mb-4">
                      <pkg.icon className="w-8 h-8" />
                      <span className="text-2xl font-bold">{pkg.price}</span>
                    </div>
                    <h3 className="text-2xl font-bold mb-2">{pkg.level}</h3>
                    <p className="opacity-90 mb-6">{pkg.desc}</p>
                    
                    <div className="mb-8">
                      <h4 className="font-bold text-lg mb-4 flex items-center">
                        <CheckCircle className="w-5 h-5 mr-2 text-green-300" />
                        Package Includes:
                      </h4>
                      <ul className="space-y-3">
                        {pkg.features.map((feature, idx) => (
                          <li key={idx} className="flex items-start">
                            <div className="w-1.5 h-1.5 bg-green-300 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                            <span className="font-medium">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    {/* The primary button links to the detail page. */}
                    <Link
                      href={generatePackagePath(pkg.level)} // Use the helper function here
                    
                      style={{ color: pkg.bgColor }}
                    >
                      View Details
                    </Link>

                    {/* Secondary WhatsApp CTA: Integrated for direct communication */}
                    <Link
                        href={`https://wa.me/443308285951?text=I%27m%20interested%20in%20the%20${pkg.level.replace(' ', '%20')}%20Package.%20Can%20you%20share%20more%20details%3F`}
                        target="_blank"
                        rel="noopener noreferrer"
                         className="block w-full text-indigo-600 text-center py-3 bg-white hover:bg-indigo-500 font-bold rounded-lg  hover:text-indigo-400 transition-colors shadow-lg"
                    >
                        Get Started
                    </Link>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Custom Package CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-8 text-center text-white"
          >
            <h3 className="text-2xl font-bold mb-4">Need a Custom Package?</h3>
            <p className="text-lg mb-6 opacity-90 max-w-2xl mx-auto">
              We understand every student's needs are different. Get a personalized quote 
              based on your specific subjects, university requirements, and support needs.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-8 py-3 bg-white text-indigo-600 font-bold rounded-lg hover:bg-gray-100 transition-colors"
            >
              Request Custom Quote
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* 4. HOW IT WORKS SECTION */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              Personalized Learning Experience
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Our expert consultants provide physical guidance throughout your semester journey.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {serviceHighlights.map((highlight, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-lg mx-auto mb-6">
                  <highlight.icon className="w-8 h-8 text-indigo-600" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{highlight.title}</h3>
                <p className="text-slate-600">{highlight.desc}</p>
              </motion.div>
            ))}
          </div>

          {/* Pricing Note */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="mt-16 bg-white rounded-xl p-8 border border-gray-200 shadow-sm max-w-3xl mx-auto text-center"
          >
            <div className="inline-flex items-center px-4 py-2 bg-green-100 text-green-700 rounded-full font-semibold mb-4">
              Transparent Pricing
            </div>
            <h3 className="text-2xl font-bold text-slate-900 mb-3">
              Flexible Pricing from £150 to £800
            </h3>
            <p className="text-slate-600 mb-4">
              Prices vary based on the number of subjects, university level, and intensity of support required. 
              Every package is customized to ensure you get exactly what you need.
            </p>
          </motion.div>
        </div>
      </section>

      {/* 5. BENEFITS SECTION */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              Why Choose Our Semester Guidance?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="p-8 bg-gradient-to-br from-indigo-50 to-white rounded-2xl border border-indigo-100"
            >
              <h3 className="text-xl font-bold text-indigo-700 mb-4">Expert Consultants</h3>
              <p className="text-slate-700 mb-4">
                Work with subject-matter experts who have advanced degrees and teaching experience in your field.
              </p>
              <ul className="space-y-2">
                <li className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-2" />
                  <span>PhD/Masters qualified</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-2" />
                  <span>Industry experience</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-2" />
                  <span>University teaching background</span>
                </li>
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="p-8 bg-gradient-to-br from-blue-50 to-white rounded-2xl border border-blue-100"
            >
              <h3 className="text-xl font-bold text-blue-700 mb-4">Comprehensive Support</h3>
              <p className="text-slate-700 mb-4">
                Get help with every aspect of your semester - from weekly lectures to final exams.
              </p>
              <ul className="space-y-2">
                <li className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-2" />
                  <span>Weekly topic clarification</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-2" />
                  <span>Assignment/project guidance</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-2" />
                  <span>Exam strategy & preparation</span>
                </li>
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="p-8 bg-gradient-to-br from-purple-50 to-white rounded-2xl border border-purple-100"
            >
              <h3 className="text-xl font-bold text-purple-700 mb-4">Flexible & Adaptive</h3>
              <p className="text-slate-700 mb-4">
                Learning plans adapt to your progress, schedule, and specific challenges.
              </p>
              <ul className="space-y-2">
                <li className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-2" />
                  <span>24/7 doubt clearance</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-2" />
                  <span>Adjustable session frequency</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-2" />
                  <span>Progress tracking & feedback</span>
                </li>
              </ul>
            </motion.div>
          </div>

          <div className="text-center mt-12">
            <Link
              href="https://cal.com/moryn-network"
              className="inline-flex items-center justify-center px-8 py-4 bg-indigo-600 text-white font-bold text-lg rounded-xl hover:bg-indigo-700 transition-colors shadow-lg"
            >
              Book Free Consultation
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
};

export default MorynHomepagePart2;