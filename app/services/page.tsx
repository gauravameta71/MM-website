'use client'
import React from 'react';
import { 
  GraduationCap, 
  FileText, 
  BookOpen, 
  Award, 
  ArrowRight, 
  CheckCircle,
  ChevronRight
} from 'lucide-react';
import { motion } from 'framer-motion';
import Link from 'next/link';

const ServiceGateway = () => {
  const serviceTiers = [
    {
      id: "academic-assist",
      name: "Academic Assist™",
      level: "Undergraduate",
      description: "Structured academic guidance for students developing confidence in UK university standards.",
      features: [
        "Assignment structuring support",
        "Referencing & citation guidance",
        "Formatting assistance",
        "Originality alignment review",
        "Topic refinement guidance",
        "Submission-readiness review"
      ],
      bestFor: "Bachelor students, first-time clients, international students adjusting to UK academics",
      icon: GraduationCap,
      gradient: "from-blue-50 to-blue-100",
      borderColor: "border-blue-200",
      textColor: "text-blue-700"
    },
    {
      id: "coursework-advance",
      name: "Coursework Advance™",
      level: "Master's & Professional",
      description: "Comprehensive support for demanding modules and deadline-driven academic work.",
      features: [
        "Coursework guidance",
        "Case study assistance",
        "Technical report structuring",
        "Presentation support",
        "Critical analysis guidance",
        "Multi-submission management"
      ],
      bestFor: "MBA, Nursing, IT, Engineering, Business students",
      icon: FileText,
      gradient: "from-indigo-50 to-indigo-100",
      borderColor: "border-indigo-200",
      textColor: "text-indigo-700"
    },
    {
      id: "dissertation-mentorship",
      name: "Dissertation Mentorship™",
      level: "Master's & Doctoral",
      description: "End-to-end thesis consultancy for serious postgraduate research.",
      features: [
        "Proposal structuring",
        "Literature review guidance",
        "Research methodology consultation",
        "Chapter-by-chapter mentorship",
        "Supervisor feedback integration",
        "Submission preparation support"
      ],
      bestFor: "Master's students, dissertation-heavy programs, long-term clients",
      icon: BookOpen,
      gradient: "from-sky-50 to-sky-100",
      borderColor: "border-sky-200",
      textColor: "text-sky-700"
    },
    {
      id: "research-elite",
      name: "Research Elite™",
      level: "PhD & Academic Professionals",
      description: "Advanced academic consulting for researchers and publication-track professionals.",
      features: [
        "Research framework consultation",
        "Publication preparation support",
        "Systematic review guidance",
        "Journal formatting assistance",
        "Advanced academic editing",
        "Publication-readiness review"
      ],
      bestFor: "PhD researchers, postgraduate students, academic professionals",
      icon: Award,
      gradient: "from-violet-50 to-violet-100",
      borderColor: "border-violet-200",
      textColor: "text-violet-700"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 via-white to-white">
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50/40 via-transparent to-transparent"></div>
        <div className="max-w-4xl mx-auto text-center relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block text-xs uppercase tracking-wider font-medium text-blue-600 bg-blue-50 px-4 py-2 rounded-full mb-6">
              Our Services
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-light text-gray-900 mb-6 leading-tight">
              Structured Academic{' '}
              <span className="font-medium text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-blue-500">
                Guidance
              </span>
            </h1>
            <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
              Professional mentorship across every stage of your academic journey from undergraduate foundation to PhD research.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Service Tiers - Vertical Flow (No Cards) */}
      <section className="px-4 sm:px-6 lg:px-8 pb-24">
        <div className="max-w-5xl mx-auto">
          {serviceTiers.map((tier, index) => (
            <motion.div
              key={tier.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`mb-16 last:mb-0 border-l-4 ${tier.borderColor} bg-gradient-to-r ${tier.gradient} rounded-r-2xl p-6 md:p-8`}
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
                {/* Left: Icon & Title */}
                <div className="flex-shrink-0 md:w-64">
                  <div className={`inline-flex items-center justify-center w-14 h-14 rounded-xl bg-white shadow-sm mb-4 ${tier.textColor}`}>
                    <tier.icon className="w-7 h-7 stroke-[1.5]" />
                  </div>
                  <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-1">
                    {tier.name}
                  </h2>
                  <p className={`text-sm font-medium uppercase tracking-wide ${tier.textColor}`}>
                    {tier.level}
                  </p>
                </div>

                {/* Right: Content */}
                <div className="flex-1 space-y-4">
                  <p className="text-gray-700 leading-relaxed">
                    {tier.description}
                  </p>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                    {tier.features.map((feature, idx) => (
                      <div key={idx} className="flex items-start gap-2">
                        <CheckCircle className={`w-4 h-4 ${tier.textColor} mt-0.5 flex-shrink-0`} />
                        <span className="text-sm text-gray-600">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-3">
                    <p className="text-sm text-gray-500 italic">
                      <span className="font-medium">Best for:</span> {tier.bestFor}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Additional Services Section */}
      <section className="px-4 sm:px-6 lg:px-8 pb-24">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-2xl md:text-3xl font-light text-gray-900 mb-3">
              Additional <span className="font-medium text-blue-600">Guidance Services</span>
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Complementary support to complete your academic journey
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                title: "University Admissions Guidance",
                description: "Structured support for international university applications, personal statements, and documentation preparation.",
                icon: GraduationCap
              },
              {
                title: "Visa & Scholarship Guidance",
                description: "Professional guidance on student visa requirements, scholarship applications, and financial aid opportunities.",
                icon: Award
              }
            ].map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow"
              >
                <div className="flex items-start gap-4">
                  <div className="p-2 bg-blue-50 rounded-lg text-blue-600">
                    <service.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">{service.title}</h3>
                    <p className="text-sm text-gray-600">{service.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-4 sm:px-6 lg:px-8 pb-24">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-8 md:p-12 text-center shadow-xl"
          >
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">
              Ready to Begin Your Academic Journey?
            </h2>
            <p className="text-blue-100 mb-8 max-w-lg mx-auto">
              Book a consultation to discuss your goals and find the right service tier for your needs.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white text-blue-700 font-semibold rounded-full hover:bg-gray-50 transition-all shadow-lg hover:shadow-xl"
            >
              Book Consultation
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default ServiceGateway;