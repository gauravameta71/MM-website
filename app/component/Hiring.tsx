'use client'
import Image from 'next/image';

const HiringBanner = () => {
  const avatars = [
    'https://randomuser.me/api/portraits/men/1.jpg',
    'https://randomuser.me/api/portraits/women/2.jpg',
    'https://randomuser.me/api/portraits/men/3.jpg',
    'https://randomuser.me/api/portraits/women/4.jpg',
    'https://randomuser.me/api/portraits/men/5.jpg',
  ];

  return (
    <div className="relative bg-gradient-to-r from-indigo-50 to-blue-50 py-12 px-6 rounded-2xl shadow-xl overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute -right-10 -top-10 w-40 h-40 rounded-full bg-indigo-100 opacity-50"></div>
      <div className="absolute -left-10 -bottom-10 w-60 h-60 rounded-full bg-blue-100 opacity-50"></div>
      
      <div className="relative z-10 flex flex-col items-center">
        <div className="mb-2 animate-fade-in">
          <span className="inline-block text-xs uppercase tracking-wider font-medium text-indigo-600 bg-white px-4 py-2 rounded-full shadow-sm">
            We're Hiring
          </span>
        </div>

        <h1 className="text-3xl md:text-4xl font-light text-center text-gray-900 mb-2 animate-fade-in">
          Source <span className="font-medium text-indigo-600">smarter</span>. Hire <span className="font-medium text-indigo-600">faster</span>.
        </h1>

        <p className="text-xl md:text-2xl text-gray-600 mb-8 text-center animate-fade-in">
          Spend less, achieve more with our global talent network
        </p>

        <div className="flex mb-8 relative animate-fade-in">
          {avatars.map((avatar, index) => (
            <div 
              key={index}
              className="w-12 h-12 md:w-16 md:h-16 rounded-full overflow-hidden border-4 border-white shadow-lg transition-transform duration-300 hover:-translate-y-2"
              style={{ 
                marginLeft: index !== 0 ? '-12px' : '0',
                zIndex: avatars.length - index
              }}
            >
              <Image 
                src={avatar} 
                alt={`Team member ${index + 1}`} 
                width={80} 
                height={80} 
                className="object-cover w-full h-full"
              />
            </div>
          ))}
          <div className="absolute -right-4 top-1/2 transform -translate-y-1/2 bg-white text-indigo-600 text-xs font-bold px-2 py-1 rounded-full shadow-sm">
            +3500
          </div>
        </div>

        <div className="animate-fade-in">
          <a href="/hire">
            <button className="bg-gradient-to-r from-indigo-600 to-blue-600 text-white font-medium py-3 px-8 rounded-full text-sm md:text-base shadow-lg hover:shadow-xl transition-all duration-300 hover:from-indigo-700 hover:to-blue-700">
              Start Hiring Today
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                className="w-4 h-4 ml-2 inline" 
                fill="none" 
                viewBox="0 0 24 24" 
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </button>
          </a>
        </div>
      </div>

      <style jsx global>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fadeIn 0.6s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default HiringBanner;