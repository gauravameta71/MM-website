'use client'
import React, { useState, ChangeEvent, FormEvent } from 'react';
import { Calendar, Upload } from 'lucide-react';

const services = [
  'IT Services', 'BPO', 'Creative & Design', 'Digital Marketing', 'Writing & Content',
  'Engineering & CAD', 'Legal', 'Education', 'Financial', 'Real Estate'
] as const;

type Service = typeof services[number];

const subServices: Record<Service, string[]> = {
  'IT Services': ['Software Development', 'Cybersecurity', 'AI & Machine Learning'],
  'BPO': ['Customer Support', 'Data Processing', 'Human Resources Management'],
  'Creative & Design': ['Graphic Design', 'UX/UI Design', 'Video Production'],
  'Digital Marketing': ['SEO', 'Social Media Marketing', 'Content Marketing'],
  'Writing & Content': ['Copywriting', 'Technical Writing', 'Content Creation'],
  'Engineering & CAD': ['Mechanical Design', 'Electrical Engineering', '3D Modeling'],
  'Legal': ['Legal Research', 'Contract Review', 'Paralegal Services'],
  'Education': ['Online Tutoring', 'Curriculum Development', 'E-learning Content Creation'],
  'Financial': ['Bookkeeping', 'Financial Analysis', 'Tax Preparation'],
  'Real Estate': ['Property Management', 'Real Estate Virtual Tours', 'Market Analysis'],
 
};

const countries = ['United States', 'United Kingdom', 'Canada', 'Australia', 'Germany', 'France', 'Japan', 'India', 'Other'];
const budgetOptions = ['Less than £2,000', '£3,000 - £7,000', '£8,000 - £18,000', '£18,000+'];
const referralSources = ['Google Search', 'Social Media', 'Referral', 'Advertisement', 'Other (please specify)'];

interface FormData {
  fullName: string;
  email: string;
  phone: string;
  company: string;
  country: string;
  selectedServices: Service[];
  subServices: Partial<Record<Service, string[]>>;
  projectDescription: string;
  budget: string;
  startDate: string;
  endDate: string;
  communicationMethod: string;
  referralSource: string;
  comments: string;
  file: File | null;
}

