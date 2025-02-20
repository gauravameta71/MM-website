// InternshipPage.tsx
"use client";
// InternshipPage.tsx
import React from "react";
import { ArrowRight } from "lucide-react";

const InternshipPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white text-gray-900 mt-6">
      <div className="max-w-5xl mx-auto px-6 py-24">
        {/* Hero Section with Gradient Accent */}
        <section className="mb-32 text-center relative">
          <div className="absolute -top-16 left-1/2 transform -translate-x-1/2 w-64 h-64 bg-blue-100 rounded-full filter blur-3xl opacity-50"></div>
          <div className="relative">
           
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight mb-6 md:mb-8 leading-tight">
              <span className="block mb-2 md:inline md:mb-0">
                Sales & Lead Generation
              </span>{" "}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600 block md:inline">
                Internship
              </span>
            </h1>
            <p className="text-xl text-gray-500 max-w-3xl mx-auto">
              Real experience. Real skills. Real opportunity.
            </p>
          </div>
        </section>

        {/* Main Content with Subtle Animation Hover States */}
        <section className="mb-32">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24">
            {/* Left Column */}
            <div className="transform transition duration-500 hover:translate-y-2">
              <h2 className="text-3xl font-medium mb-12">What you'll gain</h2>
              <ul className="space-y-8">
                <li className="flex items-start">
                  <div className="flex-shrink-0 h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center mr-4 mt-1">
                    <ArrowRight size={16} className="text-blue-600" />
                  </div>
                  <div>
                    <span className="text-xl font-medium mb-2 block">
                      Direct Client Interaction
                    </span>
                    <span className="text-gray-500 block">
                      Experience real sales training with actual clients.
                    </span>
                  </div>
                </li>
                <li className="flex items-start">
                  <div className="flex-shrink-0 h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center mr-4 mt-1">
                    <ArrowRight size={16} className="text-blue-600" />
                  </div>
                  <div>
                    <span className="text-xl font-medium mb-2 block">
                      Communication Skills
                    </span>
                    <span className="text-gray-500 block">
                      Develop business management expertise that transfers to
                      any industry.
                    </span>
                  </div>
                </li>
                <li className="flex items-start">
                  <div className="flex-shrink-0 h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center mr-4 mt-1">
                    <ArrowRight size={16} className="text-blue-600" />
                  </div>
                  <div>
                    <span className="text-xl font-medium mb-2 block">
                      Personal Development
                    </span>
                    <span className="text-gray-500 block">
                      Build confidence and negotiation abilities through
                      hands-on practice.
                    </span>
                  </div>
                </li>
                <li className="flex items-start">
                  <div className="flex-shrink-0 h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center mr-4 mt-1">
                    <ArrowRight size={16} className="text-blue-600" />
                  </div>
                  <div>
                    <span className="text-xl font-medium mb-2 block">
                      Industry Insights
                    </span>
                    <span className="text-gray-500 block">
                      Gain insider knowledge for sponsored jobs and
                      entrepreneurship.
                    </span>
                  </div>
                </li>
              </ul>
            </div>

            {/* Right Column with Glass Effect */}
            <div className="relative rounded-2xl bg-white bg-opacity-60 backdrop-filter backdrop-blur-sm p-8 shadow-xl transform transition duration-500 hover:translate-y-2">
              <div className="absolute -top-8 -right-8 w-32 h-32 bg-indigo-100 rounded-full filter blur-xl opacity-40"></div>
              <div className="relative">
                <h2 className="text-3xl font-medium mb-12">Program details</h2>
                <ul className="space-y-8">
                  <li className="flex flex-col">
                    <span className="text-xl font-medium mb-2">Duration</span>
                    <div className="p-3 bg-blue-50 rounded-lg text-gray-700">
                      1-month, hands-on experience. No fake tasks.
                    </div>
                  </li>
                  <li className="flex flex-col">
                    <span className="text-xl font-medium mb-2">
                      Who Can Apply
                    </span>
                    <div className="p-3 bg-blue-50 rounded-lg text-gray-700">
                      Students, freshers, and anyone looking to break into the
                      job market.
                    </div>
                  </li>
                  <li className="flex flex-col">
                    <span className="text-xl font-medium mb-2">Location</span>
                    <div className="p-3 bg-blue-50 rounded-lg text-gray-700">
                      UK-based candidates preferred.
                    </div>
                  </li>
                  <li className="flex flex-col">
                    <span className="text-xl font-medium mb-2">
                      Your Job Market Entry Pass
                    </span>
                    <div className="p-3 bg-blue-50 rounded-lg text-gray-700">
                      Break the experience loop: get experience to get hired.
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Apply Section with Attractive Cards */}
        <section className="py-16 border-t border-gray-200">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-medium mb-6">Apply Now</h2>
            <p className="text-xl text-gray-500 max-w-xl mx-auto">
              Experience = Power. Get yours now.
            </p>
          </div>

          <div className="flex flex-col md:flex-row justify-center items-center gap-8">
            <a
              href="https://wa.me/443308285951"
              className="group w-full md:w-80"
            >
              <div className="bg-white rounded-2xl p-10 text-center transition-all shadow-lg hover:shadow-2xl group-hover:-translate-y-1 transform duration-300 border border-gray-100">
                <div className="h-20 w-20 flex items-center justify-center bg-green-100 rounded-full mx-auto mb-6">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-10 w-10 text-green-600"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-medium mb-2">WhatsApp</h3>
                <p className="text-gray-500 mb-6">+44 330 828 5951</p>
                <span className="text-green-600 font-medium flex items-center justify-center">
                  Send CV via WhatsApp
                  <ArrowRight
                    size={16}
                    className="ml-2 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transform transition-all duration-300"
                  />
                </span>
              </div>
            </a>

            <a
              href="mailto:careers@morynnetwork.com"
              className="group w-full md:w-80"
            >
              <div className="bg-white rounded-2xl p-10 text-center transition-all shadow-lg hover:shadow-2xl group-hover:-translate-y-1 transform duration-300 border border-gray-100">
                <div className="h-20 w-20 flex items-center justify-center bg-blue-100 rounded-full mx-auto mb-6">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-10 w-10 text-blue-600"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-medium mb-2">Email</h3>
                <p className="text-gray-500 mb-6">careersmorynnetwork@gmail.com</p>
                <span className="text-blue-600 font-medium flex items-center justify-center">
                  Send CV via email
                  <ArrowRight
                    size={16}
                    className="ml-2 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transform transition-all duration-300"
                  />
                </span>
              </div>
            </a>
          </div>
        </section>

        {/* Tagline with Visual Enhancement */}
        <section className="text-center py-20 px-4 my-16 rounded-3xl bg-gradient-to-r from-blue-50 to-indigo-50 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full">
            <div className="absolute top-10 left-10 w-32 h-32 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-30"></div>
            <div className="absolute bottom-10 right-10 w-32 h-32 bg-indigo-200 rounded-full mix-blend-multiply filter blur-xl opacity-30"></div>
          </div>
          <div className="relative">
            <p className="text-3xl md:text-4xl font-light text-gray-700 mb-8 italic">
              "You need experience to get a job.
              <br />
              You need a job to get experience."
            </p>
            <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-indigo-500 mx-auto mb-8"></div>
            <p className="text-2xl font-medium text-gray-900">
              Let's break this loop together.
            </p>
          </div>
        </section>

        {/* Footer with Subtle Style */}
        {/* <footer className="mt-24 text-center">
          <div className="w-12 h-12 mx-auto mb-6 opacity-20">
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="currentColor" strokeWidth="1.5" />
              <path d="M7.5 12H16.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              <path d="M12 7.5V16.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </div>
          <p className="text-gray-400 text-sm">
            © {new Date().getFullYear()} Moryn Network. All rights reserved.
          </p>
        </footer> */}
      </div>
    </div>
  );
};

export default InternshipPage;
