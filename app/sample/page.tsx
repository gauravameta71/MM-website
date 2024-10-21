import React from "react";
import Image from "next/image";
import Link from "next/link";

const Card = () => (
  <div className="bg-white text-black pt-16 ">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <h2 className="text-4xl font-bold text-center mb-2">Samples</h2>
      <p className="text-xl text-center text-gray-500 mb-12">
        Explore our range of professional services.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {[
          {
            src: "https://images.unsplash.com/photo-1583508915901-b5f84c1dcde1?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fHdlYiUyMGRldmVsb3BtZW50fGVufDB8fDB8fHww",
            alt: "Web Application Development",
            title: "Web Application Development",
            href: "/web"
          },
          {
            src: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8QlVTSU5FU1MlMjBNQU5BR0VNRU5UJTIwJUUyJTgwJTkzJTIwUFBUfGVufDB8fDB8fHww",
            alt: "Business Management – PPT",
            title: "Business Management",
            href: "/business"
          },
          {
            src: "https://images.unsplash.com/photo-1667372283545-1261fb5c427a?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fGRhdGFiYXNlfGVufDB8fDB8fHww",
            alt: "DBMS",
            title: "Database Management",
            href: "/dbms"
          },
          {
            src: "https://images.unsplash.com/photo-1543286386-713bdd548da4?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8UmVmbGVjdGl2ZSUyMFJlcG9ydHxlbnwwfHwwfHx8MA%3D%3D",
            alt: "Reflective Report",
            title: "Reflective Report",
            href: "/reflective"
          },
          {
            src: "https://images.unsplash.com/photo-1559028012-481c04fa702d?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8d2ViJTIwZGVzaWdufGVufDB8fDB8fHww",
            alt: "Website Design",
            title: "Website Design",
            href: "/webd"
          },
          {
            src: "https://images.unsplash.com/photo-1518152006812-edab29b069ac?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fHJlc2VhcmNofGVufDB8fDB8fHww",
            alt: "Research Study",
            title: "Research Study",
            href: "/research"
          },
          // ... other items
        ].map((card, index) => (
          <Link href={card.href} key={index} className="group">
            <div className="bg-gray-100 rounded-2xl overflow-hidden transition-all duration-300 group-hover:shadow-xl">
              <Image
                src={card.src}
                alt={card.alt}
                width={600}
                height={400}
                className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="p-6">
                <h3 className="text-lg font-semibold mb-2">{card.title}</h3>
                <p className="text-sm text-gray-500 mb-4">
                  Learn more about our {card.title.toLowerCase()} services
                </p>
                <span className="text-blue-600 group-hover:text-blue-700 transition-colors duration-300">
                  Learn more &gt;
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  </div>
);

export default Card;