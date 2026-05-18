'use client'
import React from 'react';
import { motion } from 'framer-motion';
import { 
  Compass, 
  Globe, 
  MapPin, 
  Clock,
  ChevronRight,
  GraduationCap,
  Briefcase,
  FileText,
  Plane,
  UserCheck,
  BookOpen,
  Heart,
  Target
} from 'lucide-react';

const StudentPathwaysPage = () => {
  const destinations = [
    {
      country: "United Kingdom",
      description: "Discover globally respected universities, industry-focused education, and diverse academic environments designed to support international student success.",
      icon: "🇬🇧",
      features: ["Russell Group universities", "2-year Graduate Route", "World-leading research"]
    },
    {
      country: "Canada",
      description: "Explore student-friendly academic pathways, research-driven institutions, and long-term global career opportunities.",
      icon: "🇨🇦",
      features: ["PGWP up to 3 years", "Affordable tuition", "Express Entry pathways"]
    },
    {
      country: "Australia",
      description: "Access internationally recognized education systems, modern learning environments, and strong post-study opportunities.",
      icon: "🇦🇺",
      features: ["Temporary Graduate Visa", "Group of Eight universities", "High employability"]
    },
    {
      country: "Europe",
      description: "Explore innovative academic programs, affordable education pathways, and multicultural learning experiences across Europe.",
      icon: "🇪🇺",
      features: ["Low/no tuition fees", "Schengen travel access", "English-taught programs"]
    },
    {
      country: "UAE / Dubai",
      description: "Experience modern international education hubs offering globally connected academic and professional environments.",
      icon: "🇦🇪",
      features: ["Tax-free career options", "Branch campuses", "Strategic location"]
    }
  ];

  const academicPathways = [
    "Business & Management",
    "Computer Science & Technology",
    "Healthcare & Life Sciences",
    "Engineering",
    "Creative Arts & Design",
    "Hospitality & Tourism",
    "Finance & Economics",
    "International Management"
  ];

  const journeySteps = [
    { 
      step: "01", 
      title: "Personalized Consultation", 
      description: "Understanding academic goals, preferences, and long-term career aspirations.",
      icon: UserCheck
    },
    { 
      step: "02", 
      title: "Academic Planning", 
      description: "Identifying suitable countries, universities, and programs based on the student profile.",
      icon: Target
    },
    { 
      step: "03", 
      title: "Application Support", 
      description: "Structured guidance for university applications, documentation, and submission processes.",
      icon: FileText
    },
    { 
      step: "04", 
      title: "Documentation Assistance", 
      description: "Support with academic records, SOP guidance, and required documentation preparation.",
      icon: BookOpen
    },
    { 
      step: "05", 
      title: "Visa Guidance", 
      description: "Professional assistance to help students navigate visa preparation and application processes.",
      icon: Plane
    },
    { 
      step: "06", 
      title: "Pre-Departure Support", 
      description: "Helping students prepare confidently for their international academic journey.",
      icon: Heart
    }
  ];

  return (
    <div className="bg-gradient-to-b from-white to-gray-50 min-h-screen">
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 rounded-full text-blue-600 text-xs font-medium uppercase tracking-wider mb-6">
              <Compass className="w-3 h-3" />
              Global Opportunities
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-light text-gray-900 mb-4">
              Student{' '}
              <span className="font-medium text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-blue-500">
                Pathways
              </span>
            </h1>
            <p className="text-gray-500 text-base md:text-lg max-w-2xl mx-auto">
              Guiding Students Toward Global Academic Opportunities
            </p>
          </motion.div>
        </div>
      </section>

      {/* Introduction Section */}
      <section className="px-4 pb-16">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white border border-gray-200 rounded-2xl p-8 md:p-10 shadow-sm"
          >
            <p className="text-gray-700 leading-relaxed mb-4">
              Every student's academic journey is unique. At MORYN ANETWORK, we help students explore international education pathways aligned with their ambitions, strengths, and long-term career goals.
            </p>
            <p className="text-gray-700 leading-relaxed mb-4">
              Our approach focuses on clarity, structured guidance, and informed decision-making helping students navigate global opportunities with confidence and direction.
            </p>
            <p className="text-gray-700 leading-relaxed">
              Whether you are planning undergraduate studies, postgraduate education, or specialized academic programs abroad, MORYN provides personalized support throughout every stage of the journey.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Global Academic Destinations */}
      <section className="px-4 pb-20">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-light text-gray-800 mb-3">
              Explore Global{' '}
              <span className="font-medium text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-blue-500">
                Academic Destinations
              </span>
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto">
              Discover world-class education opportunities across five key regions
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5">
            {destinations.map((destination, index) => (
              <motion.div
                key={destination.country}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.05 * index }}
                className="group bg-white border border-gray-200 rounded-2xl p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 hover:border-blue-300"
              >
                <span className="text-4xl mb-3 block">{destination.icon}</span>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{destination.country}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{destination.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Academic Pathways */}
      <section className="px-4 pb-20">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-light text-gray-800 mb-3">
              Academic{' '}
              <span className="font-medium text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-blue-500">
                Pathways
              </span>
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto">
              MORYN supports students across multiple academic disciplines and career-focused programs
            </p>
          </motion.div>

          <div className="bg-gradient-to-r from-blue-50 to-white border border-blue-200 rounded-2xl p-8 md:p-10">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {academicPathways.map((pathway, index) => (
                <motion.div
                  key={pathway}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: 0.03 * index }}
                  className="flex items-center gap-3"
                >
                  <div className="w-2 h-2 rounded-full bg-blue-400"></div>
                  <span className="text-gray-700 text-sm md:text-base">{pathway}</span>
                </motion.div>
              ))}
            </div>
            <p className="text-gray-500 text-sm mt-8 pt-6 border-t border-blue-100 italic">
              Our guidance helps students identify academic pathways aligned with future industry trends and global opportunities.
            </p>
          </div>
        </div>
      </section>

      {/* Student Journey Process */}
      <section className="px-4 pb-20">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-light text-gray-800 mb-3">
              Student{' '}
              <span className="font-medium text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-blue-500">
                Journey Process
              </span>
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto">
              Structured guidance from consultation to departure
            </p>
          </motion.div>

          <div className="relative">
            {/* Desktop Timeline Line */}
            <div className="hidden lg:block absolute top-16 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-blue-200 to-transparent"></div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {journeySteps.map((step, idx) => {
                const Icon = step.icon;
                return (
                  <motion.div
                    key={step.step}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.05 * idx }}
                    className="group relative"
                  >
                    <div className="bg-white border border-gray-200 rounded-2xl p-6 text-center hover:shadow-lg transition-all duration-300 hover:-translate-y-1 hover:border-blue-300 h-full">
                      <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-blue-100 border border-blue-200 flex items-center justify-center group-hover:bg-blue-500 group-hover:border-blue-500 transition-colors">
                        <Icon className="w-6 h-6 text-blue-600 group-hover:text-white transition-colors" />
                      </div>
                      <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-blue-600 text-white text-xs font-bold rounded-full w-8 h-8 flex items-center justify-center shadow-md">
                        {step.step}
                      </div>
                      <h3 className="text-lg font-semibold text-gray-800 mb-2 mt-2">{step.title}</h3>
                      <p className="text-gray-500 text-sm leading-relaxed">{step.description}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Closing Section - Future Built Through Informed Guidance */}
      <section className="px-4 pb-24">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute -top-4 -left-4 text-6xl text-blue-100 font-serif">“</div>
            <div className="absolute -bottom-4 -right-4 text-6xl text-blue-100 font-serif flex justify-end">”</div>
            <div className="bg-gradient-to-r from-blue-50 to-transparent rounded-2xl p-8 md:p-10 text-center">
              <h2 className="text-2xl md:text-3xl font-light text-gray-800 mb-4">
                A Future Built Through{' '}
                <span className="font-medium text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-blue-500">
                  Informed Guidance
                </span>
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                At MORYN, we believe international education is more than studying abroad — it is about building perspective, opportunity, and long-term global growth.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Our mission is to help students make informed academic decisions through structured guidance, personalized support, and a globally focused approach.
              </p>
              <div className="mt-8 flex justify-center gap-2">
                <div className="w-12 h-0.5 bg-blue-300 rounded-full"></div>
                <div className="w-3 h-0.5 bg-blue-500 rounded-full"></div>
                <div className="w-12 h-0.5 bg-blue-300 rounded-full"></div>
              </div>
              <a 
                href="/contact"
                className="inline-flex items-center gap-2 mt-8 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition-all duration-300 shadow-md hover:shadow-lg"
              >
                Begin Your Journey
                <ChevronRight className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default StudentPathwaysPage;