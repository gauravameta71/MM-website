import React from "react";


const DirectorsSection = () => {
  const directors = [
    {
      name: "Gaurav Ameta",
      role: "Founder & CEO",
      background:
        "With a strong foundation in Computer Science and Engineering, Gaurav brings technical expertise and visionary leadership to the company. His background enables him to drive innovation and technological advancement in our solutions.",
      imageUrl:"/d1.jpg",
    },
    {
      name: "Nick Ameta",
      role: "Co-founder & COO",
      background:
        "Specializing in Hospitality Management and CRM, Nick brings valuable expertise in customer relations and service excellence. His background ensures our solutions meet the highest standards of user experience and customer satisfaction.",
      imageUrl:
        "/d2.png",
    },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <div className="text-center mb-10">
        <div className="flex justify-center mb-3">
       
        </div>
        <div className="flex justify-center items-center">
        <span className="text-xs uppercase tracking-wider font-medium text-gray-900 bg-gray-100 px-4 py-2 rounded-full">
            Our Leadership
          </span>
          
        </div>
        <p className="text-gray-600 text-md mt-2">Meet the visionaries behind our success</p>

      </div>

      <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
        {directors.map((director, index) => (
          <div
            key={index}
            className="bg-white rounded-xl shadow-md p-5 transform transition-all duration-300 hover:shadow-lg hover:-translate-y-1 border border-gray-100"
          >
            <div className="flex flex-col items-center">
              <div className="relative w-32 h-32 rounded-full overflow-hidden mb-4 border-2 border-blue-100 shadow-sm">
                <img
                  src={director.imageUrl}
                  alt={director.name}
                  className="object-cover w-full h-full"
                />
              </div>
              <div className="text-center">
                <h3 className="text-xl font-bold text-gray-900 mb-1">
                  {director.name}
                </h3>
                <p className="text-blue-600 font-medium text-sm mb-3 uppercase tracking-wider">
                  {director.role}
                </p>
                <div className="h-px w-12 bg-blue-200 mx-auto mb-3"></div>
                <p className="text-gray-600 text-sm leading-relaxed max-w-sm">
                  {director.background}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DirectorsSection;
