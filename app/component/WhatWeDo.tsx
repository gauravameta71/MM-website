import Image from 'next/image'
import React from 'react'

const WhatWeDo: React.FC = () => {
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
      <div className="flex justify-center items-center">
      <h2 className="text-sm  mb-4 text-white inline-block bg-black py-2 px-4 rounded-full">
          What We Do
        </h2>
      </div>
        <h1 className="text-4xl font-bold text-center mb-12 text-gray-900">
          Outsource Faster, Smarter, <span className="text-indigo-600">Global</span>.
        </h1>
        
        <div className="grid md:grid-cols-3 gap-8">
          <ServiceCard 
            title="Expert Outsourcing"
            description="Connect with our network of skilled professionals to complete your projects efficiently and effectively."
            imageSrc="/w1.jpg"
          />
          <ServiceCard 
            title="Global Talent Pool"
            description="Access over 3500+ vetted experts across various domains to meet your specific project needs."
            imageSrc="/w2.jpg"
          />
          <ServiceCard 
            title="Client-Focused Solutions"
            description="We manage the entire process, ensuring your work gets done to the highest standards."
            imageSrc="/w3.jpg"
          />
        </div>
      </div>
    </section>
  )
}

interface ServiceCardProps {
  title: string;
  description: string;
  imageSrc: string;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ title, description, imageSrc }) => {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden flex flex-col transform transition duration-300 hover:-translate-y-2 hover:border-indigo-600 hover:border-2">
      <div className="relative w-full h-[250px]"> {/* Smaller height */}
        <Image 
          src={imageSrc} 
          alt={title} 
          layout="fill"
          objectFit="cover"
          objectPosition="top" // This ensures the top of the image is always visible
        />
      </div>
      <div className="p-6 flex-grow"> {/* Smaller padding */}
        <h3 className="text-2xl font-semibold mb-2 text-black">{title}</h3> {/* Enhanced title styling */}
        <p className="text-gray-700">{description}</p> {/* Slightly darker description text */}
      </div>
    </div>
  )
}

export default WhatWeDo
