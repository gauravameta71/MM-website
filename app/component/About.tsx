import Image from 'next/image'
import React from 'react'

const AboutUs: React.FC = () => {
  return (
    <section className=" bg-gray-50">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <div className="text-center ">
          <span className="text-xs uppercase tracking-wider font-medium text-gray-900 bg-gray-100 px-4 py-2 rounded-full">
            About Us
          </span>
          <div className="mt-6 max-w-4xl mx-auto">
            <h2 className="text-3xl font-light text-gray-900 mb-6">
              Outsourcing and Outstaffing Solutions for{' '}
              <span className="font-medium text-black">Sustainable Business Growth</span>
            </h2>
            <p className="text-gray-600 leading-relaxed">
              Our company specializes in providing top-notch outsourcing and outstaffing solutions designed to help your business thrive. With our extensive network of skilled professionals and a focus on efficiency, we deliver high-quality results that drive sustainable growth.
            </p>
          </div>
        </div>

        {/* Content */}
        <div className="grid md:grid-cols-2 mt-6 gap-12 items-start">
          {/* Image */}
          <div className="relative h-[400px] rounded-lg overflow-hidden">
            <Image 
              src="/a1.jpg" 
              alt="About Us Image" 
              layout="fill"
              objectFit="cover"
              className="transition-transform duration-300 hover:scale-105"
            />
          </div>

          {/* FAQ Section */}
          <div className="bg-white rounded-lg p-8">
            <h3 className="text-xl font-medium text-gray-900 mb-6">Frequently Asked Questions</h3>
            <div className="space-y-4">
              {[
                {
                  question: 'How can outsourcing benefit my business?',
                  answer: 'Outsourcing can help your business reduce costs, access specialized skills, and improve efficiency by allowing you to focus on your core activities while we handle the rest. Our services are tailored to provide support in IT and software, education and training, and creative fields.'
                },
                {
                  question: 'What IT and software services do you offer?',
                  answer: 'We offer a comprehensive range of IT and software services including software development, IT support, systems integration, and cybersecurity solutions. Our team of experts ensures that your technology infrastructure is robust and secure.'
                },
                {
                  question: 'What services do you provide in education and training?',
                  answer: 'In the education and training sector, we offer curriculum development, e-learning solutions, training program management, and professional development services. Our goal is to enhance learning outcomes through innovative and effective training methodologies.'
                },
                {
                  question: 'What creative services do you provide?',
                  answer: 'Our creative services include graphic design, content creation, digital marketing, and branding. We help businesses build strong and engaging brands that resonate with their target audience.'
                },
                {
                  question: 'How do you ensure quality in your services?',
                  answer: 'Quality is our top priority. We have a rigorous vetting process for our professionals, and we continuously monitor and evaluate performance to ensure the highest standards are maintained. Our commitment to quality ensures that we deliver exceptional results for our clients.'
                }
              ].map(({ question, answer }, index) => (
                <details 
                  key={index} 
                  className="group border-b border-gray-100 pb-4 transition-all"
                >
                  <summary className="flex cursor-pointer items-center justify-between py-2">
                    <span className="text-sm font-medium text-gray-900">{question}</span>
                    <span className="ml-6 shrink-0 text-gray-400">+</span>
                  </summary>
                  <p className="mt-3 text-sm text-gray-600 leading-relaxed pr-8">
                    {answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default AboutUs