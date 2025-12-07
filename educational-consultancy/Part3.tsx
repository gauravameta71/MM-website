'use client';
import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle, Phone, Zap, Layers, BookOpen } from 'lucide-react';

const MorynHomepagePart3Complete = () => {
  return (
    <div className="font-sans text-slate-900 bg-white">

      {/* DETAILED SUBJECT STRATEGY SECTION */}
      <section className="py-20 px-4 bg-gradient-to-br from-indigo-50 via-white to-purple-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">
              Detailed Subject Strategy
            </h2>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto">
              Our comprehensive approach ensures you master every topic through structured preparation, personalized mentorship, and continuous support throughout your academic journey.
            </p>
          </div>

          {/* Strategy Overview Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {/* Step 1: Initial Assessment */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="p-8 bg-white rounded-2xl shadow-xl border-2 border-indigo-100 hover:shadow-2xl transition-all duration-300"
            >
              <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mb-6 mx-auto">
                <span className="text-3xl font-extrabold text-indigo-600">1</span>
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3 text-center">Initial Assessment</h3>
              <p className="text-gray-700 mb-4 leading-relaxed">
                We begin with a thorough evaluation of your current understanding, identifying knowledge gaps and areas requiring focused attention. This includes reviewing your syllabus, past performance, and specific challenges.
              </p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-start">
                  <CheckCircle className="w-4 h-4 mr-2 mt-1 flex-shrink-0 text-indigo-600" />
                  Comprehensive topic analysis
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-4 h-4 mr-2 mt-1 flex-shrink-0 text-indigo-600" />
                  Learning style identification
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-4 h-4 mr-2 mt-1 flex-shrink-0 text-indigo-600" />
                  Goal setting & timeline creation
                </li>
              </ul>
            </motion.div>
            
            {/* Step 2: Personalized Sessions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="p-8 bg-white rounded-2xl shadow-xl border-2 border-indigo-100 hover:shadow-2xl transition-all duration-300"
            >
              <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mb-6 mx-auto">
                <span className="text-3xl font-extrabold text-indigo-600">2</span>
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3 text-center">Personalized Sessions</h3>
              <p className="text-gray-700 mb-4 leading-relaxed">
                One-on-one mentorship sessions tailored to your specific needs. We break down complex concepts into digestible segments, provide real-world applications, and ensure thorough understanding through interactive practice.
              </p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-start">
                  <CheckCircle className="w-4 h-4 mr-2 mt-1 flex-shrink-0 text-indigo-600" />
                  Interactive concept clarification
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-4 h-4 mr-2 mt-1 flex-shrink-0 text-indigo-600" />
                  Practical problem-solving drills
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-4 h-4 mr-2 mt-1 flex-shrink-0 text-indigo-600" />
                  Doubt resolution & Q&A
                </li>
              </ul>
            </motion.div>

            {/* Step 3: Continuous Support */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="p-8 bg-white rounded-2xl shadow-xl border-2 border-indigo-100 hover:shadow-2xl transition-all duration-300"
            >
              <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mb-6 mx-auto">
                <span className="text-3xl font-extrabold text-indigo-600">3</span>
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3 text-center">Continuous Support</h3>
              <p className="text-gray-700 mb-4 leading-relaxed">
                Ongoing guidance to ensure sustained progress. Regular check-ins, progress tracking, and adaptive strategies keep you on track. We provide exam preparation tips, assignment review, and confidence-building exercises.
              </p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-start">
                  <CheckCircle className="w-4 h-4 mr-2 mt-1 flex-shrink-0 text-indigo-600" />
                  Weekly progress monitoring
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-4 h-4 mr-2 mt-1 flex-shrink-0 text-indigo-600" />
                  Exam & assignment prep
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-4 h-4 mr-2 mt-1 flex-shrink-0 text-indigo-600" />
                  Adaptive learning strategies
                </li>
              </ul>
            </motion.div>
          </div>

          {/* Additional Strategy Details */}
          <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 border-2 border-indigo-100">
            <h3 className="text-2xl font-bold text-slate-900 mb-6 text-center">What Makes Our Strategy Effective</h3>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h4 className="font-bold text-lg text-indigo-700 mb-3 flex items-center">
                  <BookOpen className="w-5 h-5 mr-2" />
                  Subject-Specific Expertise
                </h4>
                <p className="text-gray-700 leading-relaxed">
                  Our mentors specialize in specific academic disciplines, bringing deep knowledge and proven teaching methodologies. Whether it's mathematics, sciences, humanities, or professional subjects, you get targeted expertise that addresses your unique challenges.
                </p>
              </div>
              <div>
                <h4 className="font-bold text-lg text-indigo-700 mb-3 flex items-center">
                  <Zap className="w-5 h-5 mr-2" />
                  Flexible & Adaptive Approach
                </h4>
                <p className="text-gray-700 leading-relaxed">
                  We understand that every student learns differently. Our strategy adapts to your pace, learning style, and schedule. Whether you need intensive exam preparation or semester-long guidance, we customize our approach to maximize your success.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PRICING PREVIEW - DETAILED PACKAGES */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">
              Pricing: Subject-Focused & Transparent
            </h2>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto mb-8">
              Choose the best package to cover your specific subject needs or semester-long academic goals. All packages include personalized support and proven teaching methodologies.
            </p>
          </div>

    

          {/* Additional Package Details */}
          <div className="bg-gradient-to-br from-gray-50 to-indigo-50 rounded-2xl p-10 max-w-5xl mx-auto border-2 border-indigo-100">
            <h3 className="text-2xl font-bold text-slate-900 mb-6 text-center">Package Comparison & Options</h3>
            
            <div className="grid md:grid-cols-2 gap-8 mb-8">
              <div className="bg-white rounded-xl p-6 shadow-md">
                <h4 className="font-bold text-lg text-indigo-700 mb-4">Per-Subject Flexibility</h4>
                <ul className="space-y-3 text-sm text-gray-700">
                  <li className="flex items-start">
                    <span className="text-indigo-600 mr-2">•</span>
                    <span>Pay-as-you-go model with no long-term commitment</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-indigo-600 mr-2">•</span>
                    <span>Book individual sessions when you need help</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-indigo-600 mr-2">•</span>
                    <span>Ideal for specific exam preparation or assignment support</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-indigo-600 mr-2">•</span>
                    <span>Scale up or down based on your requirements</span>
                  </li>
                </ul>
              </div>

              <div className="bg-white rounded-xl p-6 shadow-md">
                <h4 className="font-bold text-lg text-indigo-700 mb-4">Semester Package Tiers</h4>
                <ul className="space-y-3 text-sm text-gray-700">
                  <li className="flex items-start">
                    <span className="text-indigo-600 mr-2">•</span>
                    <span><strong>Basic Tier:</strong> 4 sessions/month, core subject support</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-indigo-600 mr-2">•</span>
                    <span><strong>Standard Tier:</strong> 8 sessions/month, multiple subjects</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-indigo-600 mr-2">•</span>
                    <span><strong>Premium Tier:</strong> 12 sessions/month, priority scheduling</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-indigo-600 mr-2">•</span>
                    <span><strong>Elite Tier:</strong> Unlimited access, dedicated mentor</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="text-center bg-indigo-600 text-white rounded-xl p-6">
              <p className="text-lg font-semibold mb-2">All packages include free initial consultation</p>
              <p className="text-sm text-indigo-100">Contact us to discuss which package best fits your academic goals and budget</p>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-16 px-4 bg-white border-t border-gray-200">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-6">
            Ready to clarify your academic hurdles?
          </h2>
          <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-6">
            <a href="https://cal.com/moryn-network">


            <button
              className="inline-flex items-center justify-center w-full sm:w-auto gap-2 px-8 py-3 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-colors shadow-lg"
            >
              <Phone className="w-5 h-5" /> Book Free 15‑Min Call
            </button>
            </a>
          </div>
        </div>
      </section>

    </div>
  );
};

export default MorynHomepagePart3Complete;