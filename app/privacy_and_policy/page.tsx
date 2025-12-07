import React from "react";
import Link from "next/link";
// Ensure lucide-react is installed: npm install lucide-react
import { Shield, Lock, Eye, FileText, Cookie, CreditCard, Mail, Globe } from "lucide-react";

const Privacy = () => {
  // Define a reusable component for each policy section to ensure consistency
  const PolicySection: React.FC<{ 
    title: React.ReactNode; 
    children: React.ReactNode; 
    id: string;
    icon?: React.ReactNode;
  }> = ({ title, children, id, icon }) => (
    // **Mobile Fix:** Reduced bottom margin for smaller screens
    <section id={id} className="mb-8 sm:mb-10"> 
      <div className="flex items-center mb-4 sm:mb-6">
        {/* **Mobile Fix:** Reduced icon size and margin slightly */}
        {React.cloneElement(icon as React.ReactElement, { className: 'w-6 h-6 sm:w-7 sm:h-7 text-indigo-600 flex-shrink-0' })}
        <h2 className="text-xl sm:text-2xl font-bold text-gray-800 ml-2 sm:ml-3">
          {title}
        </h2>
      </div>
      {/* **Mobile Fix:** Reduced padding on section container */}
      <div className="bg-white rounded-xl p-4 sm:p-6 border border-gray-200 shadow-sm hover:shadow-md transition-shadow"> 
        <div className="text-sm sm:text-base text-gray-700 space-y-4 leading-relaxed">
          {children}
        </div>
      </div>
    </section>
  );

  return (
    // **Mobile Fix:** Adjusted top margin and removed larger px for small screens
    <div className="mx-auto mt-32 my-8 px-4 max-w-5xl"> 
      {/* Main Container */}
      <div className="bg-gradient-to-br from-white to-gray-50 rounded-2xl shadow-2xl overflow-hidden border border-gray-200">
        
        {/* Header Section with Gradient */}
        <div className="bg-gradient-to-r from-indigo-600 to-blue-600 text-white p-6 sm:p-8 md:p-10">
          <div className="flex items-start justify-between mb-3 sm:mb-4">
            <div className="flex items-start">
              {/* **Mobile Fix:** Scaled down icon size */}
              <Shield className="w-8 h-8 sm:w-10 sm:h-10 mr-3 sm:mr-4 flex-shrink-0" />
              <div>
                {/* **Mobile Fix:** Scaled down title size */}
                <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight">
                  Privacy Policy
                </h1>
                <p className="text-blue-100 text-base sm:text-lg mt-1 sm:mt-2">
                  Moryn Network - Your Privacy Matters
                </p>
              </div>
            </div>
            {/* Hidden lock remains hidden on mobile */}
            <div className="hidden md:block bg-white/20 backdrop-blur-sm rounded-full px-4 py-2">
              <Lock className="w-6 h-6" />
            </div>
          </div>
          <p className="text-blue-100 text-base sm:text-lg max-w-3xl leading-relaxed mt-4">
            We are committed to protecting your personal information and being transparent about how we collect, use, and safeguard your data.
          </p>
        </div>

        {/* Content Section */}
        {/* **Mobile Fix:** Reduced padding for the main content area */}
        <div className="p-6 sm:p-8 md:p-10"> 
          
          {/* Introduction */}
          <PolicySection 
            id="introduction" 
            title="1. Introduction & Overview"
            icon={<FileText />}
          >
            {/* **Mobile Fix:** Reduced padding on inner box */}
            <div className="bg-blue-50 rounded-lg p-4 sm:p-5 mb-3 sm:mb-4">
              <p className="text-gray-700 leading-relaxed text-sm sm:text-base">
                Welcome to Moryn Network, your trusted partner in educational consulting and semester guidance services. This Privacy Policy outlines our commitment to protecting your personal information and explains how we collect, use, disclose, and safeguard your data when you interact with our website and services.
              </p>
            </div>
            <p className="text-gray-700 text-sm sm:text-base">
              By using our services, you consent to the practices described in this policy. We regularly review and update our privacy practices to ensure compliance with applicable laws and to reflect changes in our services.
            </p>
          </PolicySection>

          {/* Information We Collect */}
          <PolicySection 
            id="information-collected" 
            title="2. Information We Collect"
            icon={<Eye />}
          >
            <p className="font-medium text-gray-800 mb-3 text-sm sm:text-base">
              We collect information that helps us provide you with exceptional service:
            </p>
            
            {/* **Mobile Fix:** Grid is correctly set to grid-cols-1 on mobile */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4 mb-3 sm:mb-4"> 
              {/* **Mobile Fix:** Reduced padding on list boxes */}
              <div className="bg-gray-50 p-3 sm:p-4 rounded-lg"> 
                <h4 className="font-bold text-gray-800 mb-2 text-sm sm:text-base">Personal Information</h4>
                <ul className="space-y-1 text-xs sm:text-sm">
                  {/* ... list items ... */}
                  <li className="flex items-center"><div className="w-1.5 h-1.5 bg-indigo-500 rounded-full mr-2"></div><span>Full name and contact details</span></li>
                  <li className="flex items-center"><div className="w-1.5 h-1.5 bg-indigo-500 rounded-full mr-2"></div><span>Email address and phone number</span></li>
                  <li className="flex items-center"><div className="w-1.5 h-1.5 bg-indigo-500 rounded-full mr-2"></div><span>Educational background and institution</span></li>
                  <li className="flex items-center"><div className="w-1.5 h-1.5 bg-indigo-500 rounded-full mr-2"></div><span>Academic records and transcripts</span></li>
                </ul>
              </div>
              
              <div className="bg-gray-50 p-3 sm:p-4 rounded-lg">
                <h4 className="font-bold text-gray-800 mb-2 text-sm sm:text-base">Service Information</h4>
                <ul className="space-y-1 text-xs sm:text-sm">
                  {/* ... list items ... */}
                  <li className="flex items-center"><div className="w-1.5 h-1.5 bg-indigo-500 rounded-full mr-2"></div><span>Subject preferences and academic goals</span></li>
                  <li className="flex items-center"><div className="w-1.5 h-1.5 bg-indigo-500 rounded-full mr-2"></div><span>Assignment details and requirements</span></li>
                  <li className="flex items-center"><div className="w-1.5 h-1.5 bg-indigo-500 rounded-full mr-2"></div><span>Communication history and session notes</span></li>
                  <li className="flex items-center"><div className="w-1.5 h-1.5 bg-indigo-500 rounded-full mr-2"></div><span>Progress reports and performance data</span></li>
                </ul>
              </div>
            </div>
            
            <p className="text-xs sm:text-sm text-gray-600 mt-3 sm:mt-4">
              We collect this information through website forms, consultation sessions, email communications, and service interactions.
            </p>
          </PolicySection>

          {/* How We Use Information */}
          <PolicySection 
            id="how-we-use" 
            title="3. How We Use Your Information"
            icon={<Globe />}
          >
            <div className="space-y-3 sm:space-y-4">
              
              {/* **Mobile Fix:** Reduced icon wrapper size */}
              <div className="flex items-start">
                <div className="bg-green-100 text-green-600 font-bold rounded-lg w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center mr-3 sm:mr-4 flex-shrink-0 text-sm">
                  ✓
                </div>
                <div>
                  <h4 className="font-bold text-gray-800 mb-1 text-sm sm:text-base">Service Delivery</h4>
                  <p className="text-gray-600 text-xs sm:text-sm">
                    To provide personalized semester guidance, assignment help, and academic consultation services tailored to your specific needs.
                  </p>
                </div>
              </div>
              
              {/* Repeat for other use cases, maintaining the small adjustments */}
              <div className="flex items-start">
                <div className="bg-blue-100 text-blue-600 font-bold rounded-lg w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center mr-3 sm:mr-4 flex-shrink-0 text-sm">
                  ✓
                </div>
                <div>
                  <h4 className="font-bold text-gray-800 mb-1 text-sm sm:text-base">Communication</h4>
                  <p className="text-gray-600 text-xs sm:text-sm">
                    To send service updates, session reminders, progress reports, and respond to your inquiries about our services.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="bg-purple-100 text-purple-600 font-bold rounded-lg w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center mr-3 sm:mr-4 flex-shrink-0 text-sm">
                  ✓
                </div>
                <div>
                  <h4 className="font-bold text-gray-800 mb-1 text-sm sm:text-base">Service Improvement</h4>
                  <p className="text-gray-600 text-xs sm:text-sm">
                    To analyze service effectiveness, improve our offerings, and develop new educational tools and resources.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="bg-yellow-100 text-yellow-600 font-bold rounded-lg w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center mr-3 sm:mr-4 flex-shrink-0 text-sm">
                  ✓
                </div>
                <div>
                  <h4 className="font-bold text-gray-800 mb-1 text-sm sm:text-base">Legal Compliance</h4>
                  <p className="text-gray-600 text-xs sm:text-sm">
                    To comply with applicable laws, regulations, and legal processes related to educational services.
                  </p>
                </div>
              </div>
            </div>
          </PolicySection>

          {/* Payment & Data Security */}
          <PolicySection 
            id="payment-privacy" 
            title="4. Payment Security & Data Protection"
            icon={<CreditCard />}
          >
            {/* **Mobile Fix:** Reduced padding on gradient box */}
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-4 sm:p-5 mb-3 sm:mb-4">
              <h4 className="font-bold text-blue-800 mb-3 text-sm sm:text-base">Secure Payment Processing</h4>
              <p className="text-gray-700 mb-3 text-sm sm:text-base">
                All payment transactions are processed through secure, PCI-DSS compliant third-party payment gateways. We do not store or process credit card information on our servers. Your payment details are encrypted and handled exclusively by our payment partners.
              </p>
              
              {/* **Mobile Fix:** Grid is correctly set to grid-cols-1 on mobile */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mt-4"> 
                <div className="bg-white p-3 rounded-lg border border-blue-100">
                  <div className="w-7 h-7 sm:w-8 sm:h-8 bg-blue-100 rounded-lg flex items-center justify-center mb-2">
                    <Lock className="w-3 h-3 sm:w-4 sm:h-4 text-blue-600" />
                  </div>
                  <h5 className="font-bold text-gray-800 text-xs sm:text-sm">SSL Encryption</h5>
                  <p className="text-xs text-gray-600">All data transmission is encrypted</p>
                </div>
                {/* Repeat for other security boxes */}
                <div className="bg-white p-3 rounded-lg border border-blue-100">
                  <div className="w-7 h-7 sm:w-8 sm:h-8 bg-green-100 rounded-lg flex items-center justify-center mb-2">
                    <Shield className="w-3 h-3 sm:w-4 sm:h-4 text-green-600" />
                  </div>
                  <h5 className="font-bold text-gray-800 text-xs sm:text-sm">Secure Storage</h5>
                  <p className="text-xs text-gray-600">Data stored in encrypted databases</p>
                </div>
                <div className="bg-white p-3 rounded-lg border border-blue-100">
                  <div className="w-7 h-7 sm:w-8 sm:h-8 bg-purple-100 rounded-lg flex items-center justify-center mb-2">
                    <Eye className="w-3 h-3 sm:w-4 sm:h-4 text-purple-600" />
                  </div>
                  <h5 className="font-bold text-gray-800 text-xs sm:text-sm">Access Control</h5>
                  <p className="text-xs text-gray-600">Strict access permissions for staff</p>
                </div>
              </div>
            </div>
          </PolicySection>

          {/* Information Sharing */}
          <PolicySection 
            id="information-sharing" 
            title="5. Information Sharing & Disclosure"
            icon={<Globe />}
          >
            <p className="font-medium text-gray-800 mb-3 text-sm sm:text-base">
              We respect your privacy and share information only under specific circumstances:
            </p>
            <ul className="space-y-3 text-sm">
              {/* **Mobile Fix:** Reduced vertical margin on bullets, ensured alignment */}
              <li className="flex items-start">
                <div className="w-2 h-2 bg-gray-400 rounded-full mt-1.5 mr-3 flex-shrink-0"></div>
                <span className="text-gray-700"><strong>Service Providers:</strong> With trusted partners who assist in service delivery (subject to confidentiality agreements)</span>
              </li>
              <li className="flex items-start">
                <div className="w-2 h-2 bg-gray-400 rounded-full mt-1.5 mr-3 flex-shrink-0"></div>
                <span className="text-gray-700"><strong>Legal Requirements:</strong> When required by law, regulation, or legal process</span>
              </li>
              <li className="flex items-start">
                <div className="w-2 h-2 bg-gray-400 rounded-full mt-1.5 mr-3 flex-shrink-0"></div>
                <span className="text-gray-700"><strong>Business Transfers:</strong> In connection with merger, acquisition, or sale of assets</span>
              </li>
              <li className="flex items-start">
                <div className="w-2 h-2 bg-gray-400 rounded-full mt-1.5 mr-3 flex-shrink-0"></div>
                <span className="text-gray-700"><strong>With Your Consent:</strong> When you explicitly authorize sharing for specific purposes</span>
              </li>
            </ul>
          </PolicySection>

          {/* Cookies Section */}
          <PolicySection 
            id="cookies" 
            title="6. Cookies & Tracking Technologies"
            icon={<Cookie />}
          >
            {/* **Mobile Fix:** Reduced padding on inner box */}
            <div className="bg-amber-50 rounded-lg p-4 sm:p-5 mb-3 sm:mb-4">
              <h4 className="font-bold text-amber-800 mb-2 text-sm sm:text-base">Cookie Usage</h4>
              <p className="text-gray-700 mb-3 text-sm sm:text-base">
                Our website uses cookies and similar technologies to enhance your browsing experience, analyze site traffic, and personalize content. Cookies are small text files stored on your device that help us remember your preferences and optimize our services.
              </p>
              
              {/* **Mobile Fix:** Grid correctly set to grid-cols-1 on mobile */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mt-4"> 
                <div className="bg-white p-3 rounded border border-amber-100">
                  <h5 className="font-bold text-gray-800 text-xs sm:text-sm mb-1">Essential Cookies</h5>
                  <p className="text-xs text-gray-600">Required for website functionality</p>
                </div>
                {/* Repeat for other cookie types */}
                <div className="bg-white p-3 rounded border border-amber-100">
                  <h5 className="font-bold text-gray-800 text-xs sm:text-sm mb-1">Analytics Cookies</h5>
                  <p className="text-xs text-gray-600">Help us improve our services</p>
                </div>
                <div className="bg-white p-3 rounded border border-amber-100">
                  <h5 className="font-bold text-gray-800 text-xs sm:text-sm mb-1">Preference Cookies</h5>
                  <p className="text-xs text-gray-600">Remember your settings</p>
                </div>
              </div>
            </div>
            
            <p className="text-xs sm:text-sm text-gray-600">
              You can control cookie settings through your browser preferences. However, disabling cookies may limit certain website features.
            </p>
          </PolicySection>

          {/* Data Protection Rights */}
          <PolicySection 
            id="your-rights" 
            title="7. Your Data Protection Rights"
            icon={<Shield />}
          >
            <div className="space-y-3 sm:space-y-4">
              <p className="text-gray-700 text-sm sm:text-base">
                You have the right to access, correct, or delete your personal information. Specifically, you can:
              </p>
              
              {/* **Mobile Fix:** Grid is correctly set to grid-cols-1 on mobile */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4"> 
                <div className="bg-green-50 p-3 sm:p-4 rounded-lg">
                  <h4 className="font-bold text-green-800 mb-2 text-sm sm:text-base">Access & Correction</h4>
                  <ul className="space-y-1 text-xs sm:text-sm">
                    {/* ... list items ... */}
                    <li className="flex items-center"><div className="w-1.5 h-1.5 bg-green-500 rounded-full mr-2"></div><span>Request access to your data</span></li>
                    <li className="flex items-center"><div className="w-1.5 h-1.5 bg-green-500 rounded-full mr-2"></div><span>Correct inaccurate information</span></li>
                    <li className="flex items-center"><div className="w-1.5 h-1.5 bg-green-500 rounded-full mr-2"></div><span>Request data portability</span></li>
                  </ul>
                </div>
                
                <div className="bg-red-50 p-3 sm:p-4 rounded-lg">
                  <h4 className="font-bold text-red-800 mb-2 text-sm sm:text-base">Control & Restriction</h4>
                  <ul className="space-y-1 text-xs sm:text-sm">
                    {/* ... list items ... */}
                    <li className="flex items-center"><div className="w-1.5 h-1.5 bg-red-500 rounded-full mr-2"></div><span>Request data deletion</span></li>
                    <li className="flex items-center"><div className="w-1.5 h-1.5 bg-red-500 rounded-full mr-2"></div><span>Object to data processing</span></li>
                    <li className="flex items-center"><div className="w-1.5 h-1.5 bg-red-500 rounded-full mr-2"></div><span>Withdraw consent at any time</span></li>
                  </ul>
                </div>
              </div>
            </div>
          </PolicySection>

          {/* Contact Information */}
          <div className="mt-10 sm:mt-12 pt-6 sm:pt-8 border-t border-gray-200">
            {/* **Mobile Fix:** Reduced padding */}
            <div className="bg-gradient-to-r from-indigo-50 to-blue-50 rounded-xl p-6 sm:p-8 text-center"> 
              {/* **Mobile Fix:** Reduced icon size */}
              <Mail className="w-10 h-10 sm:w-12 sm:h-12 text-indigo-600 mx-auto mb-3 sm:mb-4" />
              <h3 className="text-lg sm:text-xl font-bold text-gray-800 mb-2 sm:mb-3">Contact Our Privacy Team</h3>
              <p className="text-gray-600 mb-4 sm:mb-6 max-w-2xl mx-auto text-sm sm:text-base">
                If you have questions about our privacy practices or wish to exercise your data protection rights, please contact our Privacy Officer.
              </p>
              <div className="space-y-3">
                <div className="inline-flex items-center bg-white px-4 sm:px-6 py-2 sm:py-3 rounded-lg shadow-sm">
                  <Mail className="w-4 h-4 sm:w-5 sm:h-5 text-indigo-600 mr-2 sm:mr-3" />
                  <a 
                    href="mailto:privacy@morynnetwork.com" 
                    className="text-indigo-600 font-semibold hover:text-indigo-800 transition-colors text-sm sm:text-base"
                  >
                    support@morynnetwork.com
                  </a>
                </div>
                <p className="text-xs sm:text-sm text-gray-500">
                  We respond to privacy inquiries within 7 business days
                </p>
              </div>
            </div>

            <div className="mt-6 sm:mt-8 text-center">
              <div className="inline-flex items-center px-3 py-1 sm:px-4 sm:py-2 bg-gray-100 rounded-full text-xs sm:text-sm text-gray-600 mb-3 sm:mb-4">
                <Shield className="w-3 h-3 sm:w-4 sm:h-4 mr-2" />
                Last Updated: December 2024
              </div>
              <p className="text-xs sm:text-sm text-gray-500">
                This policy may be updated periodically. Please check back regularly for changes. Continued use of our services after updates constitutes acceptance of the revised policy.
              </p>
              <div className="mt-4 flex justify-center space-x-4 sm:space-x-6">
                <Link href="/terms-of-service" className="text-indigo-600 hover:text-indigo-800 font-medium text-xs sm:text-sm">
                  Terms of Service
                </Link>
                <Link href="/cancellation-policy" className="text-indigo-600 hover:text-indigo-800 font-medium text-xs sm:text-sm">
                  Cancellation Policy
                </Link>
                <Link href="/cookie-policy" className="text-indigo-600 hover:text-indigo-800 font-medium text-xs sm:text-sm">
                  Cookie Policy
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Privacy;