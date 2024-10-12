// pages/services/content-creation.tsx
import { NextPage } from 'next';
import Head from 'next/head';
import React from 'react';
// eslint-disable-next-line react/no-unescaped-entities

const ContentCreation: NextPage = () => {
  return (
    <>
      <Head>
        <title>Content Creation Services | Our Services</title>
        <meta name="description" content="Professional content creation services to elevate your brand with engaging and high-quality content that resonates with your audience." />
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
          <h1 className="text-4xl font-extrabold text-center mb-12 text-black">Content Creation Services</h1>
          <div className="relative bg-cover bg-center bg-no-repeat bg-fixed p-8 rounded-lg shadow-lg mb-12" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1682687219800-bba120d709c5?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fGNvbnRlbnQlMjBjcmVhdGlvbnxlbnwwfHwwfHx8MA%3D%3D')" }}>
            <div className="absolute inset-0 bg-black opacity-40"></div>
            <div className="relative z-10 text-center text-white">
              <p className="text-lg mb-6">
                
                Our content creation services are designed to capture your brand voice and connect with your audience. From blog posts to social media content, we deliver high-quality, engaging, and SEO-optimized content.
              </p>
              <h2 className="text-2xl font-bold mb-4">Our Content Creation Services</h2>
              <ul className="list-disc list-inside mb-6 text-left mx-auto max-w-2xl">
                <li>Custom blog posts that engage and inform your audience.</li>
                <li>SEO-optimized content to improve your search engine rankings.</li>
                <li>Compelling social media content to boost your online presence.</li>
                <li>High-quality copywriting for websites, newsletters, and more.</li>
              </ul>
            </div>
          </div>
          <div className="grid md:grid-cols-2 gap-10">
            <ServiceCard 
              title="Blog Writing" 
              description={
                <ul>
                  <li>Engaging blog posts tailored to your target audience.</li>
                  {/* eslint-disable-next-line react/no-unescaped-entities */}
                  <li>SEO-optimized content to increase your website's visibility.</li>
                  <li>In-depth research to ensure informative and accurate posts.</li>
                  <li>Consistent publishing schedule to keep your audience engaged.</li>
                </ul>
              } 
              svg={<BlogWritingSVG />}
            />
            <ServiceCard 
              title="SEO Content" 
              description={
                <ul>
                  <li>Keyword research and integration for better search rankings.</li>
                  <li>Content that drives organic traffic to your website.</li>
                  <li>Optimized headlines, meta descriptions, and internal linking.</li>
                  <li>Regular updates to keep your content fresh and relevant.</li>
                </ul>
              } 
              svg={<SEOContentSVG />}
            />
            <ServiceCard 
              title="Social Media Content" 
              description={
                <ul>
                  <li>Creative content that engages your followers on social media.</li>
                  <li>Platform-specific strategies for maximum reach and engagement.</li>
                  <li>Regular updates to keep your social media channels active.</li>
                  <li>Analytics tracking to measure performance and adjust strategies.</li>
                </ul>
              } 
              svg={<SocialMediaSVG />}
            />
            <ServiceCard 
              title="Copywriting" 
              description={
                <ul>
                  <li>Persuasive copy that drives conversions and sales.</li>
                  <li>Brand-specific voice to maintain consistency across platforms.</li>
                  <li>High-quality writing for websites, emails, ads, and more.</li>
                  <li>Editing and proofreading to ensure error-free content.</li>
                </ul>
              } 
              svg={<CopywritingSVG />}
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

const BlogWritingSVG = () => (
  // eslint-disable-next-line @next/next/no-img-element
  <img src="/assets/blog.png" alt="" className='h-12 w-12' />
);

const SEOContentSVG = () => (
  // eslint-disable-next-line @next/next/no-img-element
  <img src="/assets/seo.png" alt="" className='h-12 w-12' />
);

const SocialMediaSVG = () => (
  // eslint-disable-next-line @next/next/no-img-element
  <img src="/assets/social-media.png" alt="" className='h-12 w-12' />
);

const CopywritingSVG = () => (
  // eslint-disable-next-line @next/next/no-img-element
  <img src="/assets/copywriting.png" alt="" className='h-12 w-12' />
);

export default ContentCreation;
