// pages/services/technical-writing.tsx
import { NextPage } from 'next';
import Head from 'next/head';
import React from 'react';

const TechnicalWriting: NextPage = () => {
  return (
    <>
      <Head>
        <title>Technical Writing Services | Our Services</title>
        <meta name="description" content="Professional technical writing services to create clear, concise, and accurate documentation. From manuals to white papers, we deliver high-quality technical content." />
      </Head>
      <div className="min-h-screen bg-gray-100 py-10">
        {/* <div className="flex justify-between px-4">
          <div className="mt-2 ml-6">
            <a
              href="/services"
              className="inline-flex items-center px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 transition"
            >
              <svg
                className="w-5 h-5 mr-2"
                fill="currentColor"
                viewBox="0 0 20 20"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fillRule="evenodd"
                  d="M7.707 14.707a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l2.293 2.293a1 1 0 010 1.414z"
                  clipRule="evenodd"
                ></path>
              </svg>
              Back
            </a>
          </div>

          <div className="mt-2 mr-6">
            <a
              href="/"
              className="inline-flex items-center px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 transition"
            >
              <svg
                className="w-5 h-5 mr-2"
                fill="currentColor"
                viewBox="0 0 20 20"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fillRule="evenodd"
                  d="M7.707 14.707a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l2.293 2.293a1 1 0 010 1.414z"
                  clipRule="evenodd"
                ></path>
              </svg>
              Home
            </a>
          </div>
        </div> */}
        <div className="container mx-auto px-4 mt-6">
          <h1 className="text-4xl font-extrabold text-center mb-12 text-black">Technical Writing Services</h1>
          <div className="relative bg-cover bg-center bg-no-repeat bg-fixed p-8 rounded-lg shadow-lg mb-12" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1523655223303-4e9ef5234587?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8dGVjaG5pY2FsfGVufDB8fDB8fHww')" }}>
            <div className="absolute inset-0 bg-black opacity-40"></div>
            <div className="relative z-10 text-center text-white">
              <p className="text-lg mb-6">
                Professional technical writing services to create clear, concise, and accurate documentation. From manuals to white papers, we deliver high-quality technical content.
              </p>
              <h2 className="text-2xl font-bold mb-4">Our Technical Writing Services</h2>
              <ul className="list-disc list-inside mb-6 text-left mx-auto max-w-2xl">
                <li>User manuals and guides for products and software.</li>
                <li>Technical reports and white papers.</li>
                <li>Standard operating procedures (SOPs) and policies.</li>
                <li>Comprehensive documentation for technical processes.</li>
              </ul>
            </div>
          </div>
          <div className="grid md:grid-cols-2 gap-10">
            <ServiceCard 
              title="User Manuals and Guides" 
              description={
                <ul>
                  <li>Detailed user manuals for products and software.</li>
                  <li>Clear and concise instructions for end-users.</li>
                  <li>Visual aids and diagrams to enhance understanding.</li>
                  <li>Consistent formatting and professional layout.</li>
                </ul>
              } 
              svg={<ManualsSVG />}
            />
            <ServiceCard 
              title="Technical Reports and White Papers" 
              description={
                <ul>
                  <li>Comprehensive technical reports and white papers.</li>
                  <li>In-depth analysis and clear presentation of data.</li>
                  <li>Well-structured and logically organized content.</li>
                  <li>Expert writing to convey complex information effectively.</li>
                </ul>
              } 
              svg={<ReportsSVG />}
            />
            <ServiceCard 
              title="Standard Operating Procedures (SOPs)" 
              description={
                <ul>
                  <li>Creation of detailed SOPs and policies.</li>
                  <li>Step-by-step instructions for consistent processes.</li>
                  <li>Compliance with industry standards and regulations.</li>
                  <li>Easy-to-follow format for staff training and reference.</li>
                </ul>
              } 
              svg={<SOPsSVG />}
            />
            <ServiceCard 
              title="Technical Documentation" 
              description={
                <ul>
                  <li>Comprehensive documentation for technical processes.</li>
                  <li>Clear and accurate descriptions of procedures.</li>
                  <li>Support for engineering, IT, and scientific fields.</li>
                  <li>Tailored documentation to meet specific requirements.</li>
                </ul>
              } 
              svg={<DocumentationSVG />}
            />
          </div>
        </div>
      </div>
    </>
  );
};

type ServiceCardProps = {
  title: string;
  description: JSX.Element;
  svg: JSX.Element;
};

const ServiceCard: React.FC<ServiceCardProps> = ({ title, description, svg }) => {
  return (
    <div className="relative bg-white text-black p-6 rounded-lg shadow-lg transition-transform duration-700 transform hover:scale-105 hover:rotate-3d hover:shadow-2xl overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg opacity-10"></div>
      <div className="relative z-10 text-center">
        <div className="mb-4 text-indigo-600 flex justify-center items-center animate-bounce">
          {svg}
        </div>
        <h2 className="text-2xl font-semibold mb-4 text-center">{title}</h2>
        <div className="text-sm text-gray-700">
          {description}
        </div>
      </div>
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-600 to-purple-700 opacity-20"></div>
    </div>
  );
};

const ManualsSVG = () => (
  // eslint-disable-next-line @next/next/no-img-element
  <img src="/assets/manuals.png" alt="User Manuals" className='h-12 w-12' />
);

const ReportsSVG = () => (
  // eslint-disable-next-line @next/next/no-img-element
  <img src="/assets/report.png" alt="Technical Reports" className='h-12 w-12' />
);

const SOPsSVG = () => (
  // eslint-disable-next-line @next/next/no-img-element
  <img src="/assets/procedures.png" alt="SOPs" className='h-12 w-12' />
);

const DocumentationSVG = () => (
  // eslint-disable-next-line @next/next/no-img-element
  <img src="/assets/documentation.png" alt="Technical Documentation" className='h-12 w-12' />
);

export default TechnicalWriting;
