import React from 'react';
import Image from 'next/image';

const HowItWorks: React.FC = () => {
  return (
    <section className="py-12 md:py-16 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header - Compact */}
        <div className="text-center mb-10">
          <span className="inline-block text-xs uppercase tracking-wider font-medium text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full mb-3">
            How It Works
          </span>
          <h1 className="text-2xl md:text-3xl font-light text-gray-900">
            <span className="font-medium text-indigo-600">4 Simple Steps</span> to Your Dedicated Team
          </h1>
        </div>

        {/* Content - Tight Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {/* Image Collage - Compact */}
          <div className="relative grid grid-cols-2 gap-3 h-full">
            <div className="relative aspect-[4/5] rounded-lg overflow-hidden shadow-md">
              <Image 
                src="https://images.unsplash.com/photo-1553877522-43269d4ea984?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
                alt="Team collaboration" 
                layout="fill" 
                objectFit="cover"
                priority
              />
            </div>
            <div className="relative aspect-[4/5] rounded-lg overflow-hidden shadow-md mt-6">
              <Image 
                src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=2968&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
                alt="Office workspace" 
                layout="fill" 
                objectFit="cover"
                priority
              />
            </div>
          </div>

          {/* Steps - Compact */}
          <div className="space-y-4">
            {[
              { 
                title: "Define Requirements", 
                description: "We help craft the perfect job description",
                icon: (
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 3a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3H6a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3V6a3 3 0 0 0-3-3 3 3 0 0 0-3 3 3 3 0 0 0 3 3h12a3 3 0 0 0 3-3 3 3 0 0 0-3-3z"/>
                  </svg>
                )
              },
              { 
                title: "Talent Matching", 
                description: "We identify and vet top candidates",
                icon: (
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                    <circle cx="8.5" cy="7" r="4"/>
                    <line x1="20" y1="8" x2="20" y2="14"/>
                    <line x1="23" y1="11" x2="17" y2="11"/>
                  </svg>
                )
              },
              { 
                title: "Daily Updates", 
                description: "Regular progress reports and communication",
                icon: (
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
                  </svg>
                )
              },
              { 
                title: "Full Management", 
                description: "We handle HR and administrative tasks",
                icon: (
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                    <circle cx="9" cy="7" r="4"/>
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
                    <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
                  </svg>
                )
              }
            ].map((step, index) => (
              <div key={index} className="flex items-start p-4 bg-white rounded-lg border border-gray-200 hover:border-indigo-200 transition-colors">
                <div className="flex-shrink-0 flex items-center justify-center bg-indigo-50 text-indigo-600 rounded-md w-10 h-10 p-2 mr-4">
                  {step.icon}
                </div>
                <div>
                  <h3 className="text-base md:text-lg font-medium text-gray-900 mb-1">{step.title}</h3>
                  <p className="text-sm text-gray-600">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;