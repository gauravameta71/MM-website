import React from 'react';

interface ServiceCardProps {
  title: string;
  icon: React.ReactNode;
  description: string;
  learnMoreLink: string;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ title, icon, description, learnMoreLink }) => (
  <div className="bg-white rounded-lg shadow-lg overflow-hidden transform transition duration-300 hover:scale-105 hover:shadow-xl flex flex-col h-full">
    <div className="p-4 sm:p-6 flex-grow">
      <div className="text-indigo-600 w-12 h-12 sm:w-16 sm:h-16 mb-4 sm:mb-6 mx-auto">{icon}</div>
      <h3 className="text-xl sm:text-2xl font-bold mb-2 sm:mb-3 text-gray-800 text-center">{title}</h3>
      <p className="text-sm sm:text-base text-gray-600 text-center">{description}</p>
    </div>
    {/* <div className="bg-indigo-100 p-3 sm:p-4 mt-auto">
      <a href={learnMoreLink} className="block w-full bg-indigo-600 text-white py-2 px-4 rounded-full hover:bg-indigo-700 transition duration-300 text-center text-sm sm:text-base">
        Learn More
      </a>
    </div> */}
  </div>
);

const OutsourcedServices: React.FC = () => {
  const services: ServiceCardProps[] = [
    {
      title: "Software and IT",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-full h-full">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
      description: "Custom software development and IT support tailored to your needs.",
      learnMoreLink: "/services/software-it"
    },
    {
      title: "SEO Optimized Content",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-full h-full">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
        </svg>
      ),
      description: "High-quality, SEO-optimized content creation for maximum online visibility.",
      learnMoreLink: "/services/seo-content"
    },
    {
      title: "Edu. & Training",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-full h-full">
          <path d="M12 14l9-5-9-5-9 5 9 5z" />
          <path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222" />
        </svg>
      ),
      description: "Comprehensive educational programs and training services for skill development.",
      learnMoreLink: "/services/education-training"
    },
    {
      title: "Creative Services",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-full h-full">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
        </svg>
      ),
      description: "Innovative design solutions and creative services to enhance your brand.",
      learnMoreLink: "/services/creative-services"
    }
  ];

  return (
    <div className="bg-gradient-to-br from-gray-100 to-indigo-50  py-8 sm:py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-center items-center">
          <h3 className="text-xs sm:text-sm md:text-base lg:text-sm xl:text-sm text-white inline-block bg-black py-2 px-4 rounded-full">
            Industries We Serve
          </h3>
        </div>
        <h1 className="text-3xl sm:text-4xl lg:text-4xl font-extrabold text-center mb-6 mt-4 sm:mb-16 text-gray-800">
          <span className="text-indigo-600">Outsourced</span> Industry Categories
        </h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 lg:gap-10">
          {services.map((service, index) => (
            <ServiceCard key={index} {...service} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default OutsourcedServices;