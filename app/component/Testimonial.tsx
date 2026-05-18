"use client";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

type TestimonialCardProps = {
  review: string;
  name: string;
  role: string;
  university?: string;
};

const testimonials: TestimonialCardProps[] = [
  {
    review: "The dissertation mentorship I received was structured and professional. My mentor provided clear guidance on methodology and literature review, helping me submit with confidence. Highly recommended for Master's students.",
    name: "Sarah Johnson",
    role: "MSc International Business",
    university: "University of Manchester"
  },
  {
    review: "As an international student, I was struggling with UK academic writing standards. Academic Assist™ gave me the structured support I needed. My assignments improved significantly within weeks.",
    name: "Wei Chen",
    role: "BA Economics",
    university: "University of Birmingham"
  },
  {
    review: "The Coursework Advance™ support helped me manage multiple deadlines across demanding modules. Clear, professional guidance that respected my academic independence while providing essential structure.",
    name: "Aisha Patel",
    role: "MBA Candidate",
    university: "Warwick Business School"
  },
  {
    review: "Research Elite™ provided exceptional consultancy for my publication preparation. The team understood journal requirements and helped refine my manuscript without compromising my original work.",
    name: "Dr. James O'Connor",
    role: "PhD Researcher",
    university: "University of Edinburgh"
  },
  {
    review: "From admissions guidance to dissertation support, MORYN ANETWORK has been a trusted partner throughout my academic journey. Professional, transparent, and genuinely supportive.",
    name: "Maria Garcia",
    role: "LLM Graduate",
    university: "London School of Economics"
  },
];

const Testimonial: React.FC = () => {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState<"left" | "right">("right");

  useEffect(() => {
    const interval = setInterval(() => {
      setDirection("right");
      setIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const nextTestimonial = () => {
    setDirection("right");
    setIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setDirection("left");
    setIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="py-14 bg-gradient-to-b from-white to-gray-50 overflow-hidden">
      <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <div className="flex flex-col items-center">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-xs uppercase tracking-wider font-medium text-blue-600 bg-blue-50 px-4 py-2 rounded-full"
          >
            Student Success Stories
          </motion.span>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-center mt-8"
          >
            <h2 className="text-3xl font-light text-gray-900 sm:text-4xl">
              Trusted by <span className="font-medium text-blue-600">students worldwide</span>
            </h2>
            <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
              Real experiences from students who found clarity and confidence in their academic journey
            </p>
          </motion.div>

          <div className="relative mt-12 w-full max-w-4xl">
            {/* Gradient background */}
            <div className="absolute -inset-x-4 inset-y-8 rounded-3xl bg-gradient-to-r from-blue-50 to-blue-50 opacity-70 blur-xl"></div>
            
            {/* Navigation arrows */}
            <button 
              onClick={prevTestimonial}
              className="absolute left-0 top-1/2 z-10 -translate-y-1/2 -translate-x-4 md:-translate-x-8 p-2 rounded-full bg-white shadow-md hover:bg-gray-50 transition-colors"
              aria-label="Previous testimonial"
            >
              <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            
            <button 
              onClick={nextTestimonial}
              className="absolute right-0 top-1/2 z-10 -translate-y-1/2 translate-x-4 md:translate-x-8 p-2 rounded-full bg-white shadow-md hover:bg-gray-50 transition-colors"
              aria-label="Next testimonial"
            >
              <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>

            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={index}
                custom={direction}
                initial={{ opacity: 0, x: direction === "right" ? 100 : -100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction === "right" ? -100 : 100 }}
                transition={{ duration: 0.5 }}
                className="relative"
              >
                <TestimonialCard {...testimonials[index]} />
              </motion.div>
            </AnimatePresence>

            {/* Dots indicator */}
            <div className="flex justify-center mt-8 space-x-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setDirection(i > index ? "right" : "left");
                    setIndex(i);
                  }}
                  className={`w-3 h-3 rounded-full transition-colors ${i === index ? 'bg-blue-600' : 'bg-gray-300'}`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const TestimonialCard: React.FC<TestimonialCardProps> = ({ review, name, role, university }) => {
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100">
      <div className="p-8 md:p-10">
        <div className="flex items-center mb-6">
          {[...Array(5)].map((_, i) => (
            <svg
              key={i}
              className="w-5 h-5 text-yellow-400"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
          ))}
        </div>
        
        <blockquote className="mb-8">
          <p className="text-lg leading-relaxed text-gray-700">"{review}"</p>
        </blockquote>
        
        <div className="flex items-center">
          <div className="ml-4">
            <p className="text-base font-semibold text-gray-900">{name}</p>
            <p className="text-sm text-gray-600">
              {role}{university && `, ${university}`}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Testimonial;