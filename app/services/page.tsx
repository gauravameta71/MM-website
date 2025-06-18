'use client'
import React, { useState } from 'react';
import { ChevronRight, Check } from 'lucide-react';
import { motion } from 'framer-motion';

const CategoryButton = ({ name, isActive, onClick }: { name: string; isActive: boolean; onClick: () => void }) => (
  <button
    className={`px-4 py-2 rounded-full text-sm font-medium transition-colors duration-200 ${isActive
        ? 'bg-indigo-600 text-white'
        : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
      }`}
    onClick={onClick}
  >
    {name}
  </button>
);

// Service Card Component (Apple-style animation)
const ServiceCard = ({
  name,
  description,
  features,
}: {
  name: string;
  description: string;
  features: string[];
}) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ type: 'spring', stiffness: 50, damping: 12 }}
    whileHover={{
      scale: 1.02,
      boxShadow: '0 12px 20px rgba(0, 0, 0, 0.08)',
    }}
    viewport={{ once: true }}
    className="bg-white rounded-xl shadow-md overflow-hidden transition-all duration-300"
  >
    <div className="p-6">
      <h3 className="text-xl font-semibold text-gray-900 mb-2">{name}</h3>
      <p className="text-gray-600 mb-4">{description}</p>
      <ul className="space-y-2">
        {features.map((feature, index) => (
          <li key={index} className="flex items-center text-sm text-gray-700">
            <Check className="w-5 h-5 text-green-500 mr-2" />
            {feature}
          </li>
        ))}
      </ul>
    </div>
    <div className="px-6 py-4 bg-gray-50">
      <a
        href="/quote-request-form"
        className="block text-center text-indigo-600 hover:text-indigo-800 font-medium transition-colors duration-200"
      >
        Get a Quote <ChevronRight className="inline-block w-4 h-4 ml-1" />
      </a>
    </div>
  </motion.div>
);


