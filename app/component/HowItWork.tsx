import React from 'react';
import Image from 'next/image';

const HowItWorks: React.FC = () => {
  return (
    <div className="bg-white p-8">
      <div className="container mx-auto">
        <div className="flex justify-center items-center">
          <h3 className="text-xs sm:text-sm md:text-base lg:text-sm xl:text-sm text-white inline-block bg-black py-2 px-4 rounded-full">
            How it Works
          </h3>
        </div>
        <h1 className="text-2xl sm:text-4xl md:text-5xl flex justify-center font-bold mb-8 pt-4 text-gray-900">
          4 Simple Steps to Your Dedicated Outsourced Staff
        </h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Left side: Collage Images */}
          <div className="relative grid grid-cols-2 gap-4">
            <div className="relative w-full h-48 md:h-72 overflow-hidden rounded-lg shadow-md transition-shadow duration-300 hover:shadow-lg">
              <Image 
                src="https://images.unsplash.com/photo-1553877522-43269d4ea984?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
                alt="Collage image 1" 
                layout="fill" 
                objectFit="cover" 
                className="rounded-lg"
              />
            </div>
            <div className="relative w-full h-48 md:h-72 overflow-hidden rounded-lg shadow-md transition-shadow duration-300 hover:shadow-lg">
              <Image 
                src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=2968&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
                alt="Collage image 2" 
                layout="fill" 
                objectFit="cover" 
                className="rounded-lg"
              />
            </div>
          </div>
          
          {/* Right side: Steps */}
          <div className="space-y-6">
            {[
              { title: "Job Description", description: "We help you define the perfect role" },
              { title: "We Recruit", description: "Our team finds top talent for your needs" },
              { title: "Daily Reporting", description: "Stay updated on progress and milestones" },
              { title: "We Manage", description: "We handle HR and administrative tasks" }
            ].map((step, index) => (
              <div key={index} className="flex items-start space-x-4">
                <div className="flex items-center justify-center bg-purple-600 text-white rounded-full w-12 h-12">
                  {/* SVG Icon for numbers */}
                  <svg 
                    xmlns="http://www.w3.org/2000/svg" 
                    viewBox="0 0 24 24" 
                    fill="none" 
                    stroke="currentColor" 
                    className="w-6 h-6" 
                    aria-hidden="true"
                  >
                    <path d="M12 1v22M4 13l8 8 8-8-8-8-8 8z" />
                  </svg>
                  <span className="absolute text-lg font-bold">{index + 1}</span>
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-bold mb-2 text-gray-900">{step.title}</h3>
                  <p className="text-gray-600 text-sm sm:text-base">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        
      </div>
    </div>
  );
};

export default HowItWorks;
