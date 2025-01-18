// WhatWeDo.js
import Image from "next/image";
import React from "react";

const WhatWeDo: React.FC = () => {
  return (
    <section className="py-16 bg-gray-50 relative z-20">
      {" "}
      {/* Added z-20 */}
      <div className="container mx-auto px-4">
        <div className="flex justify-center items-center">
          <span className="text-xs uppercase tracking-wider font-medium text-gray-900 bg-gray-100 px-4 py-2 rounded-full">
            What We DO
          </span>
        </div>
        <div className="mt-6 max-w-4xl mx-auto">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-light text-center text-gray-900 mb-6">
            Outsource Faster, Smarter,{" "}
            <span className="font-medium text-black">Global</span>
          </h2>
        </div>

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
  );
};

interface ServiceCardProps {
  title: string;
  description: string;
  imageSrc: string;
}

const ServiceCard: React.FC<ServiceCardProps> = ({
  title,
  description,
  imageSrc,
}) => {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden flex flex-col transform transition duration-300 hover:-translate-y-2 hover:border-indigo-600 hover:border-2">
      <div className="relative w-full h-[250px]">
        {" "}
        {/* Smaller height */}
        <Image
          src={imageSrc}
          alt={title}
          layout="fill"
          objectFit="cover"
          objectPosition="top" // This ensures the top of the image is always visible
        />
      </div>
      <div className="p-6 flex-grow">
        {" "}
        {/* Smaller padding */}
        <h3 className="text-2xl font-semibold mb-2 text-black">{title}</h3>
        <p className="text-gray-700">{description}</p>
      </div>
    </div>
  );
};

export default WhatWeDo;
