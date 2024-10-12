// components/WhoWeAre.js
import React from "react";
import Image from "next/image";
import Head from "next/head";

const WhoWeAre = () => {
    return (
        <>
            <Head>
                <title>Website Design, Deployment & Operation Understanding</title>
                <meta name="description" content="An overview of web design, deployment, and operation with a focus on tools and techniques for effective development." />
                <meta name="keywords" content="web design, web deployment, web operation, web development tools, HTML, CSS, JavaScript, Next.js, ASP.Net" />
            </Head>

            <div className="py-8">
                <div className="mx-auto px-4 sm:px-6 lg:px-8">
                     <div className="flex justify-between">
                      {/*  <div className="mt-2 ml-2">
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
                        </div> */}
                    </div>

                    <div className="lg:text-center">
                        <div className="text-center">
                        <h1 className="mt-6 text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
                            Website Design, Deployment & Operation Understanding
                        </h1>
                        </div>
                    </div>

                    <div className="mt-10">
                        <div className="flex justify-center items-center md:flex-row md:space-x-8">
                            <div className="mb-4 md:w-1/2">



                                <Image
                                    src="https://images.unsplash.com/photo-1457305237443-44c3d5a30b89?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NDR8fHdlYiUyMGRldi58ZW58MHx8MHx8fDA%3D"
                                    alt="Web Development"
                                    width={800}
                                    height={200}  // Original height
                                    className="rounded-xl shadow-2xl h-40 md:h-48 lg:h-60"  // Tailwind height classes
                                />





                            </div>
                        </div>

                        <div className="mt-8">
                            <article>
                                <section className="mb-8">
                                    <h2 className="text-xl font-semibold text-black">Introduction</h2>
                                    <p className="text-gray-600">
                                        The digitalization process requires appropriate applications of web development tools and web applications. In this project, the adequate techniques for mitigating web application-related issues and the implemented processes would be specified and evaluated. Proper client-server tools would be applied for the development of this web application. The associated scenarios of these web deployment processes would be considered and assessed for the adequate development of the web application or website. Appropriate software and programming languages like HTML and CSS would be used for the proper and effective development of that website. A proper framework for that website would be provided for performing the necessary operations correctly by that website.
                                    </p>
                                </section>

                                <section className="mb-8">
                                    <h2 className="text-xl font-semibold text-black">Aims and Objectives</h2>
                                    <h3 className="text-lg font-semibold text-black mt-4">Aim of the Project</h3>
                                    <p className="text-gray-600">
                                        The main aim of the project is to develop an adequate web application or website to conduct the different academic functions of an educational institute smoothly. That website should have a proper “key violation error” detecting process to direct the exams of that institute for their students accurately.
                                    </p>
                                    <h3 className="text-lg font-semibold text-black mt-4">Objectives</h3>
                                    <ul className="list-disc list-inside text-gray-600">
                                        <li>To develop an adequate web application or website to conduct the different academic functions of an educational institute without any obstruction.</li>
                                        <li>To implement a proper “key violation error” detecting process to direct the exams of that institute for their students accurately.</li>
                                        <li>To develop and implement an adequate framework for that website by using proper programming languages like HTML and CSS.</li>
                                        <li>To discuss and explain the improvisation process of that website.</li>
                                        <li>To specify and evaluate the functional and non-functional requirements of the website.</li>
                                    </ul>
                                </section>

                                <section className="mb-8">
                                    <h2 className="text-xl font-semibold text-black">Part 1</h2>
                                    <p className="text-gray-600">
                                        Proper software applications have been developed for the removal of the “key violation error” of that website. CSS and HTML have been used for the detection of these errors and necessary modifications of the structural framework of that website.
                                    </p>
                                </section>

                                <section className="mb-8">
                                    <h2 className="text-xl font-semibold text-black">Part 2</h2>
                                    <p className="text-gray-600 font-semibold">
                                        Use of the NextJS/ReactJS/ASP. Net etc frameworks
                                    </p>
                                    <p className="text-gray-600">
                                        The website and its different functions could be established with the proper utilization of the ASP.Net and other frameworks. These frameworks provide an appropriate environment for building excellent websites. In this framework, different programming languages like CSS, HTML, and JavaScript could be used as per the requirements. The Web APIs could also be created for using “real-time technologies” properly. ASP.Net Core, an alternative to the ASP.Net framework, generally offers multiple frameworks for creating effective web applications (Lwakatare et al., 2019). Usually, three frameworks are enough for providing maturity and stability for the structure of these web applications. There would be certain benefits to choosing the framework of ASP.Net. The combination of the programming assets for building skills, knowledge, and experience for development would be essential. The approach for the development of this web application should be comfortable enough for fulfilling these necessary functions of that website. Adequate website tools should also be applied for the proper development and programming processes. Appropriate libraries should be used for developing control over the markup of encapsulated HTML. For single-page application development, this framework would be efficient and adequate.
                                    </p>
                                </section>

                                <section className="mb-8">
                                    <h2 className="text-xl font-semibold text-black">Improvisation Process of the Website</h2>
                                    <p className="text-gray-600">
                                        Adequate processes of development and improvisation of this website have been selected for this project. The “Hypertext Markup Language” (HTML) and Cascading Style Sheets (CSS) have been used for this web page development process. These are two of the “core technologies” for the creation of web pages. The structure of these pages could be provided by HTML, and aural and visual layouts could be provided by CSS for various devices. There would be an adequate use of scripting and graphics for creating better displays for the website. The basic structure and layout for a website could be properly developed with the effective use of these web development tools. The structure of the page could also be properly described and modified with the suitable applications of HTML. These web design tools could be used for the accurate creation of web pages and applications. The dynamic nature of the website could be maintained by these web development tools properly. Effective improvisation of this website could be done with the proper evaluation and mitigation of certain errors in that website. The functions of the web pages could be appropriately established with the accurate use of these web development tools.
                                    </p>
                                </section>
                            </article>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default WhoWeAre;
