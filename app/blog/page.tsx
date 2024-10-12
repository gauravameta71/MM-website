import React from 'react'

const Page = () => {
  return (
    <>
      <header className="bg-white">
        <div className="text-slate-700 relative flex max-w-screen-xl flex-col overflow-hidden px-4 py-4 md:mx-auto md:flex-row md:items-center">
          <input type="checkbox" className="peer hidden" id="navbar-open" />
          <label className="absolute top-5 right-7 cursor-pointer md:hidden" htmlFor="navbar-open">
            <span className="sr-only">Toggle Navigation</span>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </label>
        </div>
      </header>

      <main>
      <div className="mb-">
            <a href="/" className="inline-flex items-center px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50">
              <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                <path fillRule="evenodd" d="M7.707 14.707a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l2.293 2.293a1 1 0 010 1.414z" clipRule="evenodd"></path>
              </svg>
              Back
            </a>
          </div>
        <article>
        
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className=" absolute top-0 left-0  h-96 w-full object-cover" src="https://images.unsplash.com/photo-1554774853-aae0a22c8aa4?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Outsourcing Solutions" />
          <header className="mx-auto mt-40 max-w-screen-lg rounded-t-lg bg-white pt-16 text-center shadow-lg relative">
            
            <p className="text-gray-500">Published August 2, 2024</p>
            <h1 className="mt-2 text-4xl font-bold text-gray-900 sm:text-5xl">Maximize Your Business Efficiency</h1>
            <p className="mt-6 text-lg text-gray-700">Expert Outsourcing Solutions for Software, IT, and Content Creation</p>
            
            
          </header>

          <div className="mx-auto max-w-screen-lg space-y-12 rounded-b-lg bg-white px-8 pt-10 pb-20 font-serif text-lg tracking-wide text-gray-700 sm:shadow-lg">
            <h2 className="text-2xl font-semibold">Why Outsourcing is Key to Your Business Growth</h2>
            <blockquote className="max-w-lg border-l-4 px-4">
               {/* eslint-disable-next-line react/no-unescaped-entities */}
              "Outsourcing has transformed our business processes, enabling us to focus on our core strengths while experts handle the rest."
              <span className="whitespace-nowrap text-sm">— Alex Johnson, CEO of Tech Solutions</span>
            </blockquote>
             {/* eslint-disable-next-line react/no-unescaped-entities */}
            <p>In today's competitive market, outsourcing has become an essential strategy for businesses looking to optimize their operations. By delegating specific tasks to experts, companies can focus on their core competencies and achieve better results.</p>
             {/* eslint-disable-next-line react/no-unescaped-entities */}
            <p>Our outsourcing services in software development, IT support, and content creation are designed to provide you with the expertise and resources you need. Whether you're looking to develop a custom software solution, streamline your IT infrastructure, or create engaging content, our team of professionals is here to help.</p>
          </div>
        </article>
      </main>

      <div className="w-fit mx-auto mt-10 flex space-x-2">
        <div className="h-0.5 w-2 bg-gray-600"></div>
        <div className="h-0.5 w-32 bg-gray-600"></div>
        <div className="h-0.5 w-2 bg-gray-600"></div>
      </div>

      <aside aria-label="Recent Posts" className="mx-auto mt-10 max-w-screen-xl py-20">
        <div className="mx-auto max-w-screen-xl px-4 md:px-8">
          <div className="mb-10 md:mb-16">
            <h2 className="mb-4 text-center text-2xl font-bold text-gray-800 md:mb-6 lg:text-3xl">Latest Insights</h2>
            <p className="mx-auto max-w-screen-md text-center text-gray-500 md:text-lg">Discover the latest trends and insights in outsourcing, software development, IT services, and content creation.</p>
          </div>
          <div className="grid gap-8 sm:grid-cols-2 sm:gap-12 lg:grid-cols-2 xl:grid-cols-2 xl:gap-16">
            <article className="flex flex-col items-center gap-4 md:flex-row lg:gap-6">
              <a href="#" className="group shrink-0 relative block h-56 w-full self-start overflow-hidden rounded-lg bg-gray-100 shadow-lg md:h-24 md:w-24 lg:h-40 lg:w-40">
                 {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="https://images.unsplash.com/photo-1585079542156-2755d9c8a094?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fHNvZnR3YXJlJTIwZGV2ZWxvcG1lbnR8ZW58MHx8MHx8fDA%3D" loading="lazy" alt="Software Outsourcing" className="group-hover:scale-110 absolute inset-0 h-full w-full object-cover object-center transition duration-200" />
              </a>

              <div className="flex flex-col gap-2">
                <span className="text-sm text-gray-400">August 2, 2024</span>

                <h2 className="text-xl font-bold text-gray-800">
                  <a href="/blog-page" className="active:text-indigo-600 transition duration-100 hover:text-indigo-500">The Future of Software Outsourcing</a>
                </h2>

                <p className="text-gray-500">Explore how software outsourcing is evolving and what it means for businesses looking to leverage technology.</p>

                <div>
                  <a href="/blog-page" className="active:text-indigo-700 font-semibold text-indigo-500 transition duration-100 hover:text-indigo-600">Read more</a>
                </div>
              </div>
            </article>

            <article className="flex flex-col items-center gap-4 md:flex-row lg:gap-6">
              <a href="#" className="group shrink-0 relative block h-56 w-full self-start overflow-hidden rounded-lg bg-gray-100 shadow-lg md:h-24 md:w-24 lg:h-40 lg:w-40">
                 {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="https://images.unsplash.com/photo-1573166584647-2c1366f9b219?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NDd8fElUfGVufDB8fDB8fHww" loading="lazy" alt="IT Services" className="group-hover:scale-110 absolute inset-0 h-full w-full object-cover object-center transition duration-200" />
              </a>

              <div className="flex flex-col gap-2">
                <span className="text-sm text-gray-400">August 2, 2024</span>

                <h2 className="text-xl font-bold text-gray-800">
                  <a href="/blog-page1" className="active:text-indigo-600 transition duration-100 hover:text-indigo-500">IT Outsourcing: Trends and Best Practices</a>
                </h2>

                <p className="text-gray-500">Learn about the latest trends in IT outsourcing and how to choose the right partner for your business needs.</p>

                <div>
                  <a href="/blog-page1" className="active:text-indigo-700 font-semibold text-indigo-500 transition duration-100 hover:text-indigo-600">Read more</a>
                </div>
              </div>
            </article>
            {/* /Article */}

            {/* Article */}
            <article className="flex flex-col items-center gap-4 md:flex-row lg:gap-6">
              <a href="#" className="group shrink-0 relative block h-56 w-full self-start overflow-hidden rounded-lg bg-gray-100 shadow-lg md:h-24 md:w-24 lg:h-40 lg:w-40">
                 {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="https://images.unsplash.com/photo-1592188627153-8157de983392?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDR8fHxlbnwwfHx8fHw%3D" loading="lazy" alt="Content Creation" className="group-hover:scale-110 absolute inset-0 h-full w-full object-cover object-center transition duration-200" />
              </a>

              <div className="flex flex-col gap-2">
                <span className="text-sm text-gray-400">August 2, 2024</span>

                <h2 className="text-xl font-bold text-gray-800">
                  <a href="/blog-page2" className="active:text-indigo-600 transition duration-100 hover:text-indigo-500">The Art of Content Creation</a>
                </h2>

                <p className="text-gray-500">Discover how quality content can enhance your brand and drive engagement with your target audience.</p>

                <div>
                  <a href="blog-page2" className="active:text-indigo-700 font-semibold text-indigo-500 transition duration-100 hover:text-indigo-600">Read more</a>
                </div>
              </div>
            </article>

          </div>
        </div>
      </aside>
    </>
  )
}

export default Page
