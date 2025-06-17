import React from "react";

const DirectorsSection = () => {
  const directors = [
    {
      name: "Gaurav Ameta",
      role: "Founder & CEO",
      background:
        "Gaurav Ameta is the driving force behind Moryn Network, a forward-thinking outsourcing partner that empowers businesses to scale smarter. With years of experience in global operations and service delivery, he has built a company that combines strategic talent sourcing with process innovation to deliver real value for clients worldwide.",
      highlight:
        "His mission is to make high-quality offshore support accessible to growing companies without compromising on standards or communication clarity.",
    },
    {
      name: "Nick Ameta",
      role: "Co-founder & COO",
      background:
        "Nick Ameta brings a strategic mindset and operational excellence to Moryn Network. As Co-founder and COO, he focuses on aligning business goals with technological advancements, ensuring seamless workflows, optimized team structures, and sustainable growth for both internal operations and client projects.",
      highlight:
        "He believes in building systems where human potential meets automation, enabling teams and clients to achieve more with less friction.",
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 md:mb-16">
          <span className="inline-block text-xs uppercase tracking-wider font-medium text-indigo-600 bg-indigo-50 px-4 py-2 rounded-full mb-4">
            Our Leadership
          </span>
          <h2 className="text-3xl md:text-4xl font-light text-gray-900 mb-3">
            Meet the{" "}
            <span className="font-medium text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-blue-500">
              Visionaries
            </span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            The brilliant minds driving our company forward
          </p>
        </div>

        {/* Directors Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {directors.map((director, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300"
            >
              <div className="flex flex-col h-full justify-between">
                <div>
                  <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-1">
                    {director.name}
                  </h3>
                  <p className="text-indigo-600 font-medium text-sm mb-4 uppercase tracking-wider">
                    {director.role}
                  </p>
                  <div className="w-12 h-0.5 bg-indigo-100 mb-4"></div>
                </div>

                <div className="space-y-4">
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {director.background}
                  </p>
                  <p className="text-gray-800 font-medium text-sm leading-relaxed">
                    {director.highlight}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DirectorsSection;