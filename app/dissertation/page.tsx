// pages/services/dissertation-writing.tsx
import { NextPage } from 'next';
import Head from 'next/head';
import React from 'react';

const DissertationWriting: NextPage = () => {
  return (
    <>
      <Head>
        <title>Dissertation Writing Services | Our Services</title>
        <meta name="description" content="Expert dissertation writing services to help you achieve academic success. From research to writing and editing, we support you every step of the way." />
      </Head>
      <div className="min-h-screen bg-gray-100 py-10">
        <div className="flex justify-between px-4">
          {/* <div className="mt-2 ml-6">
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
          </div> */}
        </div>
        <div className="container mx-auto px-4 mt-6">
          <h1 className="text-4xl font-extrabold text-center mb-12 text-black">Dissertation Writing Services</h1>
          <div className="relative bg-cover bg-center bg-no-repeat bg-fixed p-8 rounded-lg shadow-lg mb-12" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fHdyaXRpbmd8ZW58MHx8MHx8fDA%3D')" }}>
            <div className="absolute inset-0 bg-black opacity-40"></div>
            <div className="relative z-10 text-center text-white">
              <p className="text-lg mb-6">
                Achieve academic success with our expert dissertation writing services. From research to writing and editing, we support you every step of the way.
              </p>
              <h2 className="text-2xl font-bold mb-4">Our Dissertation Writing Services</h2>
              <ul className="list-disc list-inside mb-6 text-left mx-auto max-w-2xl">
                <li>Comprehensive research to support your dissertation topic.</li>
                <li>Expert writing to ensure clarity and coherence.</li>
                <li>Thorough editing to refine your work to perfection.</li>
                <li>Guidance and support throughout the dissertation process.</li>
              </ul>
            </div>
          </div>
          <div className="grid md:grid-cols-2 gap-10">
            <ServiceCard 
              title="Research Assistance" 
              description={
                <ul>
                  <li>In-depth research to gather relevant data and information.</li>
                  <li>Access to academic databases and resources.</li>
                  <li>Organized and structured research process.</li>
                  <li>Assistance with literature reviews and methodology.</li>
                </ul>
              } 
              svg={<ResearchSVG />}
            />
            <ServiceCard 
              title="Writing Services" 
              description={
                <ul>
                  <li>Professional writing to articulate your research effectively.</li>
                  <li>Clarity and coherence in presenting your arguments.</li>
                  <li>Adherence to academic standards and formatting guidelines.</li>
                  <li>Support for all dissertation chapters.</li>
                </ul>
              } 
              svg={<WritingSVG />}
            />
            <ServiceCard 
              title="Editing and Proofreading" 
              description={
                <ul>
                  <li>Thorough editing to enhance the quality of your dissertation.</li>
                  <li>Proofreading to eliminate grammatical and typographical errors.</li>
                  <li>Feedback and suggestions for improvement.</li>
                  <li>Ensuring consistency and accuracy throughout the document.</li>
                </ul>
              } 
              svg={<EditingSVG />}
            />
            <ServiceCard 
              title="Consultation and Support" 
              description={
                <ul>
                  <li>Personalized consultation to address your specific needs.</li>
                  <li>Guidance on dissertation structure and content.</li>
                  <li>Support throughout the writing process.</li>
                  <li>Expert advice to help you succeed academically.</li>
                </ul>
              } 
              svg={<ConsultationSVG />}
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

const ResearchSVG = () => (
  // eslint-disable-next-line @next/next/no-img-element
  <img src="/assets/research.png" alt="Research" className='h-12 w-12' />
);

const WritingSVG = () => (
  // eslint-disable-next-line @next/next/no-img-element
  <img src="/assets/writing.png" alt="Writing" className='h-12 w-12' />
);

const EditingSVG = () => (
  // eslint-disable-next-line @next/next/no-img-element
  <img src="/assets/proofreading.png" alt="Editing" className='h-12 w-12' />
);

const ConsultationSVG = () => (
  // eslint-disable-next-line @next/next/no-img-element
  <img src="/assets/support.png" alt="Consultation" className='h-12 w-12' />
);

export default DissertationWriting;
