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
  <div className="bg-white rounded-lg shadow-sm transition-transform duration-300 hover:scale-105 flex flex-col p-6 text-center">
    <div className="flex justify-center items-center w-12 h-12 mb-4 text-indigo-600">
      {icon}
    </div>
    <h3 className="text-lg font-medium text-gray-900">{title}</h3>
    <p className="text-sm text-gray-600 mt-2">{description}</p>
  </div>
);

const OutsourcedServices: React.FC = () => {
  const services: ServiceCardProps[] = [
    { title: "Software and IT", icon: <Grid />, description: "Custom software development and IT support tailored to your needs." },
    { title: "SEO Optimized Content", icon: <Search />, description: "High-quality, SEO-optimized content creation for maximum online visibility." },
    { title: "Creative Services", icon: <Palette />, description: "Innovative design solutions and creative services to enhance your brand." },
    { title: "Business Process Outsourcing", icon: <BarChart2 />, description: "Streamline your operations with our comprehensive BPO services." },
    { title: "Digital Marketing", icon: <TrendingUp />, description: "Boost your online presence with our expert digital marketing strategies." },
    { title: "Legal Services", icon: <Scale />, description: "Professional legal support and consultation for your business needs." },
    { title: "Financial Services", icon: <DollarSign />, description: "Comprehensive financial services to support your business growth." },
    { title: "Real Estate Services", icon: <Home />, description: "Expert real estate management and consulting services." },
    { title: "Engineering & CAD", icon: <Compass />, description: "Precision engineering and CAD services for your technical projects." }
  ];

  return (
    <section className="bg-gray-50 py-16">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center">
          <span className="text-xs uppercase tracking-wide font-medium text-gray-800 bg-gray-100 px-4 py-2 rounded-full">
            Industries We Serve
          </span>
          <h1 className="text-3xl font-light text-gray-900 mt-6">
            Outsourced <span className="font-medium text-black">Industry Categories</span>
          </h1>
        </div>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
          {services.map((service, index) => (
            <ServiceCard key={index} {...service} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default OutsourcedServices;
