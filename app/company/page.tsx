import React from 'react';
import Image from 'next/image';

const Page = () => {
    return (
        <>
            {/* Heading */}
            <div className="flex items-center pt-28  text-white py-4 px-4 md:px-8">
                {/* Back Button (commented out) */}
            </div>

            <div className="mb-4 pl-6">
                <div className="text-center">
                <h2 className="text-3xl font-extrabold leading-tight text-gray-900">
                    Expert Outsourcing Solutions
                </h2>
                <p className="mb-12 text-lg text-gray-500">
                    Elevate your business with our comprehensive range of professional outsourcing services.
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
                            Unlock efficiency with our tailored outsourcing services.
                        </h2>
                        <p className="mt-4 text-sm text-gray-500">
                            From content creation to administrative support, we've got you covered.
                        </p>
                    </div>

                    <div className="mt-8 flex flex-col sm:flex-row sm:space-x-8">
                        <div className="mb-6 sm:w-1/2">
                            <Image
                                src="/assets/wrw3.png"
                                alt="Outsourcing Services"
                                layout="responsive"
                                width={700}
                                height={400}
                                className="object-cover object-center rounded-lg shadow-lg"
                            />
                        </div>
                        <div className="mb-6 sm:w-1/2">
                            <Image
                                src="/assets/wrw2.jpg"
                                alt="Professional Support"
                                layout="responsive"
                                width={700}
                                height={600}
                                className="object-cover object-center rounded-lg shadow-lg"
                            />
                        </div>
                    </div>

                    <div className="bg-gray-100 p-6 rounded-lg shadow-lg mt-8">
                        <h1 className="text-lg sm:text-xl font-bold text-center text-black">
                            Choose Us for Seamless Business Growth!
                        </h1>
                        <p className="mt-4 text-gray-700 text-center text-sm">
                            We are your trusted partner in achieving business success through efficient and reliable outsourcing solutions.
                        </p>
                    </div>
                </div>
            </section>

            {/* What We Do Section */}
            <div className="bg-gray-100 p-4">
                <div className="max-w-screen-lg mx-auto">
                    <div className="bg-indigo-100 p-6 rounded-lg shadow-md">
                        <h2 className="text-xl sm:text-2xl font-bold text-black pb-4">
                            Our Services
                        </h2>
                        <p className="text-sm text-black">
                            We specialize in providing comprehensive outsourcing solutions across various domains:
                            <br /><br />
                            <span className="font-bold">Content Creation:</span> High-quality writing, editing, and multimedia production to effectively communicate your message.
                            <br /><br />
                            <span className="font-bold">Administrative Support:</span> Efficient handling of day-to-day tasks, allowing you to focus on core business activities.
                            <br /><br />
                            <span className="font-bold">IT Services:</span> Cutting-edge technology solutions, from software development to IT support, ensuring seamless operations.
                            <br /><br />
                            <span className="font-bold">Creative Design:</span> Innovative design services to enhance your brand identity and visual communication.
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
                        About Our Company
                    </p>
                </div>
                <div className="flex flex-col sm:flex-row gap-4">
                    <div className="p-6 rounded-lg shadow-md flex-1 bg-indigo-100">
                        <h2 className="text-xl sm:text-2xl font-semibold text-black">
                            Our Expertise
                        </h2>
                        <p className="mt-2 text-sm text-black">
                        Moryn Network is a leading outsourcing company dedicated to delivering high-quality, customized solutions across a wide range of industries. Our team of experts is committed to providing innovative, efficient, and scalable services that meet the unique needs of businesses worldwide. We leverage advanced technology, industry best practices, and a client-centric approach to ensure top-tier quality and customer satisfaction. At Moryn Network, we continuously refine our offerings based on valuable client feedback to help your business thrive in a competitive global market. Partner with us for reliable, cost-effective outsourcing solutions that drive growth and success.                        </p>
                    </div>

                    <div className="p-6 rounded-lg shadow-md flex-1 bg-indigo-100">
                        <h2 className="text-xl sm:text-2xl font-semibold text-black">
                            Our Mission
                        </h2>
                        <p className="mt-2 text-sm text-black">
                            Our mission is to drive business success with efficient and reliable outsourcing services tailored to your needs.
                            <br /><br />
                            <span className="font-bold">Global Reach:</span> We support businesses worldwide with innovative solutions and a commitment to excellence.
                            <br /><br />
                            <span className="font-bold">Client-Centric Approach:</span> We prioritize understanding your unique requirements to deliver customized outsourcing solutions.
                            <br /><br />
                            <span className="font-bold">Continuous Improvement:</span> We stay at the forefront of industry trends to provide cutting-edge outsourcing services.
                        </p>
                    </div>
                </div>
            </div>
        </>
    );
}

export default Page;