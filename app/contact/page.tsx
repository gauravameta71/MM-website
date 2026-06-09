"use client";
import React, { useState } from "react";

const ContactFormWithInfo = () => {
  const [userData, setUserData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [focusedField, setFocusedField] = useState("");
  const [submitStatus, setSubmitStatus] = useState<"success" | "error" | null>(null);

  const postUserData = (event: { target: { name: any; value: any; }; }) => {
    const name = event.target.name;
    const value = event.target.value;
    setUserData({ ...userData, [name]: value });
  };

  const submitData = async (event: { preventDefault: () => void; }) => {
    event.preventDefault();
    const { name, email, phone, message } = userData;

    if (name && email && phone && message) {
      setIsSubmitting(true);
      setSubmitStatus(null);
      
      try {
        const response = await fetch("https://formspree.io/f/mzzgvvke", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name: name,
            email: email,
            phone: phone,
            message: message,
          }),
        });

        if (response.ok) {
          setUserData({ name: "", email: "", phone: "", message: "" });
          setSubmitStatus('success');
        } else {
          const errorData = await response.json();
          console.error("Formspree error:", errorData);
          setSubmitStatus('error');
        }
      } catch (error) {
        console.error("Network error:", error);
        setSubmitStatus('error');
      } finally {
        setIsSubmitting(false);
      }
    } else {
      alert("Please fill in all the required fields.");
    }
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-gray-50 to-white pt-20 md:pt-28 px-4 sm:px-6 py-12 md:py-16">
      {/* Background decoration - smaller for mobile */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-20 -right-16 w-40 h-40 md:-top-40 md:-right-32 md:w-80 md:h-80 bg-indigo-100 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse"></div>
        <div className="absolute -bottom-20 -left-16 w-40 h-40 md:-bottom-40 md:-left-32 md:w-80 md:h-80 bg-purple-100 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse"></div>
      </div>

      <div className="container mx-auto relative z-10">
        <div className="flex flex-wrap -mx-2 md:-mx-4 lg:justify-between items-start">
          {/* Left Column - Company Info */}
          <div className="w-full px-2 md:px-4 lg:w-1/2 xl:w-6/12">
            <div className="mb-8 md:mb-12 max-w-[570px] lg:mb-0">
              <div className="mb-6 md:mb-8">
                <span className="inline-block mb-3 md:mb-4 text-sm md:text-base font-semibold text-indigo-600 bg-indigo-50 px-3 py-1.5 md:px-4 md:py-2 rounded-full">
                  Contact Us
                </span>
                <h2 className="text-gray-900 mb-4 md:mb-6 text-2xl md:text-[32px] font-bold sm:text-3xl lg:text-[36px] xl:text-[40px] leading-tight">
                  GET IN TOUCH WITH{" "}
                  <span className="text-indigo-600 relative">
                    US
                    <div className="absolute -bottom-1 md:-bottom-2 left-0 w-full h-0.5 md:h-1 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full"></div>
                  </span>
                </h2>
                <p className="text-sm md:text-base leading-relaxed text-gray-600 mb-6 md:mb-9">
                  Moryn Network is where operational excellence meets strategic outsourcing. We specialize in delivering end-to-end offshoring solutions, empowering businesses to scale efficiently, reduce costs, and focus on what truly matters - growth.
                </p>
              </div>

              {/* Contact Info Cards */}
              <div className="space-y-4 md:space-y-6">
                {/* Company Information */}
                <div className="group flex items-start p-4 md:p-6 bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100">
                  <div className="bg-indigo-50 text-indigo-600 mr-3 md:mr-5 flex h-10 w-10 md:h-[50px] md:w-[50px] items-center justify-center rounded-lg flex-shrink-0">
                    <svg className="w-4 h-4 md:w-5 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <h4 className="mb-1 md:mb-2 text-base md:text-lg font-semibold text-gray-900">COMPANY INFORMATION</h4>
                    <p className="text-xs md:text-sm text-gray-600 mb-1 md:mb-2">Harsh Nagar, Udaipur, Rajasthan, India</p>
                    <p className="text-xs md:text-sm text-gray-600 mb-1 md:mb-2">contact@morynnetwork.com</p>
                    <p className="text-xs md:text-sm text-indigo-600 font-medium">Registered Indian Company</p>
                  </div>
                </div>

                {/* Contact & Support */}
                <div className="group flex items-start p-4 md:p-6 bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100">
                  <div className="bg-green-50 text-green-600 mr-3 md:mr-5 flex h-10 w-10 md:h-[50px] md:w-[50px] items-center justify-center rounded-lg flex-shrink-0">
                    <svg className="w-4 h-4 md:w-5 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <h4 className="mb-1 md:mb-2 text-base md:text-lg font-semibold text-gray-900">CONTACT & SUPPORT</h4>
                    <p className="text-xs md:text-sm text-gray-600 mb-1 md:mb-2">UK: +44 330-828-5961</p>
                    {/* <p className="text-xs md:text-sm text-gray-600 mb-1 md:mb-2">India: +91 7878070679</p> */}
                    <div className="mt-1 md:mt-2">
                      <p className="text-xs md:text-sm font-medium text-gray-700">Primary Service Region: <span className="text-blue-600">United Kingdom</span></p>
                      <p className="text-xs md:text-sm text-gray-500 mt-0.5 md:mt-1">Operating Globally</p>
                    </div>
                  </div>
                </div>

                {/* Email Address */}
                <div className="group flex items-start p-4 md:p-6 bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100">
                  <div className="bg-blue-50 text-blue-600 mr-3 md:mr-5 flex h-10 w-10 md:h-[50px] md:w-[50px] items-center justify-center rounded-lg flex-shrink-0">
                    <svg className="w-4 h-4 md:w-5 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <h4 className="mb-1 md:mb-2 text-base md:text-lg font-semibold text-gray-900">EMAIL ADDRESS</h4>
                    <p className="text-xs md:text-sm text-gray-600 mb-1 md:mb-2">contact@morynnetwork.com</p>
                    <p className="text-xs md:text-sm text-gray-500">For inquiries and support</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Contact Form */}
          <div className="w-full px-2 md:px-4 lg:w-1/2 xl:w-5/12 mt-8 md:mt-0">
            <div className="relative p-6 sm:p-8 md:p-10 bg-white/80 backdrop-blur-lg rounded-2xl md:rounded-3xl shadow-lg md:shadow-2xl border border-gray-200">
              {/* Form Header */}
              <div className="text-center mb-6 md:mb-8">
                <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-1 md:mb-2">Send us a Message</h3>
                <p className="text-xs md:text-sm text-gray-600">We'd love to hear from you. Send us a message and we'll respond as soon as possible.</p>
              </div>

              {/* Submission status messages */}
              {submitStatus === 'success' && (
                <div className="mb-4 md:mb-6 p-3 md:p-4 bg-green-50 text-green-700 rounded-lg border border-green-200 text-sm">
                  Message sent successfully! We'll get back to you soon.
                </div>
              )}
              {submitStatus === 'error' && (
                <div className="mb-4 md:mb-6 p-3 md:p-4 bg-red-50 text-red-700 rounded-lg border border-red-200 text-sm">
                  There was an error submitting your message. Please try again.
                </div>
              )}

              <form onSubmit={submitData} className="space-y-4 md:space-y-6">
                <div className="relative">
                  <input
                    type="text"
                    name="name"
                    placeholder="Enter Your Name"
                    value={userData.name}
                    onChange={postUserData}
                    onFocus={() => setFocusedField("name")}
                    onBlur={() => setFocusedField("")}
                    className={`w-full px-3 py-3 md:px-4 md:py-4 text-sm md:text-base text-gray-900 bg-gray-50 border-2 rounded-xl outline-none transition-all duration-300 placeholder:text-gray-400 ${
                      focusedField === "name" ? "border-indigo-500 bg-white shadow-lg" : "border-gray-200 hover:border-gray-300"
                    }`}
                    required
                  />
                </div>

                <div className="relative">
                  <input
                    type="email"
                    name="email"
                    placeholder="Enter Your Email"
                    value={userData.email}
                    onChange={postUserData}
                    onFocus={() => setFocusedField("email")}
                    onBlur={() => setFocusedField("")}
                    className={`w-full px-3 py-3 md:px-4 md:py-4 text-sm md:text-base text-gray-900 bg-gray-50 border-2 rounded-xl outline-none transition-all duration-300 placeholder:text-gray-400 ${
                      focusedField === "email" ? "border-indigo-500 bg-white shadow-lg" : "border-gray-200 hover:border-gray-300"
                    }`}
                    required
                  />
                </div>

                <div className="relative">
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Enter Your Phone Number"
                    value={userData.phone}
                    onChange={postUserData}
                    onFocus={() => setFocusedField("phone")}
                    onBlur={() => setFocusedField("")}
                    className={`w-full px-3 py-3 md:px-4 md:py-4 text-sm md:text-base text-gray-900 bg-gray-50 border-2 rounded-xl outline-none transition-all duration-300 placeholder:text-gray-400 ${
                      focusedField === "phone" ? "border-indigo-500 bg-white shadow-lg" : "border-gray-200 hover:border-gray-300"
                    }`}
                    required
                  />
                </div>

                <div className="relative">
                  <textarea
                    name="message"
                    placeholder="Enter Your Message"
                    value={userData.message}
                    onChange={postUserData}
                    onFocus={() => setFocusedField("message")}
                    onBlur={() => setFocusedField("")}
                    className={`w-full px-3 py-3 md:px-4 md:py-4 text-sm md:text-base text-gray-900 bg-gray-50 border-2 rounded-xl outline-none transition-all duration-300 resize-none placeholder:text-gray-400 ${
                      focusedField === "message" ? "border-indigo-500 bg-white shadow-lg" : "border-gray-200 hover:border-gray-300"
                    }`}
                    required
                    rows={4}
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full px-4 py-3 md:px-8 md:py-4 text-sm md:text-base text-white font-semibold rounded-xl transition-all duration-300 ${
                    isSubmitting
                      ? "bg-gray-400 cursor-not-allowed"
                      : "bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                  }`}
                >
                  {isSubmitting ? (
                    <div className="flex items-center justify-center">
                      <div className="w-4 h-4 md:w-5 md:h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                      Submitting...
                    </div>
                  ) : (
                    "Send Message"
                  )}
                </button>
              </form>

              {/* Decorative elements - smaller for mobile */}
              <div className="absolute top-2 right-2 md:top-4 md:right-4 w-10 h-10 md:w-20 md:h-20 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-full opacity-50"></div>
              <div className="absolute bottom-2 left-2 md:bottom-4 md:left-4 w-8 h-8 md:w-16 md:h-16 bg-gradient-to-br from-purple-100 to-pink-100 rounded-full opacity-50"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactFormWithInfo;