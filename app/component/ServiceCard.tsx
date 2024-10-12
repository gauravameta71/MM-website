// components/ServiceCard.tsx
import React from 'react';

type ServiceCardProps = {
  title: string;
  description: JSX.Element;
  svg: JSX.Element;
};

const ServiceCard: React.FC<ServiceCardProps> = ({ title, description, svg }) => {
  return (
    <div className="relative bg-white text-black p-6 rounded-lg shadow-lg transform transition-transform duration-500 hover:scale-105 animate-bounceTwice">
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg opacity-10"></div>
      <div className="relative z-10 text-center">
        <div className="mb-4 text-indigo-600 flex justify-center items-center">
          {svg}
        </div>
        <h2 className="text-2xl font-semibold mb-4 text-center">{title}</h2>
        <div className="text-sm text-gray-700">
          {description}
        </div>
      </div>
    </div>
  );
};

export default ServiceCard;
