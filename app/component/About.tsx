import Image from 'next/image'
import React from 'react'

const AboutUs: React.FC = () => {
  return (
    <section className="py-4 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <div className="flex justify-center items-center">
            <h3 className="text-xs sm:text-sm md:text-base lg:text-sm xl:text-sm text-white inline-block bg-black py-2 px-4 rounded-full">
              About Us
            </h3>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center md:justify-between mb-12">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 text-center md:text-left">
            Outsourcing and Outstaffing Solutions for <span className="text-indigo-600">Sustainable Business Growth</span>
          </h1>
          <div className="md:w-full mt-4 md:mt-0">
            <p className="text-base sm:text-lg md:text-lg text-gray-700 mb-4">
              Our company specializes in providing top-notch outsourcing and outstaffing solutions designed to help your business thrive. With our extensive network of skilled professionals and a focus on efficiency, we deliver high-quality results that drive sustainable growth.
            </p>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-start md:justify-between">
          <div className="md:w-1/2 mt-10 md:mb-0">
            <Image 
              src="/a1.jpg" 
              alt="About Us Image" 
              width={500} 
              height={500} 
              className="rounded-lg w-full h-auto"
            />
          </div>
          <div className="md:w-1/2 md:ml-8">
            <div className="bg-white p-6 sm:p-8 rounded-lg shadow-md">
              <h3 className="text-xl sm:text-2xl font-bold text-indigo-600 mb-4">FAQ</h3>
              <div className="space-y-4">
                {[
                  { question: 'How can outsourcing benefit my business?', answer: 'Outsourcing can help your business reduce costs, access specialized skills, and improve efficiency by allowing you to focus on your core activities while we handle the rest. Our services are tailored to provide support in IT and software, education and training, and creative fields.' },
                  { question: 'What IT and software services do you offer?', answer: 'We offer a comprehensive range of IT and software services including software development, IT support, systems integration, and cybersecurity solutions. Our team of experts ensures that your technology infrastructure is robust and secure.' },
                  { question: 'What services do you provide in education and training?', answer: 'In the education and training sector, we offer curriculum development, e-learning solutions, training program management, and professional development services. Our goal is to enhance learning outcomes through innovative and effective training methodologies.' },
                  { question: 'What creative services do you provide?', answer: 'Our creative services include graphic design, content creation, digital marketing, and branding. We help businesses build strong and engaging brands that resonate with their target audience.' },
                  { question: 'How do you ensure quality in your services?', answer: 'Quality is our top priority. We have a rigorous vetting process for our professionals, and we continuously monitor and evaluate performance to ensure the highest standards are maintained. Our commitment to quality ensures that we deliver exceptional results for our clients.' },
                  
                ].map(({ question, answer }) => (
                  <details key={question} className="p-4 border rounded-lg">
                    <summary className="cursor-pointer text-base sm:text-lg font-semibold">{question}</summary>
                    <p className="text-gray-700 mt-2">{answer}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default AboutUs
