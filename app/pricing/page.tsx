import React from 'react';
import { Check, ArrowRight, Briefcase, Rocket, Building2, Globe } from 'lucide-react';
import Link from 'next/link';
import CalendarPop from '../component/CalenderPop';
import CalendarPopUpButton from '../component/CalendarPopupButton'

interface PricingCardProps {
  title: string;
  price: string;
  description: string;
  features: string[];
  ctaText: string;
  icon: React.ReactNode;
  isPopular?: boolean;
}

const PricingCard: React.FC<PricingCardProps> = ({
  title,
  price,
  description,
  features,
  ctaText,
  icon,
  isPopular = false
}) => {
  return (
    <div className={`relative bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 ${isPopular ? 'ring-2 ring-blue-500 ring-opacity-50' : ''}`}>
      {isPopular && (
        <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
          <span className="bg-blue-500 text-white px-4 py-1 rounded-full text-sm font-medium">
            Most Popular
          </span>
        </div>
      )}
      
      <div className="p-8">
        <div className="flex items-center mb-4">
          <div className="p-2 bg-blue-100 rounded-lg mr-3">
            {icon}
          </div>
          <h3 className="text-xl font-bold text-gray-900">{title}</h3>
        </div>
        
        <div className="mb-4">
          <span className="text-3xl font-bold text-gray-900">{price}</span>
          <span className="text-gray-600 ml-1">/month</span>
        </div>
        
        <p className="text-gray-600 mb-6 text-sm leading-relaxed">{description}</p>
        
        <ul className="space-y-3 mb-8">
          {features.map((feature, index) => (
            <li key={index} className="flex items-start">
              <Check className="h-5 w-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
              <span className="text-gray-700 text-sm">{feature}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

const PricingSection: React.FC = () => {
  const pricingPlans = [
    {
      title: "Essential Services",
      price: "From $1,800",
      description: "Perfect for startups and small businesses looking to outsource core operations",
      features: [
        "Virtual Assistant Services",
        "Customer Support (Email/Chat)",
        "Data Entry & Research",
        "Social Media Management",
        "Basic Graphic Design",
        "Project Management Tools",
        "Weekly Progress Reports"
      ],
      ctaText: "Start Essential Plan",
      icon: <Briefcase className="h-6 w-6 text-blue-600" />
    },
    {
      title: "Growth Package",
      price: "From $3,200",
      description: "Comprehensive solution for growing companies ready to scale operations",
      features: [
        "Everything in Essential",
        "Content Creation & Marketing",
        "SEO & Digital Marketing",
        "Lead Generation Services",
        "E-commerce Management",
        "Advanced Analytics & Reporting",
        "Dedicated Account Manager",
        "24/7 Priority Support"
      ],
      ctaText: "Choose Growth Package",
      icon: <Rocket className="h-6 w-6 text-blue-600" />,
      isPopular: true
    },
    {
      title: "Enterprise Solution",
      price: "From $5,500",
      description: "Full-scale outsourcing for established businesses and enterprises",
      features: [
        "Everything in Growth Package",
        "Custom Software Development",
        "IT Support & Infrastructure",
        "Finance & Accounting Services",
        "HR & Recruitment Support",
        "Business Process Automation",
        "Compliance & Risk Management",
        "Dedicated Team & Manager"
      ],
      ctaText: "Get Enterprise Solution",
      icon: <Building2 className="h-6 w-6 text-blue-600" />
    }
  ];

  return (
    <section className="py-16 px-4 sm:px-6 mt-10 lg:px-8 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Transparent, Scalable Pricing
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            From single hires to full teams - choose the plan that fits, or let us build your custom squad.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 mb-12">
          {/* Essential Services Card */}
          <div className="relative bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
            <div className="p-8">
              <div className="flex items-center mb-4">
                <div className="p-2 bg-blue-100 rounded-lg mr-3">
                  <Briefcase className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">Essential Services</h3>
              </div>
              
              <div className="mb-4">
                <span className="text-3xl font-bold text-gray-900">From $1,800</span>
                <span className="text-gray-600 ml-1">/month</span>
              </div>
              
              <p className="text-gray-600 mb-6 text-sm leading-relaxed">
                Perfect for startups and small businesses looking to outsource core operations
              </p>
              
              <ul className="space-y-3 mb-8">
                {[
                  "Virtual Assistant Services",
                  "Customer Support (Email/Chat)",
                  "Data Entry & Research",
                  "Social Media Management",
                  "Basic Graphic Design",
                  "Project Management Tools",
                  "Weekly Progress Reports"
                ].map((feature, index) => (
                  <li key={index} className="flex items-start">
                    <Check className="h-5 w-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700 text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
              
              <Link 
                href="/contact?plan=essential" 
                className="w-full py-3 px-6 rounded-lg font-medium transition-all duration-200 flex items-center justify-center group bg-gray-100 hover:bg-gray-200 text-gray-900 hover:text-gray-800"
              >
                Start Essential Plan
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>

          {/* Growth Package Card */}
          <div className="relative bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 ring-2 ring-blue-500 ring-opacity-50">
            <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
              <span className="bg-blue-500 text-white px-4 py-1 rounded-full text-sm font-medium">
                Most Popular
              </span>
            </div>
            
            <div className="p-8">
              <div className="flex items-center mb-4">
                <div className="p-2 bg-blue-100 rounded-lg mr-3">
                  <Rocket className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">Growth Package</h3>
              </div>
              
              <div className="mb-4">
                <span className="text-3xl font-bold text-gray-900">From $3,200</span>
                <span className="text-gray-600 ml-1">/month</span>
              </div>
              
              <p className="text-gray-600 mb-6 text-sm leading-relaxed">
                Comprehensive solution for growing companies ready to scale operations
              </p>
              
              <ul className="space-y-3 mb-8">
                {[
                  "Everything in Essential",
                  "Content Creation & Marketing",
                  "SEO & Digital Marketing",
                  "Lead Generation Services",
                  "E-commerce Management",
                  "Advanced Analytics & Reporting",
                  "Dedicated Account Manager",
                  "24/7 Priority Support"
                ].map((feature, index) => (
                  <li key={index} className="flex items-start">
                    <Check className="h-5 w-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700 text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
              
              <Link 
                href="/contact?plan=growth" 
                className="w-full py-3 px-6 rounded-lg font-medium transition-all duration-200 flex items-center justify-center group bg-blue-600 hover:bg-blue-700 text-white shadow-lg hover:shadow-xl"
              >
                Choose Growth Package
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>

          {/* Enterprise Solution Card */}
          <div className="relative bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
            <div className="p-8">
              <div className="flex items-center mb-4">
                <div className="p-2 bg-blue-100 rounded-lg mr-3">
                  <Building2 className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">Enterprise Solution</h3>
              </div>
              
              <div className="mb-4">
                <span className="text-3xl font-bold text-gray-900">From $5,500</span>
                <span className="text-gray-600 ml-1">/month</span>
              </div>
              
              <p className="text-gray-600 mb-6 text-sm leading-relaxed">
                Full-scale outsourcing for established businesses and enterprises
              </p>
              
              <ul className="space-y-3 mb-8">
                {[
                  "Everything in Growth Package",
                  "Custom Software Development",
                  "IT Support & Infrastructure",
                  "Finance & Accounting Services",
                  "HR & Recruitment Support",
                  "Business Process Automation",
                  "Compliance & Risk Management",
                  "Dedicated Team & Manager"
                ].map((feature, index) => (
                  <li key={index} className="flex items-start">
                    <Check className="h-5 w-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700 text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
              
              <CalendarPop
                label="Get Enterprise Solution"
                url="https://calendar.app.google/KVdRip45jVDFR5bG7"
               
               
              />
            </div>
          </div>
        </div>

        {/* Add-on Services */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-12">
          <div className="text-center mb-8">
            <Globe className="h-12 w-12 text-blue-600 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Additional Services</h3>
            <p className="text-gray-600">Enhance any package with our specialized services</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center p-4 rounded-lg bg-gray-50">
              <h4 className="font-semibold text-gray-900 mb-2">Web Development</h4>
              <p className="text-sm text-gray-600">From $800/month</p>
            </div>
            <div className="text-center p-4 rounded-lg bg-gray-50">
              <h4 className="font-semibold text-gray-900 mb-2">Mobile App Development</h4>
              <p className="text-sm text-gray-600">From $1,200/month</p>
            </div>
            <div className="text-center p-4 rounded-lg bg-gray-50">
              <h4 className="font-semibold text-gray-900 mb-2">Video Production</h4>
              <p className="text-sm text-gray-600">From $600/month</p>
            </div>
            <div className="text-center p-4 rounded-lg bg-gray-50">
              <h4 className="font-semibold text-gray-900 mb-2">Translation Services</h4>
              <p className="text-sm text-gray-600">From $400/month</p>
            </div>
          </div>
        </div>

        {/* Currency Note */}
        <div className="text-center mb-12">
          <p className="text-sm text-gray-500 italic">
            *Pricing in USD. Custom quotes available for UK, EU, and Asia-Pacific clients.
          </p>
        </div>

        {/* Custom CTA */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl shadow-xl p-8 sm:p-12 text-center text-white">
          <h3 className="text-2xl sm:text-3xl font-bold mb-4">
            Need a Custom Solution?
          </h3>
          <p className="text-blue-100 mb-8 text-lg max-w-2xl mx-auto">
            Every business is unique. Let's discuss your specific requirements and create a tailored outsourcing solution that perfectly matches your needs and budget.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link href="/quote-request-form">
              <button className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-[13px] rounded-full font-semibold text-lg transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 flex items-center group">
                Request Custom Quote
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </Link>
            <CalendarPopUpButton
              label="Schedule Your Free Strategy Call"
              url="https://calendar.google.com/calendar/appointments/schedules/AcZssZ1lM4qIaPYddnswrdSRz7bGH9od-q47m_Gt2MO5h6AauhovWnc0bL3LLCzj1J1Sg31QU8QzGn0k?gv=true"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default PricingSection;