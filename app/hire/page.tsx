"use client";
import React, { useState } from 'react';

const OutsourcingServiceForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    companyName: '',
    email: '',
    phone: '',
    serviceRequired: '',
    projectDetails: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    // Example of form submission logic
    try {
      const response = await fetch('https://formspree.io/f/xrbzqawl', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        alert('Form submitted successfully!');
        setFormData({ name: '', companyName: '', email: '', phone: '', serviceRequired: '', projectDetails: '' });
      } else {
        alert('Form submission failed. Please try again.');
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      alert('An error occurred. Please try again later.');
    }
  };

  return (
    <div className="min-h-screen relative flex items-center pt-28 justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="absolute inset-0  opacity-30" style={{ backdropFilter: 'blur(8px)' }}></div>
      <div className="max-w-2xl w-full space-y-8 bg-white p-6 sm:p-10 rounded-xl shadow-2xl relative z-10">
        <div>
          <h2 className="mt-6 text-center text-2xl sm:text-3xl font-extrabold text-gray-900">
            Request Our Outsourcing Services
          </h2>
          <p className="mt-2 text-center text-xs sm:text-sm text-gray-600">
            Tell us about your project and how we can help you
          </p>
        </div>
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="rounded-md shadow-sm -space-y-px">
            {[
              { id: 'name', label: 'Your Name', type: 'text', placeholder: 'Enter Your Name', required: true },
              { id: 'companyName', label: 'Company Name', type: 'text', placeholder: 'Enter Your Company Name', required: true },
              { id: 'email', label: 'Email address', type: 'email', placeholder: 'Enter Your Email', required: true },
              { id: 'phone', label: 'Phone Number', type: 'tel', placeholder: '+44 (555) 123-4567', required: true },
            ].map(({ id, label, type, placeholder, required }) => (
              <div className="mb-4" key={id}>
                <label htmlFor={id} className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
                <input
                  id={id}
                  name={id}
                  type={type}
                  required={required}
                  className="appearance-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 focus:z-10 text-sm sm:text-base"
                  placeholder={placeholder}
                  value={formData[id as keyof typeof formData]}
                  onChange={handleChange}
                />
              </div>
            ))}
            <div className="mb-4">
              <label htmlFor="serviceRequired" className="block text-sm font-medium text-gray-700 mb-1">Service Required</label>
              <select
                id="serviceRequired"
                name="serviceRequired"
                required
                className="appearance-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 focus:z-10 text-sm sm:text-base"
                value={formData.serviceRequired}
                onChange={handleChange}
              >
                <option value="">Select a service</option>
                <option value="webDevelopment">Software & IT</option>
                <option value="mobileDevelopment">Content Creation</option>
                <option value="dataAnalysis">Creative Services</option>
                <option value="cloudServices">Education & Training</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div>
              <label htmlFor="projectDetails" className="block text-sm font-medium text-gray-700 mb-1">Project Details</label>
              <textarea
                id="projectDetails"
                name="projectDetails"
                rows={4}
                required
                className="appearance-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 focus:z-10 text-sm sm:text-base"
                placeholder="Please provide details about your project and requirements..."
                value={formData.projectDetails}
                onChange={handleChange}
              ></textarea>
            </div>
          </div>

          <div>
            <button
              type="submit"
              className="group relative w-full flex justify-center py-2 px-4 border border-transparent font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition duration-150 ease-in-out text-sm sm:text-base"
            >
              Submit Request
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default OutsourcingServiceForm;
