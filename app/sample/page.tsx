// components/Card.js
import Link from "next/link";
import Image from "next/image";
import React from "react";

const Card = () => (
  <>
    {/* <div className="mb- ml-6">
      <a href="/" className="inline-flex items-center px-4 py-2 mt-6 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50">
        <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
          <path fillRule="evenodd" d="M7.707 14.707a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l2.293 2.293a1 1 0 010 1.414z" clipRule="evenodd"></path>
        </svg>
        Back
      </a>
    </div> */}
   <div className="text-center">
   <h2 className="mb-1 ml-6 text-3xl font-extrabold leading-tight text-gray-900">
      Samples
    </h2>
    <p className="mb-4 ml-6 text-lg text-gray-500">
      Here are a few samples.
    </p>
   </div>
    <div className="flex flex-wrap justify-center gap-8 pb-12">
      {[
        {
          src: "https://images.unsplash.com/photo-1583508915901-b5f84c1dcde1?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fHdlYiUyMGRldmVsb3BtZW50fGVufDB8fDB8fHww",
          alt: "Web Application Development",
          title: "WEB APPLICATION DEVELOPMENT",
          href: "/web"
        },
        {
          src: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8QlVTSU5FU1MlMjBNQU5BR0VNRU5UJTIwJUUyJTgwJTkzJTIwUFBUfGVufDB8fDB8fHww",
          alt: "Business Management – PPT",
          title: "BUSINESS MANAGEMENT – PPT",
          href: "/business"
        },
        {
          src: "https://images.unsplash.com/photo-1667372283545-1261fb5c427a?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fGRhdGFiYXNlfGVufDB8fDB8fHww",
          alt: "DBMS",
          title: "Database Management System(DBMS)",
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
          alt: "Website Design, Deployment & Operation Understanding",
          title: "WEBSITE DESIGN, DEPLOYMENT & OPERATION UNDERSTANDING",
          href: "/webd"
        },
        {
          src: "https://images.unsplash.com/photo-1518152006812-edab29b069ac?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fHJlc2VhcmNofGVufDB8fDB8fHww",
          alt: "Research Study: Importance of Ratio Analysis",
          title: "RESEARCH STUDY: IMPORTANCE OF RATIO ANALYSIS IN AN ORGANIZATION",
          href: "/research"
        },
        {
          src: "https://images.unsplash.com/photo-1680781632885-ab108445f5e3?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fFBST0pFQ1QlMjBNQU5BR0VNRU5UfGVufDB8fDB8fHww",
          alt: "International Operations and Project Management",
          title: "INTERNATIONAL OPERATIONS AND PROJECT MANAGEMENT",
          href: "/project"
        },
        {
          src: "https://images.unsplash.com/photo-1559523182-a284c3fb7cff?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjZ8fHByb2Zlc3Npb25hbHxlbnwwfHwwfHx8MA%3D%3D",
          alt: "Reflective Professional Practice",
          title: "REFLECTIVE PROFESSIONAL PRACTICE",
          href: "/reflective_p"
        },
       
      ].map((card, index) => (
        <div key={index} className="max-w-xs mx-auto p-4 w-full sm:w-1/2 md:w-1/3 lg:w-1/4 transform transition-transform duration-300 hover:scale-105">
          <div className="bg-white shadow-lg rounded-lg overflow-hidden transition-shadow duration-300 hover:shadow-xl">
            <Image
              src={card.src}
              alt={card.alt}
              width={400}
              height={200}
              className="w-full h-32 object-cover"
            />
            <div className="p-4">
              <h2 className="text-sm font-semibold mb-2 text-black">
                {card.title}
              </h2>
              <Link href={card.href}>
                <button className="bg-indigo-600 text-white px-4 py-2 rounded-md transition-colors duration-300 hover:bg-indigo-700">
                  Read More
                </button>
              </Link>
            </div>
          </div>
        </div>
      ))}
    </div>
  </>
);

export default Card;
