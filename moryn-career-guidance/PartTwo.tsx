"use client";
import React from "react";
import {
  Check,
  X,
  Clock,
  ArrowRight,
  Calendar,
  FileText,
  Briefcase,
  Award,
} from "lucide-react";
import { motion } from "framer-motion";

const MorynPartTwoRevised = () => {
  return (
    <div className="font-sans text-slate-900 bg-white selection:bg-indigo-100">
      {/* =========================================
          SECTION 4: THE ROADMAP (Bold Card Grid)
          
      ========================================= */}
      <section id="roadmap" className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-indigo-700 font-bold tracking-wider uppercase text-sm">
              Step-by-Step Plan
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mt-2 mb-4">
              Your 12-Week Roadmap
            </h2>
            <p className="text-lg text-slate-700 font-medium max-w-2xl mx-auto">
              No waiting. No confusion. A clear path from graduation to
              employment.
            </p>
          </div>

          {/* New Design: Grid of Cards (No thin line) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                week: "Week 0-1",
                title: "Documents & Prep",
                desc: "Documents organized + PSW prep started immediately.",
                icon: FileText,
              },
              {
                week: "Week 1-2",
                title: "PSW Application",
                desc: "PSW application submitted successfully.",
                icon: Calendar,
              },
              {
                week: "Week 2-4",
                title: "Core Training",
                desc: "CV ready + Care Cert started + PCC applied.",
                icon: Award,
              },
              {
                week: "Week 4-6",
                title: "Interview Prep",
                desc: "References prepared + interview techniques learning.",
                icon: Briefcase,
              },
              {
                week: "Week 6-8",
                title: "Active Applications",
                desc: "Start applying to 3-5 jobs daily with our strategy.",
                icon: Briefcase,
              },
              {
                week: "Week 8-12",
                title: "Interviewing",
                desc: "Attend interviews + get job offers.",
                icon: Briefcase,
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`relative p-8 rounded-2xl border-2 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl bg-white border-slate-200 hover:border-indigo-300`}
              >
                {/* Week Label */}
                <div
                  className={`inline-block px-3 py-1 rounded-md text-xs font-bold uppercase tracking-wider mb-4 bg-indigo-50 text-indigo-700`}
                >
                  {item.week}
                </div>

                <div className="flex items-start justify-between">
                  <div>
                    <h3 className={`text-xl font-bold mb-2 text-slate-900`}>
                      {item.title}
                    </h3>
                    <p className={`text-base leading-relaxed text-slate-600`}>
                      {item.desc}
                    </p>
                  </div>
                  {/* Icon */}
                  <div
                    className={`p-3 rounded-full bg-slate-100 text-slate-600`}
                  >
                    <item.icon className="w-6 h-6" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================
          SECTION 5: PACKAGES (High Visibility)
          
      ========================================= */}
      <section id="packages" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">
              Choose Your Package
            </h2>
            <p className="text-lg text-slate-700 font-medium">
              Transparent pricing. No hidden fees. Select the level of support
              you need.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto items-start">
            {/* --- BASIC PACKAGE (£299) --- */}
            <div className="bg-white rounded-3xl p-8 border-2 border-slate-200 hover:border-slate-300 transition-colors flex flex-col h-full">
              <div className="mb-6 border-b border-slate-100 pb-6">
                <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-600 text-sm font-bold uppercase">
                  Basic
                </span>
                <div className="mt-4 flex items-baseline">
                  <span className="text-5xl font-extrabold text-slate-900">
                    £99
                  </span>
                  <span className="ml-2 text-slate-500 font-medium">
                    one-time
                  </span>
                </div>
                <p className="text-slate-600 mt-3 font-medium">
                  Perfect for a quick start.
                </p>
              </div>

              {/* Features List - High Contrast */}
              <ul className="space-y-4 mb-8 flex-grow">
                <li className="flex items-center text-slate-800 font-semibold">
                  <div className="p-1 rounded-full bg-green-100 mr-3">
                    <Check className="w-4 h-4 text-green-700" />
                  </div>
                  CV Creation with 3 Template
                </li>
                <li className="flex items-center text-slate-800 font-semibold">
                  <div className="p-1 rounded-full bg-green-100 mr-3">
                    <Check className="w-4 h-4 text-green-700" />
                  </div>
                  2 Months Chat Support
                </li>
                <li className="flex items-center text-slate-800 font-semibold">
                  <div className="p-1 rounded-full bg-green-100 mr-3">
                    <Check className="w-4 h-4 text-green-700" />
                  </div>
                  5 Revisions
                </li>
                {/* Missing Features - Clearly Visible but marked X */}
                {[
                  "Care Cert Support",
                  "PCC Guidance",
                  "Interview Mastery",
                  "References",
                  "PSW Guidance",
                ].map((feature, i) => (
                  <li key={i} className="flex items-center text-slate-400">
                    <div className="p-1 rounded-full bg-slate-100 mr-3">
                      <X className="w-4 h-4 text-slate-400" />
                    </div>
                    <span className="text-slate-500 font-medium">
                      {feature}
                    </span>
                  </li>
                ))}

                <li className="flex items-center text-slate-800 font-semibold pt-4 border-t border-slate-100 mt-4">
                  <Clock className="w-5 h-5 text-indigo-500 mr-3" />
                  <span>14-Day Money-Back</span>
                </li>
              </ul>

              {/* CHANGED: Button color to indigo-600, text to white */}
              <a
                  href="https://wa.me/443308285951?text=Hello%20Moryn%20Network%2C%20I%20want%20to%20choose%20the%20Basic%20Package%20and%20would%20like%20to%20get%20started." 

                className="w-full py-4 rounded-xl bg-indigo-600 text-white font-bold hover:bg-indigo-700 hover:shadow-lg transition-colors text-center text-lg"
              >
                Choose Basic
              </a>
            </div>

            {/* --- PREMIUM PACKAGE (£599) --- */}
            <div className="relative bg-white rounded-3xl p-8 border-2 border-indigo-600 shadow-2xl shadow-blue-900/10 flex flex-col h-full transform lg:-translate-y-4">
              {/* Most Popular Badge - FIXED: Made more visible */}
              <div className="absolute top-0 right-1/2 translate-x-1/2 mt-1 bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-2 rounded-full text-sm font-bold uppercase tracking-wide shadow-lg whitespace-nowrap z-10">
                Most Popular ⭐
              </div>

              <div className="mb-6 border-b border-indigo-50 pb-6 pt-4">
                <span className="px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-sm font-bold uppercase">
                  Premium
                </span>
                <div className="mt-4 flex items-baseline">
                  <span className="text-5xl font-extrabold text-slate-900">
                    £299
                  </span>
                  <span className="ml-2 text-slate-500 font-medium">
                    one-time
                  </span>
                </div>
                <p className="text-slate-600 mt-3 font-medium">
                  Complete job-ready solution.
                </p>
              </div>

              {/* Features List - All Enabled */}
              <ul className="space-y-4 mb-8 flex-grow">
                {[
                  "CV Creation",
                  "Care Cert Support",
                  "PCC Guidance",
                  "Interview Mastery",
                  "References",
                  "PSW Guidance",
                  "4 Month Unlimited Chat Support",
                ].map((feature, i) => (
                  <li
                    key={i}
                    className="flex items-center text-slate-900 font-bold text-lg"
                  >
                    <div className="p-1.5 rounded-full bg-green-100 mr-3">
                      <Check className="w-4 h-4 text-green-700 stroke-[3]" />
                    </div>
                    {feature}
                  </li>
                ))}

                <li className="flex items-center text-indigo-700 font-bold bg-indigo-50 p-3 rounded-lg mt-4">
                  <Clock className="w-5 h-5 mr-3" />
                  <span>30-Day Money-Back </span>
                </li>
              </ul>

              {/* CHANGED: Button color to indigo-600, text to white */}
              <a
                href="https://wa.me/443308285951?text=Hello%20Moryn%20Network%2C%20I%20want%20to%20choose%20the%20Premium%20Package%20and%20would%20like%20to%20get%20started."
                target="_blank" // Added target="_blank" to ensure it opens in a new tab/app
                rel="noopener noreferrer" // Added rel for security best practices
                className="w-full py-4 rounded-xl bg-indigo-600 text-white font-bold hover:bg-indigo-700 hover:shadow-lg transition-all text-center text-lg flex items-center justify-center"
              >
                Choose Premium <ArrowRight className="ml-2 w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================
          SECTION 6: HOW IT WORKS (High Visibility)
          
      ========================================= */}
      <section id="how-it-works" className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">
              4 Simple Steps
            </h2>
            <p className="text-lg text-slate-700 font-medium">
              Start your journey to a UK care job today.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                num: "1",
                title: "Choose Package",
                desc: "Select BASIC (£99) or PREMIUM (£299).",
              },
              {
                num: "2",
                title: "Secure Payment",
                desc: "Pay securely via Stripe or PayPal.",
              },
              {
                num: "3",
                title: "Welcome Call",
                desc: "15 min call to set your personalized roadmap.",
              },
              {
                num: "4",
                title: "Start Journey",
                desc: "Week 1 starts immediately. Job ready in 12 weeks.",
                highlight: true,
              },
            ].map((step, idx) => (
              <div
                key={idx}
                className={`p-6 rounded-2xl shadow-sm border text-center relative ${
                  step.highlight
                    ? "bg-indigo-600 border-indigo-600 text-white"
                    : "bg-white border-slate-200 text-slate-900"
                }`}
              >
                <div
                  className={`w-12 h-12 rounded-full flex items-center justify-center font-extrabold text-xl mx-auto mb-5 ${
                    step.highlight
                      ? "bg-white/30 text-white"
                      : "bg-indigo-100 text-indigo-700"
                  }`}
                >
                  {step.num}
                </div>
                <h3
                  className={`text-xl font-bold mb-2 ${
                    step.highlight ? "text-white" : "text-slate-900"
                  }`}
                >
                  {step.title}
                </h3>
                <p
                  className={`text-sm font-medium ${
                    step.highlight ? "text-indigo-100" : "text-slate-600"
                  }`}
                >
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default MorynPartTwoRevised;
