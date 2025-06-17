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
    <div className="max-w-4xl mt- mx-auto my-10 px-4 sm:px-6 lg:px-8">
      <div className="bg-white rounded-xl shadow-lg border border-gray-100 mt-10 sm:mt-24">
        <div className="text-center p-6">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-3">Get a Custom Quote</h1>
          <p className="text-base sm:text-lg text-gray-600 mx-auto">
            Complete this form to receive a personalized quote for our premium outsourcing services.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6 sm:space-y-8 p-4 sm:p-6">
          {/* Personal Information Section */}
          <div className="bg-blue-50 p-4 sm:p-6 rounded-lg">
            <h2 className="text-lg sm:text-xl font-semibold text-gray-800 mb-4">Personal Information</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              <div>
                <label htmlFor="fullName" className="block text-sm font-medium text-gray-700 mb-1">Full Name *</label>
                <input
                  type="text"
                  id="fullName"
                  name="fullName"
                  required
                  value={formData.fullName}
                  onChange={handleInputChange}
                  className="w-full px-3 sm:px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email Address *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full px-3 sm:px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                />
              </div>
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">Phone Number *</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="w-full px-3 sm:px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                />
              </div>
              <div>
                <label htmlFor="company" className="block text-sm font-medium text-gray-700 mb-1">Company Name</label>
                <input
                  type="text"
                  id="company"
                  name="company"
                  value={formData.company}
                  onChange={handleInputChange}
                  className="w-full px-3 sm:px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="country" className="block text-sm font-medium text-gray-700 mb-1">Country *</label>
                <select
                  id="country"
                  name="country"
                  required
                  value={formData.country}
                  onChange={handleInputChange}
                  className="w-full px-3 sm:px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                >
                  <option value="">Select a country</option>
                  {countries.map(country => (
                    <option key={country} value={country}>{country}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Services Section */}
          <div className="bg-blue-50 p-4 sm:p-6 rounded-lg">
            <h2 className="text-lg sm:text-xl font-semibold text-gray-800 mb-4">Services Needed</h2>
            <div className="mb-6">
              <h3 className="text-base sm:text-lg font-medium text-gray-700 mb-3">Which services are you interested in? *</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4">
                {services.map(service => (
                  <div key={service} className="flex items-center">
                    <input
                      type="checkbox"
                      id={service}
                      name="services"
                      value={service}
                      checked={formData.selectedServices.includes(service)}
                      onChange={handleServiceSelection}
                      className="h-4 w-4 sm:h-5 sm:w-5 text-blue-600 rounded focus:ring-blue-500 border-gray-300 transition"
                    />
                    <label htmlFor={service} className="ml-2 sm:ml-3 text-sm font-medium text-gray-700">{service}</label>
                  </div>
                ))}
              </div>
            </div>

            {formData.selectedServices.length > 0 && (
              <div>
                <h3 className="text-base sm:text-lg font-medium text-gray-700 mb-3">Specify the exact service(s) you need:</h3>
                {formData.selectedServices.map(service => (
                  <div key={service} className="mb-4 sm:mb-6">
                    <h4 className="text-sm sm:text-md font-semibold text-gray-600 mb-2 sm:mb-3">{service}</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4">
                      {subServices[service]?.map(subService => (
                        <div key={subService} className="flex items-center">
                          <input
                            type="checkbox"
                            id={`${service}-${subService}`}
                            name={`subServices.${service}`}
                            value={subService}
                            checked={formData.subServices[service]?.includes(subService)}
                            onChange={() => handleSubServiceSelection(service, subService)}
                            className="h-4 w-4 sm:h-5 sm:w-5 text-blue-600 rounded focus:ring-blue-500 border-gray-300 transition"
                          />
                          <label htmlFor={`${service}-${subService}`} className="ml-2 sm:ml-3 text-sm text-gray-700">{subService}</label>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Project Details Section */}
          <div className="bg-blue-50 p-4 sm:p-6 rounded-lg">
            <h2 className="text-lg sm:text-xl font-semibold text-gray-800 mb-4">Project Details</h2>
            <div className="mb-6">
              <label htmlFor="projectDescription" className="block text-sm font-medium text-gray-700 mb-2">Project Description *</label>
              <textarea
                id="projectDescription"
                name="projectDescription"
                rows={5}
                required
                value={formData.projectDescription}
                onChange={handleInputChange}
                className="w-full px-3 sm:px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                placeholder="Tell us about your project goals, requirements, and any specific needs..."
              ></textarea>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              <div>
                <label htmlFor="budget" className="block text-sm font-medium text-gray-700 mb-2">Estimated Budget</label>
                <select
                  id="budget"
                  name="budget"
                  value={formData.budget}
                  onChange={handleInputChange}
                  className="w-full px-3 sm:px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                >
                  <option value="">Select a budget range</option>
                  {budgetOptions.map(option => (
                    <option key={option} value={option}>{option}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Project Timeline *</label>
                <div className="flex flex-col sm:flex-row sm:space-x-4 space-y-2 sm:space-y-0">
                  <div className="flex-1">
                    <label htmlFor="startDate" className="block text-xs text-gray-500 mb-1">Start Date</label>
                    <div className="relative">
                      <input
                        type="date"
                        id="startDate"
                        name="startDate"
                        required
                        value={formData.startDate}
                        onChange={handleInputChange}
                        className="w-full px-3 sm:px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                      />
                      <Calendar className="absolute right-3 top-2.5 h-5 w-5 text-gray-400" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <label htmlFor="endDate" className="block text-xs text-gray-500 mb-1">End Date</label>
                    <div className="relative">
                      <input
                        type="date"
                        id="endDate"
                        name="endDate"
                        required
                        value={formData.endDate}
                        onChange={handleInputChange}
                        className="w-full px-3 sm:px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                      />
                      <Calendar className="absolute right-3 top-2.5 h-5 w-5 text-gray-400" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Additional Information Section */}
          <div className="bg-blue-50 p-4 sm:p-6 rounded-lg">
            <h2 className="text-lg sm:text-xl font-semibold text-gray-800 mb-4">Additional Information</h2>
            <div className="mb-6">
              <h3 className="text-sm font-medium text-gray-700 mb-2">Preferred Communication Method *</h3>
              <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3 sm:gap-4">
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
                    <label htmlFor={method} className="ml-2 text-sm text-gray-700">{method}</label>
                  </div>
                ))}
              </div>
            </div>

            <div className="mb-6">
              <label htmlFor="referralSource" className="block text-sm font-medium text-gray-700 mb-2">How did you hear about us?</label>
              <select
                id="referralSource"
                name="referralSource"
                value={formData.referralSource}
                onChange={handleInputChange}
                className="w-full px-3 sm:px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
              >
                <option value="">Select an option</option>
                {referralSources.map(source => (
                  <option key={source} value={source}>{source}</option>
                ))}
              </select>
            </div>

            <div className="mb-6">
              <label htmlFor="comments" className="block text-sm font-medium text-gray-700 mb-2">Comments or Questions</label>
              <textarea
                id="comments"
                name="comments"
                rows={3}
                value={formData.comments}
                onChange={handleInputChange}
                className="w-full px-3 sm:px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                placeholder="Any additional details or special requirements?"
              ></textarea>
            </div>

            <div>
              <label htmlFor="file" className="block text-sm font-medium text-gray-700 mb-2">Attach Files (Optional)</label>
              <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
                <label
                  htmlFor="file"
                  className="cursor-pointer bg-white py-2 px-4 border border-gray-300 rounded-lg shadow-sm text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 transition flex items-center gap-2"
                >
                  <Upload className="h-4 w-4" />
                  Choose File
                </label>
                <span className="text-sm text-gray-500">
                  {formData.file ? formData.file.name : 'No file chosen'}
                </span>
              </div>
              <p className="mt-2 text-xs text-gray-500">Supported formats: PDF, DOCX, JPG, PNG (max. 10MB)</p>
            </div>
          </div>

          {/* Submit Section */}
          <div className="text-center">
            <button
              type="submit"
              className="w-full sm:w-auto px-6 sm:px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg shadow-md transition duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            >
              Submit Request
            </button>
            <p className="mt-4 text-xs text-gray-500">
              We respect your privacy. Your information will be used solely to provide a quote and will not be shared with third parties.
            </p>
          </div>
        </form>

        {/* Contact Information */}
        <div className="mt-8 sm:mt-12 text-center border-t border-gray-200 pt-6 sm:pt-8 p-4 sm:p-6">
          <h3 className="text-base sm:text-lg font-medium text-gray-800 mb-2">Need immediate assistance?</h3>
          <div className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-4 mt-4">
            <a 
              href="https://wa.me/443308225961" 
              className="inline-flex items-center justify-center px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition"
            >
              <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              WhatsApp Us
            </a>
            <a 
              href="mailto:contact@morynnetwork.com" 
              className="inline-flex items-center justify-center px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition"
            >
              <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
              </svg>
              Email Us
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuoteRequestForm;