// WhatWeDo.js
import Image from "next/image";
import React from "react";

const WhatWeDo: React.FC = () => {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-indigo-500 to-blue-400"></div>
      <div className="absolute top-1/4 -right-20 w-96 h-96 rounded-full bg-indigo-50 opacity-70 blur-3xl"></div>
      <div className="absolute bottom-1/3 -left-20 w-96 h-96 rounded-full bg-blue-50 opacity-70 blur-3xl"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Your exact heading preserved */}
        <div className="flex justify-center items-center mb-16">
          <span className="text-xs uppercase tracking-wider font-medium text-gray-900 bg-gray-100 px-4 py-2 rounded-full">
            What We DO
          </span>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-light text-gray-900 mb-8 leading-tight">
              Global Talent <span className="font-medium text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-blue-500">On Demand</span>
            </h2>
            
            <div className="space-y-10">
              <ServiceFeature 
                number="01"
                title="Precision Outsourcing"
                description="Our AI-powered matching connects you with the top 1% of global professionals tailored to your exact project specifications."
              />
              <ServiceFeature 
                number="02"
                title="Borderless Expertise"
                description="Access our curated network of 5,000+ specialists across 12 time zones with seamless integration."
              />
              <ServiceFeature 
                number="03"
                title="Managed Excellence"
                description="From onboarding to delivery, we handle all operational aspects while you maintain full creative control."
              />
            </div>
          </div>

          <div className="relative">
            <div className="relative aspect-square rounded-3xl overflow-hidden shadow-2xl">
              <Image 
                src="/hero.png" 
                alt="Global team collaboration"
                layout="fill"
                objectFit="cover"
                className="hover:scale-105 transition duration-700"
              />
            </div>
            <div className="absolute -bottom-8 -left-8 bg-white p-6 rounded-2xl shadow-lg w-3/4">
              <div className="flex items-center">
                <div className="bg-indigo-100 p-3 rounded-lg mr-4">
                  <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">World-Class Network</h4>
                  <p className="text-sm text-gray-600">878+ vetted professionals</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

interface ServiceFeatureProps {
  number: string;
  title: string;
  description: string;
}

const ServiceFeature: React.FC<ServiceFeatureProps> = ({ number, title, description }) => {
  return (
    <div className="group flex items-start">
      <div className="mr-6">
        <span className="text-2xl font-bold text-gray-300 group-hover:text-indigo-500 transition-colors">
          {number}
        </span>
      </div>
      <div>
        <h3 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-indigo-600 transition-colors">
          {title}
        </h3>
        <p className="text-gray-600 leading-relaxed">
          {description}
        </p>
        <div className="mt-3">
          {/* <button className="inline-flex items-center text-sm font-medium text-indigo-600 hover:text-indigo-800 transition-colors">
            Explore service
            <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
            </svg>
          </button> */}
        </div>
      </div>
    </div>
  );
};

export default WhatWeDo;