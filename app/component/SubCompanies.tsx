import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const SubCompanies = () => {
  const companies = [
    {
      name: "AscendMind United",
      description: "Your Trusted Education Consultancy, Powered by Moryn Network.",
      backgroundColor: "bg-gradient-to-br from-blue-600 to-blue-800",
      logo: "/amu.webp",
      link: "https://www.ascendmindunited.com/",
      pattern: "pattern1"
    },
    {
      name: "Scene Blend",
      description: "Creative storytelling & digital experiences division",
      backgroundColor: "bg-gradient-to-br from-red-600 to-red-800",
      logo: "/sblogo.jpeg",
      link: "https://www.sceneblend.com/",
      pattern: "pattern2"
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-xs uppercase tracking-wider font-medium text-indigo-600 bg-indigo-50 px-4 py-2 rounded-full mb-4">
            Our Ecosystem
          </span>
          <h2 className="text-3xl md:text-4xl font-light text-gray-900 mb-3">
            Strategic <span className="font-medium text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-blue-500">Divisions</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Specialized entities working in synergy under the Moryn Network umbrella
          </p>
        </div>

        {/* Companies Grid */}
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {companies.map((company) => (
            <div 
              key={company.name}
              className={`group relative overflow-hidden rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500 ${company.backgroundColor}`}
            >
              {/* Decorative elements */}
              <div className="absolute inset-0 opacity-10">
                {company.pattern === "pattern1" ? (
                  <div className="absolute inset-0 bg-[url('/pattern-dots.svg')] bg-[length:40px_40px]"></div>
                ) : (
                  <div className="absolute inset-0 bg-[url('/pattern-grid.svg')] bg-[length:40px_40px]"></div>
                )}
              </div>
              
              {/* Content */}
              <div className="relative h-full flex flex-col p-8 lg:p-10">
                <div className="flex flex-col md:flex-row gap-8 items-start">
                  {/* Logo Container */}
                  <div className="relative w-24 h-24 rounded-xl bg-black/20 backdrop-blur-sm border border-white/10 flex items-center justify-center p-4">
                    <Image
                      src={company.logo}
                      alt={`${company.name} logo`}
                      width={96}
                      height={96}
                      className={`object-contain w-full h-full ${
                        company.name === "AscendMind United" ? "brightness-0 invert" : ""
                      }`}
                    />
                  </div>

                  {/* Text Content */}
                  <div className="flex-1 space-y-4">
                    <h3 className="text-2xl lg:text-3xl font-bold text-white">{company.name}</h3>
                    <p className="text-white/90 leading-relaxed">{company.description}</p>
                    
                    <Link
                      href={company.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-sm font-medium text-white/90 hover:text-white transition-colors mt-6"
                    >
                      Explore Division
                      <ArrowUpRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                    </Link>
                  </div>
                </div>

                {/* Floating elements */}
                <div className="absolute -right-10 -bottom-10 w-40 h-40 rounded-full bg-white/5 backdrop-blur-sm group-hover:scale-110 transition-transform duration-700"></div>
                <div className="absolute -left-5 -top-5 w-20 h-20 rounded-full bg-white/5 backdrop-blur-sm group-hover:scale-125 transition-transform duration-700"></div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        {/* <div className="mt-16 text-center">
          <Link
            href="/about"
            className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 transition-colors"
          >
            Learn About Our Network
            <ArrowUpRight className="ml-2 w-5 h-5" />
          </Link>
        </div> */}
      </div>
    </section>
  );
};

export default SubCompanies;