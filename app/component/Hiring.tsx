// components/HiringBanner.tsx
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
    <div className="flex flex-col items-center justify-center bg-white shadow-lg py-10 rounded-lg">
      <h1 className="text-2xl md:text-3xl font-light mb-2 text-gray-900 text-center">Source smarter. Hire faster.</h1>
      <h2 className="text-xl md:text-2xl mb-6 text-gray-700 text-center">Spend less</h2>
      <div className="flex mb-6">
        {avatars.map((avatar, index) => (
          <div key={index} className="w-10 h-10 md:w-16 md:h-16 rounded-full overflow-hidden border-2 border-white shadow-md mx-1">
            <Image src={avatar} alt={`Profile ${index + 1}`} width={64} height={64} />
          </div>
        ))}
      </div>
      <a href="/hire">
        <button className="bg-indigo-600 text-white py-2 px-4 rounded-full text-sm transition duration-300 hover:bg-indigo-700">
          Start Hiring
        </button>
      </a>
    </div>
  );
};

export default HiringBanner;
