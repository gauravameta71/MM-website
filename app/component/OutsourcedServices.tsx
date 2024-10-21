import React from 'react';
import { 
  Grid, 
  Search, 
  BookOpen, 
  Palette, 
  BarChart2, 
  TrendingUp, 
  Scale, 
  DollarSign, 
  Home, 
  Compass 
} from 'lucide-react';

interface ServiceCardProps {
  title: string;
  icon: React.ReactNode;
  description: string;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ title, icon, description }) => (
  <div className="bg-white rounded-xl shadow-sm overflow-hidden transition duration-300 hover:shadow-md flex flex-col h-full w-full sm:max-w-xs p-6">
    <div className="flex-grow flex flex-col items-center">
      <div className="text-indigo-600 w-12 h-12 mb-4">{icon}</div>
      <h3 className="text-lg font-medium mb-2 text-gray-800 text-center">{title}</h3>
      <p className="text-sm text-gray-600 text-center">{description}</p>
    </div>
  </div>
);

const OutsourcedServices: React.FC = () => {
  const services: ServiceCardProps[] = [
    {
      title: "Software and IT",
      icon: <Grid className="w-full h-full" />,
      description: "Custom software development and IT support tailored to your needs."
    },
    {
      title: "SEO Optimized Content",
      icon: <Search className="w-full h-full" />,
      description: "High-quality, SEO-optimized content creation for maximum online visibility."
    },
    {
      title: "Education & Training",
      icon: <BookOpen className="w-full h-full" />,
      description: "Comprehensive educational programs and training services for skill development."
    },
    {
      title: "Creative Services",
      icon: <Palette className="w-full h-full" />,
      description: "Innovative design solutions and creative services to enhance your brand."
    },
    {
      title: "Business Process Outsourcing",
      icon: <BarChart2 className="w-full h-full" />,
      description: "Streamline your operations with our comprehensive BPO services."
    },
    {
      title: "Digital Marketing",
      icon: <TrendingUp className="w-full h-full" />,
      description: "Boost your online presence with our expert digital marketing strategies."
    },
    {
      title: "Legal Services",
      icon: <Scale className="w-full h-full" />,
      description: "Professional legal support and consultation for your business needs."
    },
    {
      title: "Financial Services",
      icon: <DollarSign className="w-full h-full" />,
      description: "Comprehensive financial services to support your business growth."
    },
    {
      title: "Real Estate Services",
      icon: <Home className="w-full h-full" />,
      description: "Expert real estate management and consulting services."
    },
    {
      title: "Engineering & CAD",
      icon: <Compass className="w-full h-full" />,
      description: "Precision engineering and CAD services for your technical projects."
    }
  ];

  return (
    <section className="bg-gradient-to-br from-gray-50 to-indigo-50 py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h3 className="text-xs sm:text-sm md:text-base lg:text-sm xl:text-sm text-white inline-block bg-black py-2 px-4 rounded-full">
            Industries We Serve
          </h3>
          <h1 className="text-4xl font-bold text-center mt-4 text-gray-900">
            Outsourced <span className="text-indigo-600">Industry Categories</span>
          </h1>
        </div>
        <div className="flex flex-wrap justify-center gap-8">
          {services.slice(0, services.length - 1).map((service, index) => (
            <ServiceCard key={index} {...service} />
          ))}
        </div>
        <div className="flex justify-center mt-8">
          {/* Render the last card separately if you want it to stand out */}
          <ServiceCard {...services[services.length - 1]} />
        </div>
      </div>
    </section>
  );
};

export default OutsourcedServices;
