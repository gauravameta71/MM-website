// pages/services/software-it-solutions.tsx
import { NextPage } from 'next';
import Head from 'next/head';
import React from 'react';

const SoftwareITSolutions: NextPage = () => {
  return (
    <>
      <Head>
        <title>Software and IT Solutions | Our Services</title>
        <meta name="description" content="Expert software development and IT solutions to streamline your business operations and enhance your IT infrastructure." />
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
          </div> */}

          {/* <div className="mt-2 mr-6">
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
          <h1 className="text-4xl font-extrabold text-center mb-12 text-black">Software and IT Solutions</h1>
          <div className="relative bg-cover bg-center bg-no-repeat bg-fixed p-8 rounded-lg shadow-lg mb-12" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1573166584647-2c1366f9b219?q=80&w=2938&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')" }}>
            <div className="absolute inset-0 bg-black opacity-40"></div>
            <div className="relative z-10 text-center text-white">
              <p className="text-lg mb-6">
                At the forefront of innovation, our software and IT solutions are crafted to address the unique challenges of your business. From initial consultation through to deployment and ongoing support, we ensure your technology infrastructure is optimized for success.
              </p>
              <h2 className="text-2xl font-bold mb-4">Software Development Services</h2>
              <ul className="list-disc list-inside mb-6 text-left mx-auto max-w-2xl">
                <li>Customized software solutions that align perfectly with your business goals.</li>
                <li>Robust and scalable applications designed for performance and reliability.</li>
                <li>Intuitive user interfaces to enhance the user experience and engagement.</li>
                <li>Ongoing maintenance and support to ensure seamless operation.</li>
              </ul>
              <h2 className="text-2xl font-bold mb-4">Comprehensive IT Solutions</h2>
              <ul className="list-disc list-inside mb-6 text-left mx-auto max-w-2xl">
                <li>Effective management of IT infrastructure to maintain optimal performance.</li>
                <li>Advanced cybersecurity measures to safeguard your data and systems.</li>
                <li>Scalable cloud solutions for flexibility and efficient resource management.</li>
                <li>Dedicated IT support and maintenance to resolve issues swiftly and minimize downtime.</li>
              </ul>
            </div>
          </div>
          <div className="grid md:grid-cols-2 gap-10">
            <ServiceCard 
              title="Custom Software Development" 
              description={
                <ul>
                  <li>Tailored software solutions designed to meet your specific business needs and objectives.</li>
                  <li>Scalable and flexible applications that adapt as your business grows.</li>
                  <li>User-centric designs ensuring an intuitive and engaging experience.</li>
                  <li>Continuous support and updates to maintain peak performance and reliability.</li>
                </ul>
              } 
              svg={<SoftwareSVG />}
            />
            <ServiceCard 
              title="Infrastructure Management" 
              description={
                <ul>
                  <li>Expert management of your IT infrastructure to enhance performance and efficiency.</li>
                  <li>Proactive monitoring and optimization to prevent and resolve issues swiftly.</li>
                  <li>Robust security protocols to protect your systems from potential threats.</li>
                  <li>Flexible solutions that evolve with your business requirements and technological advancements.</li>
                </ul>
              } 
              svg={<InfrastructureSVG />}
            />
            <ServiceCard 
              title="Cybersecurity" 
              description={
                <ul>
                  <li>Comprehensive cybersecurity solutions to defend against evolving threats and attacks.</li>
                  <li>Real-time monitoring and threat detection to quickly identify and address vulnerabilities.</li>
                  <li>Adherence to best practices and regulatory compliance for data protection.</li>
                  <li>Rapid incident response and remediation to mitigate damage and restore security.</li>
                </ul>
              } 
              svg={<CybersecuritySVG />}
            />
            <ServiceCard 
              title="Cloud Services" 
              description={
                <ul>
                  <li>Customizable cloud solutions that meet your business’s specific needs and objectives.</li>
                  <li>Scalable infrastructure that grows with your business, optimizing cost and resource use.</li>
                  <li>Reliable and secure cloud storage solutions ensuring data accessibility and safety.</li>
                  <li>Expert cloud management for enhanced performance and reduced operational costs.</li>
                </ul>
              } 
              svg={<CloudSVG />}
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

const SoftwareSVG = () => (
  // eslint-disable-next-line @next/next/no-img-element
  <img src="/assets/sde.png" alt="" className='h-12 w-12' />
);

const InfrastructureSVG = () => (
  // eslint-disable-next-line @next/next/no-img-element
  <img src="/assets/if.png" alt="" className='h-12 w-12' />
);

const CybersecuritySVG = () => (
  // eslint-disable-next-line @next/next/no-img-element
  <img src="/assets/cs.png" alt="" className='h-12 w-12' />
);

const CloudSVG = () => (
  // eslint-disable-next-line @next/next/no-img-element
  <img src="/assets/c.png" alt="" className='h-12 w-12' />
);

export default SoftwareITSolutions;
