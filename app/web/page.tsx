// components/WhoWeAre.js
import React from "react";
import Image from "next/image";

const Web = () => {
    return (
        <div className="bg-gray-50 py-1 p-4">

            {/* <div className="flex justify-between">
                <div className="mt-2 ml-2">
                    <a
                        href="/sample"
                        className="inline-flex items-center px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50"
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
                        className="inline-flex items-center px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50"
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


            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6">
                <div className="text-center">
                    <h2 className="text-4xl font-extrabold text-gray-900 sm:text-5xl">
                        WEB APPLICATION DEVELOPMENT
                    </h2>
                </div>

                <div className="mt-16">
                    <div className="flex justify-center">
                        <div className="w-full md:w-2/3 lg:w-1/2">
                            <Image
                                src="https://images.unsplash.com/photo-1583508915901-b5f84c1dcde1"
                                alt="Web Development"
                                width={800}
                                height={200}  // Original height
                                className="rounded-xl shadow-2xl h-40 md:h-48 lg:h-60"  // Tailwind height classes
                            />
                        </div>

                    </div>

                    <div className="mt-16 space-y-12">
                        <section>
                            <h3 className="text-2xl font-bold text-gray-900 mb-4">Introduction</h3>
                            <p className="text-gray-600 leading-relaxed">
                                In the evolving landscape of online shopping, our website offers a seamless experience for users in the UK who seek convenient access to a diverse array of materials. With a user-friendly design, individuals can easily sign in and explore the rich content available on our platform. Our dedicated team ensures the continuous maintenance and enhancement of the server, making both major and minor improvements to provide an optimal online shopping experience. Embracing the shift towards online platforms, our website caters to the growing demand for accessibility and convenience. As the world moves towards a more interconnected digital space, our platform allows users to effortlessly access a variety of materials from the comfort of their homes. Join us on this online journey to explore and engage with a plethora of content, bringing the convenience of shopping and information access right to your fingertips.
                            </p>
                        </section>

                        <section>
                            <h3 className="text-2xl font-bold text-gray-900 mb-4">Design</h3>

                            <div className="mb-8">
                                <h4 className="text-xl font-semibold text-gray-900 mb-4">1. Home Page</h4>
                                <div className="flex justify-center items-center">
                                    <Image
                                        src="https://unbounce.com/photos/landing-page-vs-microsite-wireframe.jpg"
                                        alt="Home Page Design"
                                        width={800}
                                        height={400}
                                        className="rounded-lg shadow-lg h-96"
                                    />
                                </div>

                                <ul className="mt-4 space-y-2 text-gray-600">
                                    <li>• Header</li>
                                    <li>• Hero Section</li>
                                    <li>• Featured Products</li>
                                    <li>• Special Offers</li>
                                    <li>• Testimonials</li>
                                    <li>• Footer</li>
                                </ul>
                            </div>

                            <div className="mb-8">
                                <h4 className="text-xl font-semibold text-gray-900 mb-4">2. Product Pages</h4>
                                <div className="flex justify-center items-center">
                                    <Image
                                        src="https://lokalise.com/blog/wp-content/webp-express/webp-images/doc-root/wp-content/uploads/2021/07/Figma.png.webp"
                                        alt="Product Pages Design"
                                        width={800}
                                        height={400}
                                        className="rounded-lg shadow-lg h-96"
                                    />
                                </div>
                                <ul className="mt-4 space-y-2 text-gray-600">
                                    <li>• Product Listings</li>
                                    <li>• Product Details</li>
                                    <li>• Related Products</li>
                                </ul>
                            </div>

                            <div className="mb-8">
                                <h4 className="text-xl font-semibold text-gray-900 mb-4">3. User Account</h4>
                                <div className="flex justify-center items-center">
                                    <Image
                                        src="https://cdn.dribbble.com/userupload/4453837/file/original-7eee037bc145e5f0ef3787dad1912fb5.jpg?resize=2048x1536&vertical=center"
                                        alt="Product Pages Design"
                                        width={800}
                                        height={400}
                                        className="rounded-lg shadow-lg h-96"
                                    />
                                </div>

                                <ul className="mt-4 space-y-2 text-gray-600">
                                    <li>• Sign In/Sign Up</li>
                                    <li>• User Dashboard</li>
                                </ul>
                            </div>

                            <div className="mb-8">
                                <h4 className="text-xl font-semibold text-gray-900 mb-4">4. Cart and Checkout</h4>
                                <div className="flex justify-center items-center">
                                    <Image
                                        src="https://cdn.dribbble.com/users/1642227/screenshots/5659824/058_shopping_cart.png"
                                        alt="Cart and Checkout Design"
                                        width={800}
                                        height={400}
                                        className="rounded-lg shadow-lg h-96"
                                    />
                                </div>

                                <ul className="mt-4 space-y-2 text-gray-600">
                                    <li>• Shopping Cart</li>
                                    <li>• Checkout Process</li>
                                </ul>
                            </div>

                            <div className="mb-8">
                                <h4 className="text-xl font-semibold text-gray-900 mb-4">5. Responsive Design</h4>
                                <div className="flex justify-center items-center">
                                    <Image
                                        src="https://kinsta.com/wp-content/uploads/2020/08/responsive-adaptive-design.png"
                                        alt="Responsive Design"
                                        width={800}
                                        height={400}
                                        className="rounded-lg shadow-lg h-96"
                                    />
                                </div>

                            </div>

                            <div className="mb-8">
                                <h4 className="text-xl font-semibold text-gray-900 mb-4">6. UK-Centric Features</h4>
                                <ul className="mt-4 space-y-2 text-gray-600">
                                    <li>• Currency and Measurement</li>
                                    <li>• Shipping Information</li>
                                    <li>• Customer Support</li>
                                </ul>
                            </div>

                            <div className="mb-8">
                                <h4 className="text-xl font-semibold text-gray-900 mb-4">7. Legal and Trust Indicators</h4>
                                <ul className="mt-4 space-y-2 text-gray-600">
                                    <li>• Privacy Policy and Terms of Service</li>
                                    <li>• Trust Badges</li>
                                </ul>
                            </div>

                            <div className="mb-8">
                                <h4 className="text-xl font-semibold text-gray-900 mb-4">8. Marketing and SEO</h4>
                                <ul className="mt-4 space-y-2 text-gray-600">
                                    <li>• Blog Section</li>
                                    <li>• SEO Optimization</li>
                                </ul>
                            </div>
                        </section>

                        <section>
                            <h3 className="text-2xl font-bold text-gray-900 mb-4">Challenges</h3>
                            <ul className="space-y-4 text-gray-600 mb-14">
                                <li>• Providing a friendly user experience so that users find it appealing for them, it should not be complicated as there will be problems for many users and it will lessen the popularity of the application.</li>
                                <li>• Integration should be present inside the website as there can be many demands coming in the future from users. And it can be fulfilled if the website has a proper integration system.</li>
                                <li>• The personal data of the user should be protected at any cost. Implementing a proper security system is mandatory at the time of creation. Users will provide their card details and other information thus protecting them properly will help a user to trust the website.</li>
                                <li>• The website should consist of sustainability so that it can be accessed in every device, starting from a desktop to a mobile device. Should be compatible to be implemented in any device.</li>
                            </ul>
                        </section>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Web;