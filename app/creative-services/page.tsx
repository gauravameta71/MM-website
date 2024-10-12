// pages/services/creative-services.tsx
import { NextPage } from 'next';
import Head from 'next/head';
import React from 'react';

const CreativeServices: NextPage = () => {
  return (
    <>
      <Head>
        <title>Innovative Creative Services | Our Services</title>
        <meta name="description" content="Transform your brand with our innovative creative services. From graphic design to video production, we bring your vision to life." />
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
          <h1 className="text-4xl font-extrabold text-center mb-12 text-black">Innovative Creative Services</h1>
          <div className="relative bg-cover bg-center bg-no-repeat bg-fixed p-8 rounded-lg shadow-lg mb-12" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?q=80&w=2938&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')" }}>
            <div className="absolute inset-0 bg-black opacity-40"></div>
            <div className="relative z-10 text-center text-white">
              <p className="text-lg mb-6">
                Transform your brand with our innovative creative services. From graphic design to video production, we bring your vision to life with creativity and precision.
              </p>
              <h2 className="text-2xl font-bold mb-4">Our Creative Services</h2>
              <ul className="list-disc list-inside mb-6 text-left mx-auto max-w-2xl">
                 {/* eslint-disable-next-line react/no-unescaped-entities */}
                <li>Stunning graphic design that captures your brand's essence.</li>
                <li>Engaging video production to tell your story visually.</li>
                <li>Innovative branding solutions to differentiate your business.</li>
                <li>Comprehensive marketing materials to support your campaigns.</li>
              </ul>
            </div>
          </div>
          <div className="grid md:grid-cols-2 gap-10">
            <ServiceCard 
              title="Graphic Design" 
              description={
                <ul>
                  <li>Custom graphics that align with your brand identity.</li>
                  <li>Creative and eye-catching designs for all your marketing needs.</li>
                  <li>Professional and polished visuals to enhance your brand image.</li>
                  <li>Consistent design elements to ensure brand recognition.</li>
                </ul>
              } 
              svg={<GraphicDesignSVG />}
            />
            <ServiceCard 
              title="Video Production" 
              description={
                <ul>
                  <li>High-quality video content to engage your audience.</li>
                  <li>Full-service production from concept to final cut.</li>
                  <li>Storytelling that captures the essence of your brand.</li>
                  <li>Professional editing and post-production services.</li>
                </ul>
              } 
              svg={<VideoProductionSVG />}
            />
            <ServiceCard 
              title="Branding" 
              description={
                <ul>
                  <li>Comprehensive branding strategies to set you apart.</li>
                  <li>Creative logo design and brand identity development.</li>
                  <li>Consistent branding across all channels and materials.</li>
                  <li>Innovative approaches to building brand recognition.</li>
                </ul>
              } 
              svg={<BrandingSVG />}
            />
            <ServiceCard 
              title="Marketing Materials" 
              description={
                <ul>
                  <li>High-quality marketing collateral to support your campaigns.</li>
                  <li>Brochures, flyers, and other print materials that stand out.</li>
                  <li>Digital marketing assets for online campaigns.</li>
                  <li>Creative concepts to drive engagement and conversions.</li>
                </ul>
              } 
              svg={<MarketingMaterialsSVG />}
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

const GraphicDesignSVG = () => (
  // eslint-disable-next-line @next/next/no-img-element
  <img src="/assets/gd.png" alt="" className='h-12 w-12' />
);

const VideoProductionSVG = () => (
  // eslint-disable-next-line @next/next/no-img-element
  <img src="/assets/vp.png" alt="" className='h-12 w-12' />
);

const BrandingSVG = () => (
  // eslint-disable-next-line @next/next/no-img-element
  <img src="/assets/brand.png" alt="" className='h-12 w-12' />
);

const MarketingMaterialsSVG = () => (
  // eslint-disable-next-line @next/next/no-img-element
  <img src="/assets/mk.png" alt="" className='h-12 w-12' />
);

export default CreativeServices;
