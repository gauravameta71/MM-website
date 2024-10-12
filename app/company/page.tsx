import React from 'react';
import Image from 'next/image';

const Page = () => {
    return (
        <>
            {/* Heading */}
            <div className="flex items-center text-white py-4 px-4 md:px-8">
                {/* Back Button */}
                {/* <a href="/" className="inline-flex items-center px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50">
                    <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                        <path fillRule="evenodd" d="M7.707 14.707a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l2.293 2.293a1 1 0 010 1.414z" clipRule="evenodd"></path>
                    </svg>
                    Back
                </a> */}
            </div>

            <div className="mb-4 pl-6">
                <div className="text-center">
                <h2 className="text-3xl font-extrabold leading-tight text-gray-900">
                    About Company
                </h2>
                <p className="mb-12 text-lg text-gray-500">
                    Here are a few of the awesome services we provide.
                </p>
                </div>
            </div>

            {/* Why Choose Us Section */}
            <section className="bg-white">
                <div className="max-w-screen-lg mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center">
                        <div className="flex justify-center items-center mb-4">
                            <h3 className="text-xs sm:text-sm text-white inline-block bg-black py-2 px-4 rounded-full">
                                Why Choose Us?
                            </h3>
                        </div>
                        <h2 className="text-xl sm:text-2xl font-extrabold leading-tight text-gray-900">
                            We know efficiency, we know precision. We are service specialists.
                        </h2>
                        <p className="mt-4 text-sm text-gray-500">
                            We excel in efficiency, we master precision. We are your premier outsourcing service specialists.
                        </p>
                    </div>

                    <div className="mt-8 flex flex-col sm:flex-row sm:space-x-8">
                        <div className="mb-6 sm:w-1/2">
                            <Image
                                src="/assets/wrw3.png"
                                alt="Text 1"
                                layout="responsive"
                                width={700}
                                height={400}
                                className="object-cover object-center rounded-lg shadow-lg"
                            />
                        </div>
                        <div className="mb-6 sm:w-1/2">
                            <Image
                                src="/assets/wrw2.jpg"
                                alt="Text 2"
                                layout="responsive"
                                width={700}
                                height={600}
                                className="object-cover object-center rounded-lg shadow-lg"
                            />
                        </div>
                    </div>

                    <div className="bg-gray-100 p-6 rounded-lg shadow-lg mt-8">
                        <h1 className="text-lg sm:text-xl font-bold text-center text-black">
                            Choose MindMosaic for Your Journey!
                        </h1>
                        <p className="mt-4 text-gray-700 text-center text-sm">
                            MindMosaic is your trusted partner in achieving business success through efficiency, precision, and reliability.
                        </p>
                    </div>
                </div>
            </section>

            {/* What We Do Section */}
            <div className="bg-gray-100 p-4">
                <div className="max-w-screen-lg mx-auto">
                    <div className="bg-indigo-100 p-6 rounded-lg shadow-md">
                        <h2 className="text-xl sm:text-2xl font-bold text-black pb-4">
                            What We Do
                        </h2>
                        <p className="text-sm text-black">
                            At MindMosaic, we specialize in providing comprehensive outsourcing solutions across various domains. Since our inception in 2023, we have been committed to delivering exceptional services in the following areas:
                            <br /><br />
                            <span className="font-bold">Software and IT Services:</span> Our team excels in providing tailored IT solutions, from software development to IT support, ensuring your business operates seamlessly.
                            <br /><br />
                            <span className="font-bold">Content Creation:</span> We offer a range of content creation services, including writing, editing, and multimedia production, to help you effectively communicate your message.
                            <br /><br />
                             {/* eslint-disable-next-line react/no-unescaped-entities */}
                            <span className="font-bold">Creative Services:</span> Our creative team brings innovative ideas to life, offering services in design, branding, and other creative fields to enhance your brand's identity.
                            <br /><br />
                            <span className="font-bold">Education and Training:</span> We provide specialized educational and training services to support your professional development and organizational growth.
                        </p>
                    </div>
                </div>
            </div>

            {/* Who We Are Section */}
            <div className="bg-gray-100 p-6">
                <div className="text-center mb-4">
                    <div className="flex justify-center items-center mb-4">
                        <h3 className="text-xs sm:text-sm text-white inline-block bg-black py-2 px-4 rounded-full">
                            Who We Are?
                        </h3>
                    </div>
                    <p className="text-lg sm:text-xl font-semibold leading-8 text-gray-900">
                        About MindMosaic
                    </p>
                </div>
                <div className="flex flex-col sm:flex-row gap-4">
                    <div className="p-6 rounded-lg shadow-md flex-1 bg-indigo-100">
                        <h2 className="text-xl sm:text-2xl font-semibold text-black">
                            About Company
                        </h2>
                        <p className="mt-2 text-sm text-black">
                            MindMosaic, a dynamic organization founded in 2023 by Gaurav Ameta and Nikhil Ameta, is dedicated to providing top-notch outsourcing services. Based in Bruche, England, our company excels in delivering solutions in software and IT, content creation, creative services, and education and training. We are committed to excellence, quality, and customer satisfaction, and we continuously refine our services based on feedback to better serve our clients.
                        </p>
                    </div>

                    <div className="p-6 rounded-lg shadow-md flex-1 bg-indigo-100">
                        <h2 className="text-xl sm:text-2xl font-semibold text-black">
                            Who We Are
                        </h2>
                        <p className="mt-2 text-sm text-black">
                            Founded in 2023, MindMosaic is a premier outsourcing service provider based in Bruche, England. Our team of over 200 professionals excels in delivering customized solutions to streamline business operations globally.
                            <br /><br />
                            <span className="font-bold">Our Mission:</span> To drive business success with efficient and reliable outsourcing services tailored to your needs.
                            <br /><br />
                            <span className="font-bold">Our Expertise:</span> We offer a wide range of services, from administrative support to complex project management, ensuring top-notch quality and client satisfaction.
                            <br /><br />
                            <span className="font-bold">Global Reach:</span> Our services extend worldwide, supporting businesses with innovative solutions and a commitment to excellence.
                        </p>
                    </div>
                </div>
            </div>
        </>
    );
}

export default Page;
