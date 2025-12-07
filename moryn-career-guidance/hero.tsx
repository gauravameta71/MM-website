'use client'
import React from 'react';
import { 
  ArrowRight, 
  CheckCircle, 
  XCircle, 
  FileText, 
  Award, 
  Users, 
  Clock, 
  Briefcase,
  ShieldCheck
} from 'lucide-react';
import { motion } from 'framer-motion';

const MorynCareerHomepage = () => {
  return (
    <div className="font-sans mt-40 text-slate-900 bg-white selection:bg-indigo-100">
      
      {/* =========================================
          SECTION 1: HERO (Top Banner) [cite: 3]
      ========================================= */}
      <section className="relative pt-12 pb-20 lg:pt-24 lg:pb-32 overflow-hidden bg-gradient-to-b from-indigo-50/50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            
            {/* Trust Signal [cite: 13] */}
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-indigo-100 text-indigo-600 text-sm font-semibold shadow-sm mb-8"
            >
              <Users className="w-4 h-4" />
              Trusted by 100+ international students
            </motion.div>

            {/* Headline  */}
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-6xl font-extrabold text-slate-900 tracking-tight leading-tight mb-6"
            >
              From Graduation to Your First <br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-blue-500">
                UK Care Job in 12 Weeks
              </span>
            </motion.h1>

            {/* Subheading  */}
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-lg md:text-xl text-slate-600 mb-10 max-w-2xl mx-auto leading-relaxed"
            >
              Professional CV. Care Certificate. Interviews. PSW Guidance. <br className="hidden md:block" />
              <span className="font-semibold text-slate-800">Everything You Need.</span>
            </motion.p>

            {/* CTA Buttons [cite: 13] */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            >
              <a 
                href="#packages" 
                className="w-full sm:w-auto px-8 py-4 rounded-xl bg-indigo-600 text-white font-bold text-lg hover:bg-indigo-700 transition-all shadow-lg hover:shadow-indigo-200 flex items-center justify-center"
              >
                See Our Packages
                <ArrowRight className="ml-2 w-5 h-5" />
              </a>
              <a 
                href="#roadmap" 
                className="w-full sm:w-auto px-8 py-4 rounded-xl bg-white text-slate-700 font-bold text-lg border border-slate-200 hover:bg-slate-50 transition-all flex items-center justify-center"
              >
                View Roadmap
              </a>
            </motion.div>
          </div>
        </div>

        {/* Abstract Background Element */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl pointer-events-none">
            <div className="absolute top-20 right-0 w-96 h-96 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30"></div>
            <div className="absolute top-20 left-0 w-96 h-96 bg-indigo-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30"></div>
        </div>
      </section>


      {/* =========================================
          SECTION 2: THE PROBLEM (Pain Points) 
      ========================================= */}
      <section className="py-12 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              Why Most Students Fail
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              International students graduating in the UK face critical challenges that delay their career by months. [cite: 21]
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* Problem Cards [cite: 16-18] */}
            {[
              { title: "Confused CV Format", desc: "Resulting in 0 interview calls", delay: 0 },
              { title: "Boring Care Certificate", desc: "Don't know where to start", delay: 1 },
              { title: "Interview Fear", desc: "Rejection due to lack of prep", delay: 2 },
              { title: "No References", desc: "Document gaps causing delays", delay: 3 },
              { title: "PSW Timeline Confusion", desc: "Wasting 12 months waiting", delay: 4 },
              { title: "Passive Waiting", desc: "Getting stressed, not hired", delay: 5 },
            ].map((item, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-start hover:shadow-md transition-shadow"
              >
                <div className="flex-shrink-0 mt-1">
                  <XCircle className="w-6 h-6 text-red-500" />
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-bold text-slate-900 mb-1">{item.title}</h3>
                  <p className="text-sm text-slate-500">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-12 text-center">
             <div className="inline-block p-4 bg-red-50 rounded-xl border border-red-100 text-red-800 font-medium">
                RESULT: They waste 12+ months and lose confidence. [cite: 21]
             </div>
          </div>
        </div>
      </section>


      {/* =========================================
          SECTION 3: THE SOLUTION (Our Approach) 
      ========================================= */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-indigo-600 font-bold tracking-wider uppercase text-sm">Our Approach</span>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-2 mb-4">
              Our Solution: 6 Complete Services
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              We guide, you do the work. A complete professional ecosystem to get you job-ready. [cite: 31]
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Service 1: CV [cite: 24] */}
            <div className="p-8 rounded-2xl bg-indigo-50 border border-indigo-100 hover:border-indigo-200 transition-colors">
              <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mb-6 shadow-sm">
                <FileText className="w-6 h-6 text-indigo-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Professional CV Creation</h3>
              <p className="text-slate-600 text-sm leading-relaxed mb-4">
                We write it, you apply immediately. ATS-friendly formats tailored for UK healthcare employers.
              </p>
              <div className="flex items-center text-xs font-bold text-indigo-700">
                <CheckCircle className="w-4 h-4 mr-2" /> Apply Immediately
              </div>
            </div>

            {/* Service 2: Care Certificate [cite: 25] */}
            <div className="p-8 rounded-2xl bg-white border border-slate-100 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-indigo-50 rounded-xl flex items-center justify-center mb-6">
                <Award className="w-6 h-6 text-indigo-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Care Certificate Mastery</h3>
              <p className="text-slate-600 text-sm leading-relaxed mb-4">
                Easy guides + weekly check-ins. We simplify the 15 standards so you can finish fast.
              </p>
              <div className="flex items-center text-xs font-bold text-green-600">
                <CheckCircle className="w-4 h-4 mr-2" /> Weekly Check-ins
              </div>
            </div>

            {/* Service 3: PCC Guidance [cite: 26] */}
            <div className="p-8 rounded-2xl bg-white border border-slate-100 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-indigo-50 rounded-xl flex items-center justify-center mb-6">
                <ShieldCheck className="w-6 h-6 text-indigo-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">PCC Complete Guidance</h3>
              <p className="text-slate-600 text-sm leading-relaxed mb-4">
                Timeline tracking + checklists. Ensure your police clearance doesn't delay your start date.
              </p>
              <div className="flex items-center text-xs font-bold text-green-600">
                <CheckCircle className="w-4 h-4 mr-2" /> Timeline Tracking
              </div>
            </div>

            {/* Service 4: Interview Mastery [cite: 27] */}
            <div className="p-8 rounded-2xl bg-indigo-50 border border-indigo-100 hover:border-indigo-200 transition-colors">
              <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mb-6 shadow-sm">
                <Users className="w-6 h-6 text-indigo-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Interview Mastery</h3>
              <p className="text-slate-600 text-sm leading-relaxed mb-4">
                1:1 training + 3 mock interviews. Eliminate fear and speak with confidence.
              </p>
              <div className="flex items-center text-xs font-bold text-indigo-700">
                <CheckCircle className="w-4 h-4 mr-2" /> 3 Mock Interviews
              </div>
            </div>

            {/* Service 5: References [cite: 28] */}
            <div className="p-8 rounded-2xl bg-white border border-slate-100 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-indigo-50 rounded-xl flex items-center justify-center mb-6">
                <FileText className="w-6 h-6 text-indigo-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Reference Preparation</h3>
              <p className="text-slate-600 text-sm leading-relaxed mb-4">
                Full step-by-step templates. We help you organize professional and academic references.
              </p>
              <div className="flex items-center text-xs font-bold text-green-600">
                <CheckCircle className="w-4 h-4 mr-2" /> Templates Included
              </div>
            </div>

            {/* Service 6: PSW Guidance [cite: 29] */}
            <div className="p-8 rounded-2xl bg-white border border-slate-100 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-indigo-50 rounded-xl flex items-center justify-center mb-6">
                <Briefcase className="w-6 h-6 text-indigo-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">PSW Application Guidance</h3>
              <p className="text-slate-600 text-sm leading-relaxed mb-4">
                Information + planning + flowcharts. Navigate the Graduate Route visa without confusion.
              </p>
              <div className="flex items-center text-xs font-bold text-green-600">
                <CheckCircle className="w-4 h-4 mr-2" /> Step-by-Step Plan
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Placeholder for Next Sections */}
      {/* Roadmap, Packages, and Footer will go here... */}

    </div>
  );
};

export default MorynCareerHomepage;