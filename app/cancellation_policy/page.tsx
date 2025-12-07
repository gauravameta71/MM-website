// components/Terms.js

import Link from "next/link";
import React from "react";
import { Shield, Clock, CheckCircle, AlertCircle, FileText, Phone } from "lucide-react";

const CancellationPolicy = () => {
  return (
    // **Mobile Fix:** Ensure top margin is reasonable on small screens
    // Adjusted: mt-16 for better spacing relative to common mobile headers
    <div className="mx-auto my-8 sm:my-16 mt-32 px-4 max-w-5xl"> 
      {/* Main Container */}
      <div className="bg-gradient-to-br from-white to-gray-50 rounded-2xl shadow-2xl overflow-hidden border border-gray-200">
        
        {/* Header Section with Gradient */}
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white p-6 sm:p-8 md:p-10">
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-start">
              <Shield className="w-8 h-8 sm:w-10 sm:h-10 mr-3 sm:mr-4 flex-shrink-0" />
              <div>
                {/* **Mobile Fix:** Slightly smaller title on mobile screens */}
                <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight">
                  Cancellation & Refund Policy
                </h1>
                <p className="text-indigo-100 text-base sm:text-lg mt-1 sm:mt-2">
                  Moryn Network
                </p>
              </div>
            </div>
            {/* Hidden clock remains hidden on mobile */}
            <div className="hidden md:block bg-white/20 backdrop-blur-sm rounded-full px-4 py-2">
              <Clock className="w-6 h-6" />
            </div>
          </div>
          <p className="text-indigo-100 text-base sm:text-lg max-w-3xl leading-relaxed mt-4">
            Clear guidelines for service cancellations and refunds to ensure transparency and fairness for all our clients.
          </p>
        </div>

        {/* Content Section */}
        <div className="p-6 sm:p-8 md:p-10">
          
          {/* Introduction */}
          <section className="mb-8 sm:mb-10">
            <div className="flex items-center mb-4 sm:mb-6">
              <FileText className="w-6 h-6 text-indigo-600 mr-2 sm:mr-3 flex-shrink-0" />
              <h2 className="text-xl sm:text-2xl font-bold text-gray-800">
                Policy Overview
              </h2>
            </div>
            {/* The blue box uses good mobile padding */}
            <div className="bg-blue-50 rounded-xl p-4 sm:p-6 border border-blue-100">
              <p className="text-gray-700 leading-relaxed mb-3 sm:mb-4 text-sm sm:text-base">
                At Moryn Network, we strive to provide exceptional educational consulting services. This cancellation policy outlines the conditions under which services may be cancelled and the corresponding refund procedures. We are committed to fair and transparent practices while ensuring the quality of our services.
              </p>
              <p className="text-gray-700 leading-relaxed text-sm sm:text-base">
                Please read this policy carefully before engaging our services. By proceeding with payment, you acknowledge and agree to these terms.
              </p>
            </div>
          </section>

          {/* Cancellation Conditions (Grid) */}
          <section className="mb-8 sm:mb-10">
            <div className="flex items-center mb-4 sm:mb-6">
              <AlertCircle className="w-6 h-6 text-indigo-600 mr-2 sm:mr-3 flex-shrink-0" />
              <h2 className="text-xl sm:text-2xl font-bold text-gray-800">
                Conditions for Service Cancellation
              </h2>
            </div>
            
            {/* **Mobile Fix:** Grid is correctly set to grid-cols-1 on mobile */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 mb-8">
              
              {/* Card 1: Duplicate Orders */}
              <div className="bg-white p-4 sm:p-6 rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-start mb-3 sm:mb-4">
                  <div className="bg-red-100 w-7 h-7 sm:w-8 sm:h-8 rounded-lg flex items-center justify-center mr-3 sm:mr-4 flex-shrink-0">
                    <span className="text-red-600 font-bold text-sm">1</span>
                  </div>
                  <h3 className="text-lg font-bold text-gray-800">Duplicate Orders</h3>
                </div>
                <p className="text-gray-600 leading-relaxed text-sm">
                  If a client accidentally places the same order twice, we will cancel one order upon request and provide a full refund within 7 business days.
                </p>
              </div>

              {/* Card 2: Scope Changes */}
              <div className="bg-white p-4 sm:p-6 rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-start mb-3 sm:mb-4">
                  <div className="bg-orange-100 w-7 h-7 sm:w-8 sm:h-8 rounded-lg flex items-center justify-center mr-3 sm:mr-4 flex-shrink-0">
                    <span className="text-orange-600 font-bold text-sm">2</span>
                  </div>
                  <h3 className="text-lg font-bold text-gray-800">Scope Changes</h3>
                </div>
                <p className="text-gray-600 leading-relaxed text-sm">
                  If project requirements change significantly after order confirmation, cancellation may be requested before work commencement. Partial refund applies based on consultation hours used.
                </p>
              </div>

              {/* Card 3: Expert Unavailability */}
              <div className="bg-white p-4 sm:p-6 rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-start mb-3 sm:mb-4">
                  <div className="bg-yellow-100 w-7 h-7 sm:w-8 sm:h-8 rounded-lg flex items-center justify-center mr-3 sm:mr-4 flex-shrink-0">
                    <span className="text-yellow-600 font-bold text-sm">3</span>
                  </div>
                  <h3 className="text-lg font-bold text-gray-800">Expert Unavailability</h3>
                </div>
                <p className="text-gray-600 leading-relaxed text-sm">
                  If we cannot provide a suitable subject expert within 48 hours of order confirmation, the client may cancel with a full refund.
                </p>
              </div>

              {/* Card 4: Service Quality */}
              <div className="bg-white p-4 sm:p-6 rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-start mb-3 sm:mb-4">
                  <div className="bg-green-100 w-7 h-7 sm:w-8 sm:h-8 rounded-lg flex items-center justify-center mr-3 sm:mr-4 flex-shrink-0">
                    <span className="text-green-600 font-bold text-sm">4</span>
                  </div>
                  <h3 className="text-lg font-bold text-gray-800">Service Quality</h3>
                </div>
                <p className="text-gray-600 leading-relaxed text-sm">
                  If service quality does not meet our published standards within the first two sessions, clients may request cancellation with a pro-rated refund.
                </p>
              </div>
            </div>
          </section>

          {/* Refund Policy (Grid) */}
          <section className="mb-8 sm:mb-10">
            <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-4 sm:mb-6 flex items-center">
              <CheckCircle className="w-6 h-6 text-green-600 mr-2 sm:mr-3 flex-shrink-0" />
              Refund Policy
            </h2>
            
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-4 sm:p-6 border border-green-100">
              {/* **Mobile Fix:** Grid correctly collapses to grid-cols-1 on mobile */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
                
                <div className="text-center p-3 sm:p-4">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                    <Clock className="w-5 h-5 sm:w-6 sm:h-6 text-green-600" />
                  </div>
                  <h3 className="font-bold text-gray-800 mb-1 sm:mb-2 text-base">Before Work Starts</h3>
                  <p className="text-xs sm:text-sm text-gray-600">100% refund if cancelled within 24 hours of payment</p>
                </div>

                <div className="text-center p-3 sm:p-4">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                    <AlertCircle className="w-5 h-5 sm:w-6 sm:h-6 text-yellow-600" />
                  </div>
                  <h3 className="font-bold text-gray-800 mb-1 sm:mb-2 text-base">After Session 1</h3>
                  <p className="text-xs sm:text-sm text-gray-600">70% refund after deducting consultation costs</p>
                </div>

                <div className="text-center p-3 sm:p-4">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                    <Shield className="w-5 h-5 sm:w-6 sm:h-6 text-red-600" />
                  </div>
                  <h3 className="font-bold text-gray-800 mb-1 sm:mb-2 text-base">After Session 2+</h3>
                  <p className="text-xs sm:text-sm text-gray-600">No refund, but service credits may be offered</p>
                </div>
              </div>
            </div>
          </section>

          {/* Non-Refundable Services */}
          <section className="mb-8 sm:mb-10">
            <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-4 sm:mb-6">Non-Refundable Services</h2>
            <div className="bg-red-50 rounded-xl p-4 sm:p-6 border border-red-100">
              <ul className="space-y-3">
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-red-500 rounded-full mr-3 flex-shrink-0"></div>
                  <span className="text-gray-700 text-sm sm:text-base">Completed assignment submissions</span>
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-red-500 rounded-full mr-3 flex-shrink-0"></div>
                  <span className="text-gray-700 text-sm sm:text-base">University application submissions</span>
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-red-500 rounded-full mr-3 flex-shrink-0"></div>
                  <span className="text-gray-700 text-sm sm:text-base">Document processing fees</span>
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-red-500 rounded-full mr-3 flex-shrink-0"></div>
                  <span className="text-gray-700 text-sm sm:text-base">Consultation hours already utilized</span>
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-red-500 rounded-full mr-3 flex-shrink-0"></div>
                  <span className="text-gray-700 text-sm sm:text-base">Third-party service charges</span>
                </li>
              </ul>
            </div>
          </section>

          {/* Process Section */}
          <section className="mb-8 sm:mb-10">
            <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-4 sm:mb-6">Cancellation Process</h2>
            <div className="space-y-4">
              
              {/* Process Step 1 */}
              <div className="flex items-start bg-white p-4 sm:p-5 rounded-xl border border-gray-200">
                <div className="bg-indigo-100 text-indigo-600 font-bold rounded-lg w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center mr-3 sm:mr-4 flex-shrink-0">
                  1
                </div>
                <div>
                  <h3 className="font-bold text-gray-800 mb-1 sm:mb-2 text-base">Submit Request</h3>
                  <p className="text-gray-600 text-sm">Email cancellation request to support@moryn-network.com with your order ID and reason</p>
                </div>
              </div>

              {/* Process Step 2 */}
              <div className="flex items-start bg-white p-4 sm:p-5 rounded-xl border border-gray-200">
                <div className="bg-indigo-100 text-indigo-600 font-bold rounded-lg w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center mr-3 sm:mr-4 flex-shrink-0">
                  2
                </div>
                <div>
                  <h3 className="font-bold text-gray-800 mb-1 sm:mb-2 text-base">Review & Approval</h3>
                  <p className="text-gray-600 text-sm">Our team reviews the request within 2 business days and contacts you for verification</p>
                </div>
              </div>

              {/* Process Step 3 */}
              <div className="flex items-start bg-white p-4 sm:p-5 rounded-xl border border-gray-200">
                <div className="bg-indigo-100 text-indigo-600 font-bold rounded-lg w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center mr-3 sm:mr-4 flex-shrink-0">
                  3
                </div>
                <div>
                  <h3 className="font-bold text-gray-800 mb-1 sm:mb-2 text-base">Processing</h3>
                  <p className="text-gray-600 text-sm">Approved refunds are processed within 5-7 business days to the original payment method</p>
                </div>
              </div>
            </div>
          </section>

          {/* Contact & Footer */}
          <div className="mt-10 sm:mt-12 pt-6 sm:pt-8 border-t border-gray-200">
            <div className="bg-gradient-to-r from-indigo-50 to-blue-50 rounded-xl p-6 sm:p-8 text-center">
              <Phone className="w-10 h-10 sm:w-12 sm:h-12 text-indigo-600 mx-auto mb-3 sm:mb-4" />
              <h3 className="text-lg sm:text-xl font-bold text-gray-800 mb-2 sm:mb-3">Need Assistance?</h3>
              <p className="text-gray-600 mb-4 sm:mb-6 max-w-2xl mx-auto text-sm sm:text-base">
                Our support team is here to help you with any questions about our cancellation policy or refund process.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
                {/* Links removed for clean code submission, but use sm:w-auto for full width on mobile if enabled */}
              </div>
            </div>

            <div className="mt-6 sm:mt-8 text-center">
              <p className="text-xs sm:text-sm text-gray-500 mb-1 sm:mb-2">
                Last Updated: December 2024
              </p>
              <p className="text-xs sm:text-sm text-gray-500">
                For complete terms, please refer to our{' '}
                <Link href="/terms-of-service" className="text-indigo-600 hover:underline font-medium">
                  Terms of Service
                </Link>{' '}
                and{' '}
                <Link href="/privacy-policy" className="text-indigo-600 hover:underline font-medium">
                  Privacy Policy
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CancellationPolicy;