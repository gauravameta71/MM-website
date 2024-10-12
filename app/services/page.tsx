import React from 'react'

const Services = () => {
  return (
    <>
      <div className=" flex flex-col justify-between h-full max-w-screen px-8 p-4 xl:px-0  bg-white">
        <div className="lg:m-4">
          {/* <div className="mb-">
            <a href="/" className="inline-flex items-center px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50">
              <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                <path fillRule="evenodd" d="M7.707 14.707a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l2.293 2.293a1 1 0 010 1.414z" clipRule="evenodd"></path>
              </svg>
              Back
            </a>
          </div> */}
          <div className="text-center">
          <h2 className="mt-2 text-3xl font-extrabold leading-tight text-gray-900">
            Services
          </h2>
          <p className="mb-12 text-lg text-gray-500">
            Here is a few of the awesome Services we provide.
          </p>
          </div>
          <div className="w-full">
            <div className="flex flex-col w-full mb-10 sm:flex-row">

              <div className="w-full mb-10 sm:mb-0 sm:w-1/2">
                <div className="relative h-full ml-0 mr-0 sm:mr-10">
                  <span className="absolute top-0 left-0 w-full h-full mt-1 ml-1 bg-blue-500 rounded-lg"></span>
                  <div className="relative h-full p-5 bg-white border-2 border-blue-500 rounded-lg">
                    <div className="flex items-center -mt-1">
                      <h3 className="my-2 ml-3 text-lg font-bold text-gray-800">
                        Software Development & IT Solutions
                      </h3>
                    </div>
                    <p className="mt-3 mb-1 text-xs font-medium text-blue-500 uppercase">
                      ------------
                    </p>
                    <p className="mb-2 text-gray-600">
                      Elevate your business with our cutting-edge software development and IT solutions. From custom applications to cloud integration, we deliver innovative tech strategies to drive your digital transformation and enhance operational efficiency.
                    </p>
                    <div className="flex flex-wrap gap-6">
                      <a className="relative" href="/software-it-solutions">
                        <span className="absolute top-0 left-0 mt-1 ml-1 h-full w-full rounded bg-black"></span>
                        <span className="fold-bold relative inline-block h-full w-full rounded border-2 border-black bg-white px-3 py-1 text-base font-bold text-black transition duration-100 hover:bg-blue-500 hover:text-gray-100 dark:bg-transparent">
                         Read More
                        </span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* 2 */}

              <div className="w-full mb-10 sm:mb-0 sm:w-1/2">
                <div className="relative h-full ml-0 mr-0 sm:mr-10">
                  <span className="absolute top-0 left-0 w-full h-full mt-1 ml-1 bg-green-500 rounded-lg"></span>
                  <div className="relative h-full p-5 bg-white border-2 border-green-500 rounded-lg">
                    <div className="flex items-center -mt-1">
                      <h3 className="my-2 ml-3 text-lg font-bold text-gray-800">
                        Strategic Content Creation
                      </h3>
                    </div>
                    <p className="mt-3 mb-1 text-xs font-medium text-green-500 uppercase">
                      ------------
                    </p>
                    <p className="mb-2 text-gray-600">
                      Boost your online presence with our expert content creation services. We craft engaging, SEO-optimized content including blog posts, articles, and social media content that resonates with your target audience and drives organic traffic to your website.
                    </p>
                    <div className="flex flex-wrap gap-6">
                      <a className="relative" href="/content-creation-services">
                        <span className="absolute top-0 left-0 mt-1 ml-1 h-full w-full rounded bg-black"></span>
                        <span className="fold-bold relative inline-block h-full w-full rounded border-2 border-black bg-white px-3 py-1 text-base font-bold text-black transition duration-100 hover:bg-green-500 hover:text-gray-100 dark:bg-transparent">
                        Read More
                        </span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* 3 */}

              <div className="w-full mb-10 sm:mb-0 sm:w-1/2">
                <div className="relative h-full ml-0 mr-0 sm:mr-10">
                  <span className="absolute top-0 left-0 w-full h-full mt-1 ml-1 bg-purple-500 rounded-lg"></span>
                  <div className="relative h-full p-5 bg-white border-2 border-purple-500 rounded-lg">
                    <div className="flex items-center -mt-1">
                      <h3 className="my-2 ml-3 text-lg font-bold text-gray-800">
                        Innovative Creative Services
                      </h3>
                    </div>
                    <p className="mt-3 mb-1 text-xs font-medium text-purple-500 uppercase">
                      ------------
                    </p>
                    <p className="mb-2 text-gray-600">
                      Transform your brand with our innovative creative services. From eye-catching graphic design to immersive video production, we bring your vision to life with cutting-edge creativity that captivates your audience and elevates your brand identity.
                    </p>
                    <div className="flex flex-wrap gap-6">
                      <a className="relative" href="/creative-services">
                        <span className="absolute top-0 left-0 mt-1 ml-1 h-full w-full rounded bg-black"></span>
                        <span className="fold-bold relative inline-block h-full w-full rounded border-2 border-black bg-white px-3 py-1 text-base font-bold text-black transition duration-100 hover:bg-purple-500 hover:text-gray-100 dark:bg-transparent">
                        Read More
                        </span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>






              {/* <div className="w-full mb-10 sm:mb-0 sm:w-1/2">
                <div className="relative h-full ml-0 mr-0 sm:mr-10">
                 
                  
                
                </div>
              </div>
 */}








              <div className="w-full sm:w-1/2">
                <div className="relative h-full ml-0 md:mr-10">
                  <span className="absolute top-0 left-0 w-full h-full mt-1 ml-1 bg-purple-500 rounded-lg"></span>
                  <div className="relative h-full p-5 bg-white border-2 border-purple-500 rounded-lg">
                    <div className="flex items-center -mt-1">
                      <h3 className="my-2 ml-3 text-lg font-bold text-gray-800">
                        Dissertation Writing
                      </h3>
                    </div>
                    <p className="mt-3 mb-1 text-xs font-medium text-purple-500 uppercase">
                      ------------
                    </p>
                    <p className="mb-2 text-gray-600">
                      Navigate the complexities of dissertation writing with
                      ease. Trust Mind Mosaic to craft your scholarly opus,
                      ensuring precision, professionalism, and academic
                      excellence every step of the way.
                    </p>
                    <div className="flex flex-wrap gap-6">
                      <a className="relative" href="/dissertation">
                        <span className="absolute top-0 left-0 mt-1 ml-1 h-full w-full rounded bg-black"></span>
                        <span className="fold-bold relative inline-block h-full w-full rounded border-2 border-black bg-white px-3 py-1 text-base font-bold text-black transition duration-100 hover:bg-purple-500 hover:text-gray-100 dark:bg-transparent">
                          Read More
                        </span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex flex-col w-full mb-5 sm:flex-row">
              <div className="w-full mb-10 sm:mb-0 sm:w-1/2">
                <div className="relative h-full ml-0 mr-0 sm:mr-10">
                  <span className="absolute top-0 left-0 w-full h-full mt-1 ml-1 bg-blue-400 rounded-lg"></span>
                  <div className="relative h-full p-5 bg-white border-2 border-blue-400 rounded-lg">
                    <div className="flex items-center -mt-1">
                      <h3 className="my-2 ml-3 text-lg font-bold text-gray-800">
                        Technical Project Writing
                      </h3>
                    </div>
                    <p className="mt-3 mb-1 text-xs font-medium text-blue-400 uppercase">
                      ------------
                    </p>
                    <p className="mb-2 text-gray-600">
                      At Mind Mosaic, we craft precision in every word,
                      delivering technical writing services that bridge
                      complexity with clarity. Let us weave your ideas into
                      impactful narratives that resonate with precision and
                      insight.
                    </p>
                    <div className="flex flex-wrap gap-6">
                      <a className="relative" href="/technical">
                        <span className="absolute top-0 left-0 mt-1 ml-1 h-full w-full rounded bg-black"></span>
                        <span className="fold-bold relative inline-block h-full w-full rounded border-2 border-black bg-white px-3 py-1 text-base font-bold text-black transition duration-100 hover:bg-blue-400 hover:text-gray-100 dark:bg-transparent">
                          Read More
                        </span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
              <div className="w-full mb-10 sm:mb-0 sm:w-1/2">
                <div className="relative h-full ml-0 mr-0 sm:mr-10">
                  <span className="absolute top-0 left-0 w-full h-full mt-1 ml-1 bg-yellow-400 rounded-lg"></span>
                  <div className="relative h-full p-5 bg-white border-2 border-yellow-400 rounded-lg">
                    <div className="flex items-center -mt-1">
                      <h3 className="my-2 ml-3 text-lg font-bold text-gray-800">
                        Research Paper
                      </h3>
                    </div>
                    <p className="mt-3 mb-1 text-xs font-medium text-yellow-400 uppercase">
                      ------------
                    </p>
                    <p className="mb-2 text-gray-600">
                      Elevate your research journey with Mind Mosaics
                      comprehensive Research Paper services. Let us weave
                      excellence into your scholarly endeavors, crafting
                      impactful papers that inspire and innovate.
                    </p>
                    <div className="flex flex-wrap gap-6">
                      <a className="relative" href="/research-paper">
                        <span className="absolute top-0 left-0 mt-1 ml-1 h-full w-full rounded bg-black"></span>
                        <span className="fold-bold relative inline-block h-full w-full rounded border-2 border-black bg-white px-3 py-1 text-base font-bold text-black transition duration-100 hover:bg-yellow-400 hover:text-gray-100 dark:bg-transparent">
                          Read More
                        </span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
              <div className="w-full sm:w-1/2">
                <div className="relative h-full ml-0 md:mr-10">
                  <span className="absolute top-0 left-0 w-full h-full mt-1 ml-1 bg-green-500 rounded-lg"></span>
                  <div className="relative h-full p-5 bg-white border-2 border-green-500 rounded-lg">
                    <div className="flex items-center -mt-1">
                      <h3 className="my-2 ml-3 text-lg font-bold text-gray-800">
                        Blog/Article Writing or Assignment Writing
                      </h3>
                    </div>
                    <p className="mt-3 mb-1 text-xs font-medium text-green-500 uppercase">
                      ------------
                    </p>
                    <p className="mb-2 text-gray-600">
                      Crafting compelling narratives that captivate, inform, and
                      inspire - from blog posts that engage audiences to
                      academic assignments that push boundaries of knowledge.
                    </p>
                    <div className="flex flex-wrap gap-6">
                      <a className="relative" href="/blog-article">
                        <span className="absolute top-0 left-0 mt-1 ml-1 h-full w-full rounded bg-black"></span>
                        <span className="fold-bold relative inline-block h-full w-full rounded border-2 border-black bg-white px-3 py-1 text-base font-bold text-black transition duration-100 hover:bg-green-500 hover:text-gray-100 dark:bg-transparent">
                          Read More
                        </span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Services