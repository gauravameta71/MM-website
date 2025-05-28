import React from "react";


const DirectorsSection = () => {
  const directors = [
    {
      name: "Gaurav Ameta",
      role: "Founder & CEO",
      background: "I’m Gaurav Ameta, CEO & Founder of Moryn Network and SceneBlend Studio a creative tech ecosystem redefining how brands and ideas come alive through AI, automation, and cinematic storytelling.\n" +
"What I build isn’t just content it’s emotional infrastructure. I engineer digital experiences where synthetic media, virtual characters, and brand narratives blend into one seamless story engine. From AI-generated films to real-world campaigns, my work helps businesses scale attention, trust, and engagement in a noisy world.\n" +
"Rooted in innovation, I operate where creative intuition meets machine precision. Whether it's helping UK brands connect with local audiences or turning bold ideas into automated content pipelines, I design with purpose and scale with systems.\n",
imageUrl: "/d1.jpg",
    },
    {
      name: "Nick Ameta",
      role: "Co-founder & COO",
      background:
        "I’m Nick Ameta, a futurist entrepreneur architecting human centered ecosystems at the edge of AI, culture, and business transformation. As Co-founder of Moryn Network, I drive scalable solutions across industries from digital infrastructure to immersive brand experiences. My mission is to redefine how people, systems, and ideas connect in the age of intelligent disruption. He don’t follow trends he decodes them, humanize them, and turn them into exponential business models. I operate where technology meets human behavior building ventures that aren’t just profitable, but purposeful, adaptive, and globally relevant.",
        imageUrl: "/d2.png",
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
