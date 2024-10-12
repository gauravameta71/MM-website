import React from 'react';
import Image from 'next/image';

const MissionAndValues = () => {
  return (
    <div className="container mx-auto px-4 py-16 bg-gradient-to-b from-gray-50 to-white">
      <div className="text-center mb-8">
        <div className="flex justify-center items-center">
          <h2 className="text-xs sm:text-sm md:text-base lg:text-sm xl:text-sm text-white inline-block bg-black py-2 px-4 rounded-full">
            Why Choose Us?
          </h2>
        </div>
        <div className="flex flex-col md:flex-row items-center md:justify-center mb-12">
          <h1 className="text-3xl sm:text-4xl md:text-4xl font-bold text-gray-900 mt-4 text-center">
            Shaping the future of <span className="text-indigo-600">Digital Business</span>
          </h1>
        </div>
      </div>

      <div className="mb-16">
        <Image
          src="/mv1.jpg"
          alt="Vintage office worker at computer"
          width={1200}
          height={480}
          className="w-full h-80 object-cover rounded-2xl shadow-2xl"
          priority
        />
      </div>

      <div className="grid md:grid-cols-3 gap-10">
        {[
          {
            svg: (
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-16 h-16 text-indigo-600">
                <path fillRule="evenodd" d="M15.75 2.25H21a.75.75 0 01.75.75v5.25a.75.75 0 01-1.5 0V4.81L8.03 17.03a.75.75 0 01-1.06-1.06L19.19 3.75h-3.44a.75.75 0 010-1.5zm-10.5 4.5a1.5 1.5 0 00-1.5 1.5v10.5a1.5 1.5 0 001.5 1.5h10.5a1.5 1.5 0 001.5-1.5V10.5a.75.75 0 011.5 0v8.25a3 3 0 01-3 3H5.25a3 3 0 01-3-3V8.25a3 3 0 013-3h8.25a.75.75 0 010 1.5H5.25z" clipRule="evenodd" />
              </svg>
            ),
            title: 'Our Vision',
            content: 'To be the catalyst that revolutionizes business operations in the digital age, seamlessly blending cutting-edge technology with unparalleled human expertise.'
          },
          {
            svg: (
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-16 h-16 text-indigo-600">
                <path fillRule="evenodd" d="M9 4.5a.75.75 0 01.721.544l.813 2.846a3.75 3.75 0 002.576 2.576l2.846.813a.75.75 0 010 1.442l-2.846.813a3.75 3.75 0 00-2.576 2.576l-.813 2.846a.75.75 0 01-1.442 0l-.813-2.846a3.75 3.75 0 00-2.576-2.576l-2.846-.813a.75.75 0 010-1.442l2.846-.813A3.75 3.75 0 007.466 7.89l.813-2.846A.75.75 0 019 4.5zM18 1.5a.75.75 0 01.728.568l.258 1.036c.236.94.97 1.674 1.91 1.91l1.036.258a.75.75 0 010 1.456l-1.036.258c-.94.236-1.674.97-1.91 1.91l-.258 1.036a.75.75 0 01-1.456 0l-.258-1.036a2.625 2.625 0 00-1.91-1.91l-1.036-.258a.75.75 0 010-1.456l1.036-.258a2.625 2.625 0 001.91-1.91l.258-1.036A.75.75 0 0118 1.5zM16.5 15a.75.75 0 01.712.513l.394 1.183c.15.447.5.799.948.948l1.183.395a.75.75 0 010 1.422l-1.183.395c-.447.15-.799.5-.948.948l-.395 1.183a.75.75 0 01-1.422 0l-.395-1.183a1.5 1.5 0 00-.948-.948l-1.183-.395a.75.75 0 010-1.422l1.183-.395c.447-.15.799-.5.948-.948l.395-1.183A.75.75 0 0116.5 15z" clipRule="evenodd" />
              </svg>
            ),
            title: 'Our Mission',
            content: 'Empowering global businesses with innovative outsourcing solutions, leveraging advanced technology and diverse talent to drive unprecedented growth and efficiency.'
          },
          {
            svg: (
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-16 h-16 text-indigo-600">
                <path fillRule="evenodd" d="M8.25 6.75a3.75 3.75 0 117.5 0 3.75 3.75 0 01-7.5 0zM15.75 9.75a3 3 0 116 0 3 3 0 01-6 0zM2.25 9.75a3 3 0 116 0 3 3 0 01-6 0zM6.31 15.117A6.745 6.745 0 0112 12a6.745 6.745 0 016.709 7.498.75.75 0 01-.372.568A12.696 12.696 0 0112 21.75c-2.305 0-4.47-.612-6.337-1.684a.75.75 0 01-.372-.568 6.787 6.787 0 011.019-4.38z" clipRule="evenodd" />
                <path d="M5.082 14.254a8.287 8.287 0 00-1.308 5.135 9.687 9.687 0 01-1.764-.44l-.115-.04a.563.563 0 01-.373-.487l-.01-.121a3.75 3.75 0 013.57-4.047zM20.226 19.389a8.287 8.287 0 00-1.308-5.135 3.75 3.75 0 013.57 4.047l-.01.121a.563.563 0 01-.373.486l-.115.04c-.567.2-1.156.349-1.764.441z" />
              </svg>
            ),
            title: 'Our Values',
            content: 'We champion innovation and excellence in every endeavor. Our core values of collaboration and integrity drive our partnerships and interactions. We embrace adaptability, ensuring we thrive in the dynamic digital landscape.'
          }
        ].map((item, index) => (
          <div key={index} className="bg-white rounded-xl shadow-xl p-8 transition duration-300 ease-in-out transform hover:scale-105 hover:shadow-2xl border border-gray-100 text-center">
            <div className="flex items-center justify-center w-24 h-24 mx-auto mb-6 bg-indigo-100 rounded-full">
              {item.svg}
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold mb-6 text-gray-800">{item.title}</h2>
            <p className="text-gray-600 leading-relaxed">{item.content}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MissionAndValues;