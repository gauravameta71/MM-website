import React from 'react';
import Image from 'next/image';

const ServicesPage = () => {
    return (
        <div className="bg-white">
            {/* Hero Section */}
            <section className="relative  bg-gradient-to-r from-blue-900 to-indigo-900 py-20 md:py-28 px-4">
                <div className="max-w-7xl mt-6 mx-auto text-center">
                    <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight mb-4">
                        Expert Outsourcing & Offshoring Solutions
                    </h1>
                    <p className="text-lg md:text-xl text-blue-100 max-w-3xl mx-auto">
                        Elevate your business with our comprehensive range of professional global workforce solutions.
                    </p>
                </div>
            </section>

            {/* Why Choose Us Section */}
            <section className="py-16 px-4">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-12">
                        <span className="inline-block text-xs uppercase tracking-wider font-medium text-white bg-blue-600 px-4 py-2 rounded-full mb-4">
                            Why Choose Moryn Network?
                        </span>
                        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                            Strategic Advantages for Your Business
                        </h2>
                        <p className="text-gray-600 max-w-3xl mx-auto">
                            We combine global talent with local expertise to deliver seamless outsourcing solutions.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                        <div className="relative h-56 md:h-80 rounded-xl overflow-hidden shadow-lg">
                            <Image
                                src="/assets/wrw3.png"
                                alt="Global team collaboration"
                                layout="fill"
                                objectFit="cover"
                                className="transition-transform duration-500 hover:scale-105"
                            />
                        </div>
                        <div className="relative h-56 md:h-80 rounded-xl overflow-hidden shadow-lg">
                            <Image
                                src="/assets/wrw2.jpg"
                                alt="Professional support team"
                                layout="fill"
                                objectFit="cover"
                                className="transition-transform duration-500 hover:scale-105"
                            />
                        </div>
                    </div>

                    <div className="bg-blue-50 p-8 rounded-xl border border-blue-100 shadow-sm">
                        <h3 className="text-xl md:text-2xl font-bold text-center text-gray-900 mb-4">
                            Your Trusted Partner in Business Transformation
                        </h3>
                        <p className="text-gray-700 text-center max-w-4xl mx-auto">
                            We deliver measurable results through cost-effective, scalable outsourcing solutions tailored to your specific business requirements.
                        </p>
                    </div>
                </div>
            </section>

            {/* Services Section */}
            <section className="py-16 bg-gray-50 px-4">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-12">
                        <span className="inline-block text-xs uppercase tracking-wider font-medium text-white bg-blue-600 px-4 py-2 rounded-full mb-4">
                            Our Core Services
                        </span>
                        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                            Comprehensive Outsourcing Solutions
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="bg-white p-8 rounded-xl shadow-md border border-gray-100 hover:shadow-lg transition-shadow">
                            <h3 className="text-xl font-bold text-gray-900 mb-4">Content & Creative Services</h3>
                            <ul className="space-y-3 text-gray-700">
                                <li className="flex items-start">
                                    <span className="text-blue-500 mr-2">•</span>
                                    <span>High-quality content writing and editing</span>
                                </li>
                                <li className="flex items-start">
                                    <span className="text-blue-500 mr-2">•</span>
                                    <span>Multimedia production and video editing</span>
                                </li>
                                <li className="flex items-start">
                                    <span className="text-blue-500 mr-2">•</span>
                                    <span>SEO-optimized digital content</span>
                                </li>
                                <li className="flex items-start">
                                    <span className="text-blue-500 mr-2">•</span>
                                    <span>Brand identity and graphic design</span>
                                </li>
                            </ul>
                        </div>

                        <div className="bg-white p-8 rounded-xl shadow-md border border-gray-100 hover:shadow-lg transition-shadow">
                            <h3 className="text-xl font-bold text-gray-900 mb-4">Business Process Outsourcing</h3>
                            <ul className="space-y-3 text-gray-700">
                                <li className="flex items-start">
                                    <span className="text-blue-500 mr-2">•</span>
                                    <span>Virtual administrative support</span>
                                </li>
                                <li className="flex items-start">
                                    <span className="text-blue-500 mr-2">•</span>
                                    <span>Customer service and helpdesk</span>
                                </li>
                                <li className="flex items-start">
                                    <span className="text-blue-500 mr-2">•</span>
                                    <span>Data entry and processing</span>
                                </li>
                                <li className="flex items-start">
                                    <span className="text-blue-500 mr-2">•</span>
                                    <span>Back-office operations</span>
                                </li>
                            </ul>
                        </div>

                        <div className="bg-white p-8 rounded-xl shadow-md border border-gray-100 hover:shadow-lg transition-shadow">
                            <h3 className="text-xl font-bold text-gray-900 mb-4">Technology Solutions</h3>
                            <ul className="space-y-3 text-gray-700">
                                <li className="flex items-start">
                                    <span className="text-blue-500 mr-2">•</span>
                                    <span>Software development teams</span>
                                </li>
                                <li className="flex items-start">
                                    <span className="text-blue-500 mr-2">•</span>
                                    <span>IT support and maintenance</span>
                                </li>
                                <li className="flex items-start">
                                    <span className="text-blue-500 mr-2">•</span>
                                    <span>Cloud solutions and infrastructure</span>
                                </li>
                                <li className="flex items-start">
                                    <span className="text-blue-500 mr-2">•</span>
                                    <span>QA and testing services</span>
                                </li>
                            </ul>
                        </div>

                        <div className="bg-white p-8 rounded-xl shadow-md border border-gray-100 hover:shadow-lg transition-shadow">
                            <h3 className="text-xl font-bold text-gray-900 mb-4">Specialized Offshoring</h3>
                            <ul className="space-y-3 text-gray-700">
                                <li className="flex items-start">
                                    <span className="text-blue-500 mr-2">•</span>
                                    <span>Dedicated offshore teams</span>
                                </li>
                                <li className="flex items-start">
                                    <span className="text-blue-500 mr-2">•</span>
                                    <span>Department-level outsourcing</span>
                                </li>
                                <li className="flex items-start">
                                    <span className="text-blue-500 mr-2">•</span>
                                    <span>Global talent acquisition</span>
                                </li>
                                <li className="flex items-start">
                                    <span className="text-blue-500 mr-2">•</span>
                                    <span>Cross-border HR management</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* About Section */}
            <section className="py-16 px-4">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-12">
                        <span className="inline-block text-xs uppercase tracking-wider font-medium text-white bg-blue-600 px-4 py-2 rounded-full mb-4">
                            About Moryn Network
                        </span>
                        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                            Your Global Workforce Partner
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="bg-white p-8 rounded-xl shadow-md border border-gray-100">
                            <h3 className="text-xl font-bold text-gray-900 mb-4">Our Expertise</h3>
                            <p className="text-gray-700 mb-4">
                                Moryn Network specializes in connecting businesses with top-tier global talent through comprehensive outsourcing and offshoring solutions.
                            </p>
                            <p className="text-gray-700">
                                With years of experience across industries, we've developed proven methodologies to deliver seamless workforce integration, operational efficiency, and significant cost savings for our clients worldwide.
                            </p>
                        </div>

                        <div className="bg-white p-8 rounded-xl shadow-md border border-gray-100">
                            <h3 className="text-xl font-bold text-gray-900 mb-4">Our Mission</h3>
                            <p className="text-gray-700 mb-4">
                                To revolutionize how businesses access global talent by providing ethical, efficient, and scalable workforce solutions that drive growth and innovation.
                            </p>
                            <div className="space-y-3">
                                <div className="flex items-start">
                                    <span className="text-blue-500 mr-2">✓</span>
                                    <span className="text-gray-700">Borderless talent acquisition</span>
                                </div>
                                <div className="flex items-start">
                                    <span className="text-blue-500 mr-2">✓</span>
                                    <span className="text-gray-700">Cultural and operational alignment</span>
                                </div>
                                <div className="flex items-start">
                                    <span className="text-blue-500 mr-2">✓</span>
                                    <span className="text-gray-700">Continuous performance optimization</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-16 bg-blue-900 text-white px-4">
                <div className="max-w-7xl mx-auto text-center">
                    <h2 className="text-2xl md:text-3xl font-bold mb-6">Ready to Transform Your Workforce Strategy?</h2>
                    <p className="text-lg text-blue-100 mb-8 max-w-3xl mx-auto">
                        Discover how our outsourcing solutions can reduce costs while maintaining quality and efficiency.
                    </p>
                   

                    <a href="/quote-request-form">
                    <button className="bg-white text-blue-900 font-bold py-3 px-8 rounded-full hover:bg-blue-100 transition-colors">
                        Get a Free Consultation
                    </button>
                    </a>
                </div>
            </section>
        </div>
    );
};

export default ServicesPage;