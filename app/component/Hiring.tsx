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
    <div className="flex flex-col items-center justify-center bg-blue-100 py-10">
      <h1 className="text-2xl md:text-4xl font-bold mb-4">Source smarter. Hire faster.</h1>
      <h2 className="text-xl md:text-2xl mb-6">Spend less</h2>
      <div className="flex mb-6">
        {avatars.map((avatar, index) => (
          <div key={index} className="w-10 h-10 md:w-16 md:h-16 rounded-full overflow-hidden mx-1">
            <Image src={avatar} alt={`Profile ${index + 1}`} width={64} height={64} />
          </div>
        ))}
      </div>
      <a href="/hire">
      <button className="bg-indigo-600 text-white py-1 px-2 rounded-full text-sm">Start Hiring</button></a>
    </div>
  );
};

export default HiringBanner;
