"use client"
import React, { useState, useEffect } from 'react';

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    contact: '',
    needs: '',
    message: '',
  });

  useEffect(() => {
    // Check if the form was submitted and the user returned
    const wasSubmitted = sessionStorage.getItem('formSubmitted');
    if (wasSubmitted) {
      // Reset the flag
      sessionStorage.removeItem('formSubmitted');
      // Reset the form fields
      setFormData({
        name: '',
        email: '',
        contact: '',
        needs: '',
        message: '',
      });
    }
  }, []);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Set a flag in sessionStorage to indicate that the form was submitted
    sessionStorage.setItem('formSubmitted', 'true');

    // Use e.currentTarget to submit the form
    (e.currentTarget as HTMLFormElement).submit();
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="container mx-auto p-4 t-[300px] sm:p-6 lg:p-8">
      <div className="flex justify-center items-center mb-6">
        <h3 className="text-xs sm:text-sm md:text-base lg:text-xs xl:text-xs text-white inline-block bg-black py-2 px-4 rounded-full">
          Contact Us
        </h3>
      </div>

      <h1 className="text-3xl sm:text-4xl font-bold mb-6 mt-4 text-center">
        Boost Your Business Efficiency with Our <span className="text-indigo-600">Outsourcing Solutions</span>
      </h1>

      <p className="mb-8 text-gray-600 text-center">
        Fill out our quick inquiry form to receive a customized outsourcing proposal. Our team of experts will analyze your needs and provide a tailored solution to enhance your operations and reduce costs.
      </p>

      <div className="flex flex-wrap -mx-2 mb-8">
        <div className="w-full md:w-1/2 px-2 mb-4">
          <div className="flex items-center mb-2">
            <span className="bg-purple-100 p-2 rounded-full mr-2">
              <svg className="w-5 h-5 md:w-6 md:h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </span>
            <span className="text-sm md:text-base">Address</span>
          </div>
          <p className="text-gray-600 text-sm md:text-base">Remote Operations, Bruch, Warrington, England</p>
        </div>
        <div className="w-full md:w-1/2 px-2 mb-4">
          <div className="flex items-center mb-2">
            <span className="bg-purple-100 p-2 rounded-full mr-2">
              <svg className="w-5 h-5 md:w-6 md:h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </span>
            <span className="text-sm md:text-base">Email</span>
          </div>
          <p className="text-gray-600 text-sm md:text-base">gaurav@themindmosaic.com</p>
        </div>
        <div className="w-full md:w-1/2 px-2 mb-4">
          <div className="flex items-center mb-2">
            <span className="bg-purple-100 p-2 rounded-full mr-2">
              <svg className="w-5 h-5 md:w-6 md:h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
            </span>
            <p className="text-sm md:text-base">Whatsapp</p>
          </div>
          <p className="text-gray-600 text-sm md:text-base">+44 330 822 5951 Or +44 330 822 5961</p>
        </div>
        <div className="w-full md:w-1/2 px-2 mb-4">
          <div className="flex items-center mb-2">
            <span className="bg-purple-100 p-2 rounded-full mr-2">
              <svg className="w-5 h-5 md:w-6 md:h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
            </span>
            <span className="text-sm md:text-base">Contact</span>
          </div>
          <p className="text-gray-600 text-sm md:text-base">+44 843 122 8161 </p>
        </div>
      </div>

      <form
        className="bg-white p-6 rounded-lg shadow-lg border border-gray-200"
        action="https://formspree.io/f/xrbzqawl"
        method="POST"
        encType="multipart/form-data"
        onSubmit={handleSubmit}
      >
        <div className="flex flex-wrap -mx-2 mb-4">
          <div className="w-full md:w-1/2 px-2 mb-4">
            <label className="block mb-2 text-sm md:text-base" htmlFor="fullName">Full Name</label>
            <input
              className="w-full p-2 border rounded text-sm md:text-base"
              name="name"
              type="text"
              id="fullName"
              placeholder="Enter Your Full Name"
              value={formData.name}
              onChange={handleChange}
            />
          </div>
          <div className="w-full md:w-1/2 px-2 mb-4">
            <label className="block mb-2 text-sm md:text-base" htmlFor="email">Email</label>
            <input
              className="w-full p-2 border rounded text-sm md:text-base"
              name="email"
              type="email"
              id="email"
              placeholder="Enter Your Email"
              value={formData.email}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="mb-4">
          <label className="block mb-2 text-sm md:text-base" htmlFor="contact">Contact</label>
          <input
            className="w-full p-2 border rounded text-sm md:text-base"
            type="tel"
            name="contact"
            id="contact"
            placeholder="Enter your Contact Number"
            value={formData.contact}
            onChange={handleChange}
          />
        </div>
        <div className="mb-4">
          <label className="block mb-2 text-sm md:text-base" htmlFor="expertise">Outsourcing Needs</label>
          <select
            className="w-full p-2 border rounded text-sm md:text-base"
            name="needs"
            id="expertise"
            value={formData.needs}
            onChange={handleChange}
          >
            <option value="">Select your primary outsourcing needs</option>
            <option value="IT Services">IT Services</option>
            <option value="BPO">BPO</option>
            <option value="Creative & Design">Creative & Design</option>
            <option value="Digital Marketing">Digital Marketing</option>
            <option value="Writing & Content">Writing & Content</option>
            <option value="Engineering & CAD">Engineering & CAD</option>
            <option value="Legal">Legal</option>
            <option value="Education">Education</option>
            <option value="Financial">Financial</option>
            <option value="Real Estate">Real Estate</option>
          </select>
        </div>
        <div className="mb-4">
          <label className="block mb-2 text-sm md:text-base" htmlFor="message">Message</label>
          <textarea
            className="w-full p-2 border rounded text-sm md:text-base"
            name="message"
            id="message"
            rows={4}
            placeholder="Tell us about your outsourcing requirements"
            value={formData.message}
            onChange={handleChange}
          ></textarea>
        </div>
        <button className="w-full bg-indigo-600 text-white py-2 px-4 rounded hover:bg-indigo-700 text-sm md:text-base" type="submit">
          Send
        </button>
      </form>
    </div>
  );
};

export default ContactForm;

