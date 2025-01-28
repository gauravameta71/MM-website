import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const SubCompanies = () => {
  const companies = [
    {
      name: "AscendMind United",
      description: "AscendMind United: Your Trusted Education Consultancy, Powered by Moryn Network.",
      backgroundColor: "bg-blue-600",
      logo: "/amu.webp",
      link: "https://www.ascendmindunited.com/",
    },
    {
      name: "Scene Blend",
      description:
        "Scene Blend: A creative division of Moryn Network Pvt. Ltd.",
      backgroundColor: "bg-red-600",
      logo: "/sblogo.jpeg",
      link: "https://www.scendblend.com/",
    },
  ];

  return (
    <div className="px-4 py-16 mx-auto max-w-6xl">
      <div className="space-y-12">
        <div className="text-center space-y-4">
          <div className="flex justify-center items-center mb-6">
          <span className="text-xs uppercase tracking-wider font-medium text-gray-900 bg-gray-100 px-4 py-2 rounded-full">
          Our Divisions
          </span>
          </div>

          <p className="text-gray-600 max-w-2xl mx-auto">
            Explore the ventures that help us innovate and grow under the
            Mindmosaic umbrella.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {companies.map((company) => (
            <div
              key={company.name}
              className="group relative overflow-hidden rounded-2xl shadow-lg transition-all duration-300 hover:shadow-xl"
            >
              <div className={`absolute inset-0 ${company.backgroundColor}`} />

              <div className="relative p-8 h-full flex flex-col text-white">
                <div className="flex items-start space-x-6">
                  <div className="flex-shrink-0 bg-black p-3 rounded-lg w-24 h-24 flex items-center justify-center">
                    <Image
                      src={company.logo}
                      alt={`${company.name} logo`}
                      width={72}
                      height={72}
                      className={`object-contain w-full h-full ${
                        company.name === "AscendMind United"
                          ? "brightness-0 invert"
                          : ""
                      }`}
                    />
                  </div>

                  <div className="space-y-4">
                    <h3 className="text-2xl font-semibold">{company.name}</h3>
                    <p className="opacity-90">{company.description}</p>

                    <Link
                      href={company.link}
                      className="inline-flex items-center text-sm font-medium opacity-90 hover:opacity-100 transition-opacity"
                    >
                      Learn More
                      <ArrowUpRight className="ml-1 w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SubCompanies;