const QuoteRequestForm: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    fullName: '',
    email: '',
    phone: '',
    company: '',
    country: '',
    selectedServices: [],
    subServices: {},
    projectDescription: '',
    budget: '',
    startDate: '',
    endDate: '',
    communicationMethod: '',
    referralSource: '',
    comments: '',
    file: null
  });

  const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleServiceSelection = (e: ChangeEvent<HTMLInputElement>) => {
    const service = e.target.value as Service;
    const isChecked = e.target.checked;
    setFormData(prev => ({
      ...prev,
      selectedServices: isChecked 
        ? [...prev.selectedServices, service]
        : prev.selectedServices.filter(s => s !== service),
      subServices: isChecked
        ? { ...prev.subServices, [service]: [] }
        : (({ [service]: _, ...rest }) => rest)(prev.subServices)
    }));
  };

  const handleSubServiceSelection = (service: Service, subService: string) => {
    setFormData(prev => ({
      ...prev,
      subServices: {
        ...prev.subServices,
        [service]: prev.subServices[service]?.includes(subService)
          ? prev.subServices[service]?.filter(s => s !== subService)
          : [...(prev.subServices[service] || []), subService]
      }
    }));
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files ? e.target.files[0] : null;
    setFormData(prev => ({ ...prev, file }));
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Here you would typically send the form data to your server
  };

  return (
    <div className="max-w-4xl mx-auto my-10 p-6 bg-white shadow-lg rounded-lg mt-28">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Get a Custom Quote for Our Premium Outsourcing Services</h1>
      <p className="text-gray-600 mb-8">
        Looking for reliable and professional outsourcing solutions? We're here to help! Fill out the form below to receive a customized quote for the services you need. Our team will get back to you promptly with the best solutions tailored to your business.
      </p>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="fullName" className="block text-sm font-medium text-gray-700">Full Name *</label>
            <input
              type="text"
              id="fullName"
              name="fullName"
              required
              value={formData.fullName}
              onChange={handleInputChange}
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email Address *</label>
            <input
              type="email"
              id="email"
              name="email"
              required
              value={formData.email}
              onChange={handleInputChange}
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
          <div>
            <label htmlFor="phone" className="block text-sm font-medium text-gray-700">Phone Number *</label>
            <input
              type="tel"
              id="phone"
              name="phone"
              required
              value={formData.phone}
              onChange={handleInputChange}
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
          <div>
            <label htmlFor="company" className="block text-sm font-medium text-gray-700">Company Name</label>
            <input
              type="text"
              id="company"
              name="company"
              value={formData.company}
              onChange={handleInputChange}
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
          <div>
            <label htmlFor="country" className="block text-sm font-medium text-gray-700">Country *</label>
            <select
              id="country"
              name="country"
              required
              value={formData.country}
              onChange={handleInputChange}
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="">Select a country</option>
              {countries.map(country => (
                <option key={country} value={country}>{country}</option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <h3 className="text-lg font-medium text-gray-700 mb-2">Which services are you interested in? *</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {services.map(service => (
              <div key={service} className="flex items-center">
                <input
                  type="checkbox"
                  id={service}
                  name="services"
                  value={service}
                  checked={formData.selectedServices.includes(service)}
                  onChange={handleServiceSelection}
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
                <label htmlFor={service} className="ml-2 block text-sm text-gray-700">{service}</label>
              </div>
            ))}
          </div>
        </div>

        {formData.selectedServices.length > 0 && (
          <div>
            <h3 className="text-lg font-medium text-gray-700 mb-2">Specify the exact service(s) you need:</h3>
            {formData.selectedServices.map(service => (
              <div key={service} className="mb-4">
                <h4 className="text-md font-medium text-gray-600 mb-2">{service}</h4>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {subServices[service]?.map(subService => (
                    <div key={subService} className="flex items-center">
                      <input
                        type="checkbox"
                        id={`${service}-${subService}`}
                        name={`subServices.${service}`}
                        value={subService}
                        checked={formData.subServices[service]?.includes(subService)}
                        onChange={() => handleSubServiceSelection(service, subService)}
                        className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                      />
                      <label htmlFor={`${service}-${subService}`} className="ml-2 block text-sm text-gray-700">{subService}</label>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        <div>
          <label htmlFor="projectDescription" className="block text-sm font-medium text-gray-700">Project Description *</label>
          <textarea
            id="projectDescription"
            name="projectDescription"
            rows={4}
            required
            value={formData.projectDescription}
            onChange={handleInputChange}
            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            placeholder="Provide a brief overview of your project and the specific requirements you have."
          ></textarea>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="budget" className="block text-sm font-medium text-gray-700">Estimated Budget</label>
            <select
              id="budget"
              name="budget"
              value={formData.budget}
              onChange={handleInputChange}
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="">Select a budget range</option>
              {budgetOptions.map(option => (
                <option key={option} value={option}>{option}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="timeline" className="block text-sm font-medium text-gray-700">Project Timeline *</label>
            <div className="mt-1 flex space-x-2">
              <input
                type="date"
                id="startDate"
                name="startDate"
                required
                value={formData.startDate}
                onChange={handleInputChange}
                className="block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              />
              <input
                type="date"
                id="endDate"
                name="endDate"
                required
                value={formData.endDate}
                onChange={handleInputChange}
                className="block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
          </div>
        </div>

        <div>
          <h3 className="text-lg font-medium text-gray-700 mb-2">Preferred Communication Method *</h3>
          <div className="flex space-x-4">
            {['Email', 'Phone', 'Video Call'].map(method => (
              <div key={method} className="flex items-center">
                <input
                  type="radio"
                  id={method}
                  name="communicationMethod"
                  value={method}
                  required
                  checked={formData.communicationMethod === method}
                  onChange={handleInputChange}
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300"
                />
                <label htmlFor={method} className="ml-2 block text-sm text-gray-700">{method}</label>
              </div>
            ))}
          </div>
        </div>

        <div>
          <label htmlFor="referralSource" className="block text-sm font-medium text-gray-700">How did you hear about us?</label>
          <select
            id="referralSource"
            name="referralSource"
            value={formData.referralSource}
            onChange={handleInputChange}
            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="">Select an option</option>
            {referralSources.map(source => (
              <option key={source} value={source}>{source}</option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="comments" className="block text-sm font-medium text-gray-700">Comments or Questions</label>
          <textarea
            id="comments"
            name="comments"
            rows={3}
            value={formData.comments}
            onChange={handleInputChange}
            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            placeholder="Any other details or questions you'd like to include?"
          ></textarea>
        </div><div>
          <label htmlFor="file" className="block text-sm font-medium text-gray-700">Attach Files (Optional)</label>
          <div className="mt-1 flex items-center">
            <input
              type="file"
              id="file"
              name="file"
              accept=".pdf,.docx,.jpg,.png"
              className="sr-only"
              onChange={handleFileChange}
            />
            <label
              htmlFor="file"
              className="cursor-pointer bg-white py-2 px-3 border border-gray-300 rounded-md shadow-sm text-sm leading-4 font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              <Upload className="h-5 w-5 inline-block mr-2" />
              Choose File
            </label>
            <span className="ml-3 text-sm text-gray-500">
              {formData.file ? formData.file.name : 'No file chosen'}
            </span>
          </div>
          <p className="mt-1 text-sm text-gray-500">PDF, DOCX, JPG, PNG (max. 10MB)</p>
        </div>

        <div className="flex items-center">
          <button
            type="submit"
            className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            Submit Request
          </button>
        </div>
      </form>

      <p className="mt-6 text-xs text-gray-500">
        We respect your privacy. Your information will be used solely to provide a quote and will not be shared with third parties.
      </p>

      <div className="mt-8">
        <h3 className="text-lg font-medium text-gray-700 mb-2">Need immediate assistance?</h3>
        <p className="text-sm text-gray-600">
          Whatsapp us at: <a href="https://wa.me/443308225961" className="text-blue-600 hover:underline"> +44 (330) 822-5961</a><br />
          Email us at: <a href="mailto:support@example.com" className="text-blue-600 hover:underline">contactthemindmosaic@gmail.com</a>
        </p>
      </div>
    </div>
  );
};

export default QuoteRequestForm;