const PremiumOutsourcingServicesComponent = () => {
  const [activeCategory, setActiveCategory] = useState('IT Services');

  const categories = [
    'IT Services',
    'BPO',
    'Creative & Design',
    'Digital Marketing',
    'Writing & Content',
    'Engineering & CAD',
    'Legal',
    'Education',
    'Financial',
    'Real Estate',

  ];

  const services = {
    'IT Services': [
      {
        name: 'Software Development',
        description: 'Custom software solutions tailored to your business needs',
        features: ['Agile methodology', 'Full-stack development', 'Cloud integration']
      },
      {
        name: 'Cybersecurity',
        description: 'Protect your digital assets with our advanced security solutions',
        features: ['Threat detection', 'Penetration testing', '24/7 monitoring']
      },
      {
        name: 'AI & Machine Learning',
        description: 'Harness the power of AI to drive business growth',
        features: ['Predictive analytics', 'Natural language processing', 'Computer vision']
      }
    ],
    'BPO': [
      {
        name: 'Customer Support',
        description: 'Elevate your customer experience with our support services',
        features: ['Multilingual support', 'Omnichannel solutions', 'CRM integration']
      },
      {
        name: 'Data Processing',
        description: 'Efficient and accurate data management services',
        features: ['Data entry', 'Data cleansing', 'Data analysis']
      },
      {
        name: 'Human Resources Management',
        description: 'Streamline your HR processes with our comprehensive services',
        features: ['Recruitment support', 'Payroll processing', 'Performance management']
      }
    ],
    'Creative & Design': [
      {
        name: 'UI/UX Design',
        description: 'Create intuitive and engaging user experiences',
        features: ['User research', 'Wireframing', 'Prototyping']
      },
      {
        name: 'Graphic Design',
        description: 'Visually stunning designs to enhance your brand',
        features: ['Logo design', 'Marketing collateral', 'Infographics']
      },
      {
        name: 'Video Production',
        description: 'Compelling video content to engage your audience',
        features: ['Scriptwriting', 'Animation', 'Post-production editing']
      }
    ],
    'Digital Marketing': [
      {
        name: 'SEO Services',
        description: 'Boost your online visibility and organic traffic',
        features: ['Keyword research', 'On-page optimization', 'Link building']
      },
      {
        name: 'Social Media Marketing',
        description: 'Engage your audience across social platforms',
        features: ['Content creation', 'Community management', 'Paid advertising']
      },
      {
        name: 'Email Marketing',
        description: 'Drive conversions with targeted email campaigns',
        features: ['List management', 'Campaign design', 'Performance analytics']
      }
    ],
    'Writing & Content': [
      {
        name: 'Content Writing',
        description: 'Compelling content that resonates with your audience',
        features: ['Blog posts', 'Whitepapers', 'Case studies']
      },
      {
        name: 'Technical Writing',
        description: 'Clear and concise technical documentation',
        features: ['User manuals', 'API documentation', 'Process guides']
      },
      {
        name: 'Copywriting',
        description: 'Persuasive copy that drives action',
        features: ['Website copy', 'Ad copy', 'Product descriptions']
      }
    ],
    'Engineering & CAD': [
      {
        name: 'Mechanical Engineering',
        description: 'Expert mechanical design and analysis services',
        features: ['3D modeling', 'FEA analysis', 'Product prototyping']
      },
      {
        name: 'Electrical Engineering',
        description: 'Innovative electrical system design solutions',
        features: ['Circuit design', 'PCB layout', 'Power systems']
      },
      {
        name: 'CAD Services',
        description: 'Precision CAD drafting and modeling',
        features: ['2D drafting', '3D modeling', 'BIM services']
      }
    ],

    'Legal': [
      {
        name: 'Legal Research',
        description: 'Thorough legal research and analysis',
        features: ['Case law research', 'Statutory analysis', 'Legal memoranda']
      },
      {
        name: 'Contract Management',
        description: 'Comprehensive contract lifecycle management',
        features: ['Contract drafting', 'Review and negotiation', 'Compliance monitoring']
      },
      {
        name: 'Intellectual Property',
        description: 'Protect and manage your intellectual property',
        features: ['Patent searches', 'Trademark filing', 'Copyright registration']
      }
    ],
    'Education': [
      {
        name: 'E-learning Development',
        description: 'Create engaging online learning experiences',
        features: ['Course design', 'Interactive content', 'LMS integration']
      },
      {
        name: 'Tutoring Services',
        description: 'Expert tutoring across various subjects',
        features: ['One-on-one sessions', 'Group classes', 'Exam preparation']
      },
      {
        name: 'Educational Content Creation',
        description: 'Develop impactful educational materials',
        features: ['Textbook writing', 'Educational videos', 'Assessment creation']
      }
    ],
    'Financial': [
      {
        name: 'Bookkeeping',
        description: 'Accurate and timely bookkeeping services',
        features: ['Transaction recording', 'Bank reconciliation', 'Financial reporting']
      },
      {
        name: 'Financial Analysis',
        description: 'In-depth financial analysis and reporting',
        features: ['Ratio analysis', 'Forecasting', 'Budgeting support']
      },
      {
        name: 'Tax Preparation',
        description: 'Comprehensive tax preparation and planning',
        features: ['Individual taxes', 'Corporate taxes', 'Tax strategy']
      }
    ],
    'Real Estate': [
      {
        name: 'Property Management',
        description: 'Efficient management of your real estate assets',
        features: ['Tenant screening', 'Maintenance coordination', 'Rent collection']
      },
      {
        name: 'Real Estate Marketing',
        description: 'Effective marketing strategies for properties',
        features: ['Listing optimization', 'Virtual tours', 'Social media marketing']
      },
      {
        name: 'Real Estate Analysis',
        description: 'Thorough analysis of real estate investments',
        features: ['Market research', 'Investment analysis', 'Property valuation']
      }
    ],

  };

  return (
    <div className="bg-gradient-to-b from-indigo-100 to-white py-16 px-4 pt-28 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 text-center mb-6 md:mb-8 px-4">
          Premium Outsourcing Services
        </h2>
        <p className="text-lg md:text-xl text-gray-600 text-center mb-8 md:mb-12 max-w-3xl mx-auto px-4">
          Elevate your business with our comprehensive range of professional outsourcing solutions.
          From cutting-edge IT services to creative design, we've got you covered.
        </p>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <CategoryButton
              key={category}
              name={category}
              isActive={activeCategory === category}
              onClick={() => setActiveCategory(category)}
            />
          ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services[activeCategory as keyof typeof services]?.map((service, index) => (
            <ServiceCard key={index} {...service} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default PremiumOutsourcingServicesComponent;