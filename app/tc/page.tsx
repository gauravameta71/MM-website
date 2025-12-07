// components/Terms.js

import Link from "next/link";
import React from "react";
import { FileText, Shield, AlertCircle, CheckCircle, Clock, Users, CreditCard, Lock, Mail, Globe } from "lucide-react";

const Terms = () => {
  // Helper Component for consistent section formatting
  const TermSection: React.FC<{
    number: React.ReactNode;
    title: React.ReactNode;
    children: React.ReactNode;
    icon: React.ReactNode; // Icon is now required and will be scaled
  }> = ({ number, title, children, icon }) => (
    // **Mobile Fix:** Reduced bottom margin
    <section className="mb-6 sm:mb-8"> 
      <div className="flex items-center mb-3 sm:mb-4">
        {/* **Mobile Fix:** Scaled down icon size */}
        {React.cloneElement(icon as React.ReactElement, { className: 'w-5 h-5 sm:w-6 sm:h-6 text-indigo-600 flex-shrink-0' })}
        <h2 className="text-lg sm:text-xl font-bold text-gray-800 ml-2 sm:ml-3">
          {/* **Mobile Fix:** Ensured number spacing is correct */}
          <span className="text-indigo-600 mr-2">{number}.</span>
          {title}
        </h2>
      </div>
      {/* **Mobile Fix:** Reduced padding on section container and content text size */}
      <div className="bg-white rounded-xl p-4 sm:p-6 border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
        <div className="text-sm sm:text-base text-gray-700 space-y-3 sm:space-y-4 leading-relaxed">
          {children}
        </div>
      </div>
    </section>
  );

  return (
    // **Mobile Fix:** Adjusted top margin and removed larger px for small screens
    <div className="mx-auto my-8 sm:my-16 mt-32 px-4 max-w-5xl"> 
      {/* Main Container */}
      <div className="bg-gradient-to-br from-white to-gray-50 rounded-2xl shadow-2xl overflow-hidden border border-gray-200">
        
        {/* Header Section with Gradient */}
        <div className="bg-gradient-to-r from-indigo-600 to-blue-600 text-white p-6 sm:p-8 md:p-10">
          <div className="flex items-start justify-between mb-3 sm:mb-4">
            <div className="flex items-start">
              {/* **Mobile Fix:** Scaled down icon size */}
              <FileText className="w-8 h-8 sm:w-10 sm:h-10 mr-3 sm:mr-4 flex-shrink-0" />
              <div>
                {/* **Mobile Fix:** Scaled down title size */}
                <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight">
                  Terms & Conditions
                </h1>
                <p className="text-blue-100 text-base sm:text-lg mt-1 sm:mt-2">
                  Moryn Network - Service Agreement
                </p>
              </div>
            </div>
            {/* Hidden icon remains hidden on mobile */}
            <div className="hidden md:block bg-white/20 backdrop-blur-sm rounded-full px-4 py-2">
              <AlertCircle className="w-6 h-6" />
            </div>
          </div>
          <p className="text-blue-100 text-base sm:text-lg max-w-3xl leading-relaxed mt-4">
            Please read these terms carefully before using our educational consulting and semester guidance services. By accessing our services, you agree to be bound by these terms.
          </p>
        </div>

        {/* Content Section */}
        {/* **Mobile Fix:** Reduced padding for the main content area */}
        <div className="p-6 sm:p-8 md:p-10">
          
          {/* Section 1: Introduction */}
          <TermSection 
            number="1" 
            title="Introduction & Acceptance"
            icon={<FileText />}
          >
            {/* **Mobile Fix:** Reduced padding on inner box */}
            <div className="bg-blue-50 rounded-lg p-4 sm:p-5 mb-3 sm:mb-4">
              <p className="text-gray-700 leading-relaxed text-sm sm:text-base">
                Welcome to Moryn Network, your trusted educational consulting partner. By accessing or using our website and services, you agree to comply with and be bound by these Terms and Conditions. These terms constitute a legally binding agreement between you and Moryn Network.
              </p>
            </div>
            <p className="text-gray-700 text-sm sm:text-base">
              If you do not agree with any part of these terms, please refrain from using our services. We reserve the right to modify these terms at any time, and continued use constitutes acceptance of changes.
            </p>
          </TermSection>

          {/* Section 2: Service Description */}
          <TermSection 
            number="2" 
            title="Service Description"
            icon={<Users />}
          >
            {/* **Mobile Fix:** Grid is correctly set to grid-cols-1 on mobile */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
              <div className="bg-gray-50 p-4 rounded-lg">
                <h4 className="font-bold text-gray-800 mb-2 sm:mb-3 text-sm sm:text-base">Our Services Include:</h4>
                <ul className="space-y-1 sm:space-y-2 text-sm">
                  <li className="flex items-center">
                    {/* **Mobile Fix:** Scaled down icon size */}
                    <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4 text-green-500 mr-2 flex-shrink-0" />
                    <span>Semester-based subject tutoring</span>
                  </li>
                  {/* ... other list items ... */}
                  <li className="flex items-center">
                    <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4 text-green-500 mr-2 flex-shrink-0" />
                    <span>Assignment and project guidance</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4 text-green-500 mr-2 flex-shrink-0" />
                    <span>Exam preparation and strategy</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4 text-green-500 mr-2 flex-shrink-0" />
                    <span>Academic consultation and planning</span>
                  </li>
                </ul>
              </div>
              
              <div className="bg-gray-50 p-4 rounded-lg">
                <h4 className="font-bold text-gray-800 mb-2 sm:mb-3 text-sm sm:text-base">Service Scope:</h4>
                <p className="text-xs sm:text-sm text-gray-600">
                  Our services are designed to supplement your academic journey. We provide guidance and support but do not guarantee specific grades or academic outcomes. Services are tailored to individual needs and are subject to consultant availability.
                </p>
              </div>
            </div>
          </TermSection>

          {/* Section 3: Placing an Order */}
          <TermSection 
            number="3" 
            title="Service Enrollment & Requirements"
            icon={<CheckCircle />}
          >
            <div className="space-y-3 sm:space-y-4">
              <div className="flex items-start">
                {/* **Mobile Fix:** Reduced numbered wrapper size */}
                <div className="bg-indigo-100 text-indigo-600 font-bold rounded-lg w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center mr-3 sm:mr-4 flex-shrink-0 text-sm">
                  1
                </div>
                <div>
                  <h4 className="font-bold text-gray-800 mb-1 text-sm sm:text-base">Accurate Information</h4>
                  <p className="text-gray-600 text-xs sm:text-sm">
                    You must provide accurate and complete information including academic background, subject requirements, and learning objectives. Misrepresentation may result in service termination.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="bg-indigo-100 text-indigo-600 font-bold rounded-lg w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center mr-3 sm:mr-4 flex-shrink-0 text-sm">
                  2
                </div>
                <div>
                  <h4 className="font-bold text-gray-800 mb-1 text-sm sm:text-base">Service Acceptance</h4>
                  <p className="text-gray-600 text-xs sm:text-sm">
                    We reserve the right to accept or decline service requests based on consultant availability, project feasibility, and alignment with our educational values and policies.
                  </p>
                </div>
              </div>
            </div>
          </TermSection>

          {/* Section 4: Payment Terms */}
          <TermSection 
            number="4" 
            title="Payment Terms & Billing"
            icon={<CreditCard />}
          >
            {/* **Mobile Fix:** Reduced padding on inner box */}
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-4 sm:p-5">
              {/* **Mobile Fix:** Grid correctly set to grid-cols-1 on mobile */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4 mb-3 sm:mb-4">
                <div className="bg-white p-3 rounded-lg border border-blue-100">
                  {/* **Mobile Fix:** Reduced icon wrapper size */}
                  <div className="w-7 h-7 sm:w-8 sm:h-8 bg-blue-100 rounded-lg flex items-center justify-center mb-2">
                    <Clock className="w-3 h-3 sm:w-4 sm:h-4 text-blue-600" />
                  </div>
                  <h5 className="font-bold text-gray-800 text-xs sm:text-sm">Advance Payment</h5>
                  <p className="text-xs text-gray-600">Full payment required before service commencement</p>
                </div>
                
                {/* Repeat for other payment cards */}
                <div className="bg-white p-3 rounded-lg border border-blue-100">
                  <div className="w-7 h-7 sm:w-8 sm:h-8 bg-green-100 rounded-lg flex items-center justify-center mb-2">
                    <CreditCard className="w-3 h-3 sm:w-4 sm:h-4 text-green-600" />
                  </div>
                  <h5 className="font-bold text-gray-800 text-xs sm:text-sm">Secure Processing</h5>
                  <p className="text-xs text-gray-600">All payments processed through secure gateways</p>
                </div>
                
                <div className="bg-white p-3 rounded-lg border border-blue-100">
                  <div className="w-7 h-7 sm:w-8 sm:h-8 bg-yellow-100 rounded-lg flex items-center justify-center mb-2">
                    <AlertCircle className="w-3 h-3 sm:w-4 sm:h-4 text-yellow-600" />
                  </div>
                  <h5 className="font-bold text-gray-800 text-xs sm:text-sm">Price Changes</h5>
                  <p className="text-xs text-gray-600">Prices subject to change with prior notice</p>
                </div>
              </div>
              
              <p className="text-xs sm:text-sm text-gray-600 mt-3">
                Additional costs for extended sessions, specialized materials, or premium features will be communicated and approved before implementation.
              </p>
            </div>
          </TermSection>

          {/* Section 5: Service Quality */}
          <TermSection 
            number="5" 
            title="Service Quality & Originality"
            icon={<Shield />}
          >
            <div className="space-y-3 sm:space-y-4">
              <p className="text-gray-700 text-sm sm:text-base">
                Moryn Network is committed to delivering high-quality educational support services. Our consultants are subject-matter experts who provide guidance based on academic principles and best practices.
              </p>
              
              <div className="bg-green-50 rounded-lg p-4">
                <h4 className="font-bold text-green-800 mb-2 text-sm sm:text-base">Important Note:</h4>
                <p className="text-xs sm:text-sm text-gray-700">
                  Our services are designed to guide and support your learning process. We promote academic integrity and do not complete assignments on your behalf. You are responsible for the final submission and academic outcomes.
                </p>
              </div>
            </div>
          </TermSection>

          {/* Section 6: Revisions & Support */}
          <TermSection 
            number="6" 
            title="Revisions & Customer Support"
            icon={<Users />}
          >
            <div className="space-y-3 sm:space-y-4">
              {/* **Mobile Fix:** Grid correctly set to grid-cols-1 on mobile */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                <div className="bg-blue-50 p-4 rounded-lg">
                  <h4 className="font-bold text-blue-800 mb-2 text-sm sm:text-base">Revision Policy</h4>
                  <ul className="space-y-1 sm:space-y-2 text-xs sm:text-sm">
                    {/* **Mobile Fix:** Scaled down icon size */}
                    <li className="flex items-center">
                      <CheckCircle className="w-3 h-3 text-blue-500 mr-2 flex-shrink-0" />
                      <span>Minor revisions available within 7 days</span>
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="w-3 h-3 text-blue-500 mr-2 flex-shrink-0" />
                      <span>Major changes may incur additional fees</span>
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="w-3 h-3 text-blue-500 mr-2 flex-shrink-0" />
                      <span>Revision requests must be specific and clear</span>
                    </li>
                  </ul>
                </div>
                
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h4 className="font-bold text-gray-800 mb-2 text-sm sm:text-base">Refund Policy</h4>
                  <p className="text-xs sm:text-sm text-gray-600">
                    Refund terms are detailed in our separate Cancellation Policy. Refunds are processed according to service usage and policy guidelines.
                  </p>
                </div>
              </div>
            </div>
          </TermSection>

          {/* Section 7: Confidentiality */}
          <TermSection 
            number="7" 
            title="Confidentiality & Data Protection"
            icon={<Lock />}
          >
            <div className="space-y-3 sm:space-y-4">
              <p className="text-gray-700 text-sm sm:text-base">
                We respect the confidentiality of your academic information and personal data. All information shared with us is protected under strict confidentiality agreements and our comprehensive Privacy Policy.
              </p>
              
              <div className="bg-purple-50 rounded-lg p-4">
                <h4 className="font-bold text-purple-800 mb-2 text-sm sm:text-base">Data Protection:</h4>
                <ul className="space-y-1 sm:space-y-2 text-xs sm:text-sm">
                  {/* **Mobile Fix:** Scaled down icon size */}
                  <li className="flex items-center">
                    <Lock className="w-3 h-3 text-purple-500 mr-2 flex-shrink-0" />
                    <span>Academic records are stored securely</span>
                  </li>
                  <li className="flex items-center">
                    <Lock className="w-3 h-3 text-purple-500 mr-2 flex-shrink-0" />
                    <span>Session recordings are encrypted</span>
                  </li>
                  <li className="flex items-center">
                    <Lock className="w-3 h-3 text-purple-500 mr-2 flex-shrink-0" />
                    <span>Information is never shared without consent</span>
                  </li>
                </ul>
              </div>
              
              <p className="text-xs sm:text-sm text-gray-600">
                For complete details on data handling, please review our{' '}
                <Link href="/privacy-policy" className="text-indigo-600 hover:underline font-medium">
                  Privacy Policy
                </Link>.
              </p>
            </div>
          </TermSection>

          {/* Section 8: Limitation of Liability */}
          <TermSection 
            number="8" 
            title="Limitation of Liability"
            icon={<AlertCircle />}
          >
            <div className="bg-red-50 rounded-lg p-4 sm:p-5">
              <h4 className="font-bold text-red-800 mb-2 sm:mb-3 text-sm sm:text-base">Important Disclaimer</h4>
              <p className="text-gray-700 mb-3 text-sm sm:text-base">
                While we strive to provide exceptional educational support services, Moryn Network's liability is limited as follows:
              </p>
              <ul className="space-y-2 text-xs sm:text-sm">
                <li className="flex items-start">
                  {/* **Mobile Fix:** Reduced bullet size */}
                  <div className="w-1.5 h-1.5 bg-red-500 rounded-full mt-1.5 mr-3 flex-shrink-0"></div>
                  <span>We are not responsible for academic outcomes, grades, or university admissions decisions</span>
                </li>
                <li className="flex items-start">
                  <div className="w-1.5 h-1.5 bg-red-500 rounded-full mt-1.5 mr-3 flex-shrink-0"></div>
                  <span>We are not liable for delays caused by technical issues, internet connectivity, or circumstances beyond our control</span>
                </li>
                <li className="flex items-start">
                  <div className="w-1.5 h-1.5 bg-red-500 rounded-full mt-1.5 mr-3 flex-shrink-0"></div>
                  <span>Our maximum liability is limited to the service fees paid</span>
                </li>
              </ul>
            </div>
          </TermSection>

          {/* Section 9: Termination */}
          <TermSection 
            number="9" 
            title="Termination of Service"
            icon={<Clock />}
          >
            <div className="space-y-3 sm:space-y-4">
              <p className="text-gray-700 text-sm sm:text-base">
                Either party may terminate services under the following conditions:
              </p>
              
              {/* **Mobile Fix:** Grid correctly set to grid-cols-1 on mobile */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h4 className="font-bold text-gray-800 mb-2 text-sm sm:text-base">By Moryn Network:</h4>
                  <ul className="space-y-1 text-xs">
                    {/* **Mobile Fix:** Reduced bullet size */}
                    <li className="flex items-center">
                      <div className="w-1 h-1 bg-red-500 rounded-full mr-2"></div>
                      <span>Violation of terms or policies</span>
                    </li>
                    <li className="flex items-center">
                      <div className="w-1 h-1 bg-red-500 rounded-full mr-2"></div>
                      <span>Non-payment or payment disputes</span>
                    </li>
                    <li className="flex items-center">
                      <div className="w-1 h-1 bg-red-500 rounded-full mr-2"></div>
                      <span>Inappropriate conduct or harassment</span>
                    </li>
                  </ul>
                </div>
                
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h4 className="font-bold text-gray-800 mb-2 text-sm sm:text-base">By Client:</h4>
                  <ul className="space-y-1 text-xs">
                    <li className="flex items-center">
                      <div className="w-1 h-1 bg-blue-500 rounded-full mr-2"></div>
                      <span>Service dissatisfaction (subject to refund policy)</span>
                    </li>
                    <li className="flex items-center">
                      <div className="w-1 h-1 bg-blue-500 rounded-full mr-2"></div>
                      <span>Changing academic needs or requirements</span>
                    </li>
                    <li className="flex items-center">
                      <div className="w-1 h-1 bg-blue-500 rounded-full mr-2"></div>
                      <span>Voluntary cancellation with proper notice</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </TermSection>

          {/* Contact & Footer */}
          <div className="mt-10 sm:mt-12 pt-6 sm:pt-8 border-t border-gray-200">
            {/* **Mobile Fix:** Reduced padding on contact box */}
            <div className="bg-gradient-to-r from-indigo-50 to-blue-50 rounded-xl p-6 sm:p-8 text-center">
              {/* **Mobile Fix:** Reduced icon size */}
              <Mail className="w-10 h-10 sm:w-12 sm:h-12 text-indigo-600 mx-auto mb-3 sm:mb-4" />
              <h3 className="text-lg sm:text-xl font-bold text-gray-800 mb-2 sm:mb-3">Questions About Our Terms?</h3>
              <p className="text-gray-600 mb-4 sm:mb-6 max-w-2xl mx-auto text-sm sm:text-base">
                If you have any questions or concerns about these Terms and Conditions, please contact our legal team for clarification.
              </p>
              <a 
                href="mailto:legal@morynnetwork.com" 
                className="inline-flex items-center justify-center px-4 sm:px-6 py-2 sm:py-3 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition-colors shadow-md text-sm sm:text-base"
              >
                <Mail className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
                support@morynnetwork.com
              </a>
            </div>

            <div className="mt-6 sm:mt-8 text-center">
              <div className="inline-flex items-center px-3 py-1 sm:px-4 sm:py-2 bg-gray-100 rounded-full text-xs sm:text-sm text-gray-600 mb-3 sm:mb-4">
                <Clock className="w-3 h-3 sm:w-4 sm:h-4 mr-2" />
                Last Updated: December 2024
              </div>
              <p className="text-xs sm:text-sm text-gray-500 mb-4 sm:mb-6">
                These Terms and Conditions are subject to change without notice. We recommend reviewing them periodically. Continued use of our services after changes constitutes acceptance of the revised terms.
              </p>
              {/* **Mobile Fix:** Stack links vertically on small screens */}
              <div className="flex flex-col sm:flex-row justify-center space-y-2 sm:space-y-0 sm:space-x-8">
                <Link href="/privacy-policy" className="text-indigo-600 hover:text-indigo-800 font-medium text-xs sm:text-sm">
                  Privacy Policy
                </Link>
                <Link href="/cancellation-policy" className="text-indigo-600 hover:text-indigo-800 font-medium text-xs sm:text-sm">
                  Cancellation Policy
                </Link>
                <Link href="/cookie-policy" className="text-indigo-600 hover:text-indigo-800 font-medium text-xs sm:text-sm">
                  Cookie Policy
                </Link>
                <Link href="/disclaimer" className="text-indigo-600 hover:text-indigo-800 font-medium text-xs sm:text-sm">
                  Disclaimer
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Terms;