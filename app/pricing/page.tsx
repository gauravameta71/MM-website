import React from 'react';
import Link from 'next/link';

type Service = {
  name: string;
  price: number;
  description: string;
  features: string[];
};

const services: Service[] = [
  {
    name: "IT Services",
    price: 69,
    description: "Comprehensive IT solutions for your business  ",
    features: ["24/7 Support", "Cloud Solutions", "Network Security", "Hardware Maintenance"]
  },
  {
    name: "BPO",
    price: 39,
    description: "Streamline your operations with our BPO services",
    features: ["Customer Support", "Data Entry", "Back Office Operations", "Quality Assurance"]
  },
  {
    name: "Creative & Design",
    price: 59,
    description: "Bring your vision to life with our creative expertise",
    features: ["Graphic Design", "UI/UX Design", "Branding", "Illustration"]
  },
  {
    name: "Digital Marketing",
    price: 74,
    description: "Boost your online presence and reach",
    features: ["SEO", "Social Media Management", "PPC Campaigns", "Content Marketing"]
  },
  {
    name: "Writing & Content",
    price: 34,
    description: "Engaging content to tell your story",
    features: ["Copywriting", "Content Strategy", "Proofreading", "Technical Writing"]
  },
  {
    name: "Engineering & CAD",
    price: 84,
    description: "Expert engineering and design solutions",
    features: ["3D Modeling", "AutoCAD Services", "Product Design", "Structural Analysis"]
  },
  {
    name: "Legal",
    price: 139,
    description: "Professional legal services tailored to your needs",
    features: ["Contract Review", "Legal Research", "Compliance Assistance", "IP Protection"]
  },
  {
    name: "Education",
    price: 44,
    description: "Empowering learners with quality education services",
    features: ["Online Tutoring", "Course Development", "Educational Content", "Learning Assessment"]
  },
  {
    name: "Financial",
    price: 89,
    description: "Comprehensive financial services for your peace of mind",
    features: ["Bookkeeping", "Financial Analysis", "Tax Preparation", "Investment Planning"]
  },
  {
    name: "Real Estate",
    price: 79,
    description: "Your partner in real estate success",
    features: ["Property Management", "Real Estate Marketing", "Market Analysis", "Investment Consulting"]
  }
];

const PricingComponent: React.FC = () => {
  return (
    <div className="container mx-auto px-4 py-16 bg-gray-100 pt-28">
      <h2 className="text-4xl font-bold text-center mb-4 text-gray-800">Our Services</h2>
      <p className="text-center text-gray-600 mb-12">Professional solutions tailored to your needs</p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map((service, index) => (
          <div key={index} className="bg-white rounded-lg shadow-lg overflow-hidden transform transition duration-500 hover:scale-105">
            <div className="px-6 py-8">
              <h3 className="text-2xl font-semibold text-gray-800 mb-2">{service.name}</h3>
              <p className="text-gray-600 mb-4">{service.description}</p>
              <div className="flex items-center justify-center mb-6">
                <span className="text-5xl font-bold text-gray-800">£{service.price}</span>
                <span className="text-gray-600 ml-2">/hour</span>
              </div>
              <ul className="text-sm text-gray-600">
                {service.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="mb-2 flex items-center">
                    <svg className="w-5 h-5 mr-2 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
            <div className="px-6 py-4 bg-gray-50">
              <Link href="/contact" passHref>
                <button className="w-full bg-blue-600 text-white rounded-md py-3 font-semibold hover:bg-blue-700 transition duration-300">
                  Get Started
                </button>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PricingComponent;