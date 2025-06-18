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
  const [submitStatus, setSubmitStatus] = useState(null); // 'success' or 'error'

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
          
        } else {
          const errorData = await response.json();
          console.error("Formspree error:", errorData);
          
        }
      } catch (error) {
        console.error("Network error:", error);
       
      } finally {
        setIsSubmitting(false);
      }
    } else {
      alert("Please fill in all the required fields.");
    }
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-gray-50 to-white pt-28 p-12">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-32 w-80 h-80 bg-indigo-100 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-32 w-80 h-80 bg-purple-100 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse"></div>
      </div>

      <div className="container mx-auto relative z-10">
        <div className="flex flex-wrap -mx-4 lg:justify-between items-start">
          {/* Left Column - Company Info */}
          <div className="w-full px-4 lg:w-1/2 xl:w-6/12">
            <div className="mb-12 max-w-[570px] lg:mb-0">
              <div className="mb-8">
                <span className="inline-block mb-4 text-base font-semibold text-indigo-600 bg-indigo-50 px-4 py-2 rounded-full">
                  Contact Us
                </span>
                <h2 className="text-gray-900 mb-6 text-[32px] font-bold sm:text-[40px] lg:text-[36px] xl:text-[40px] leading-tight">
                  GET IN TOUCH WITH{" "}
                  <span className="text-indigo-600 relative">
                    US
                    <div className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full"></div>
                  </span>
                </h2>
                <p className="text-base leading-relaxed text-gray-600 mb-9">
                  Moryn Network is where operational excellence meets strategic outsourcing. We specialize in delivering end-to-end offshoring solutions, empowering businesses to scale efficiently, reduce costs, and focus on what truly matters - growth.
                </p>
              </div>

              {/* Contact Info Cards */}
              <div className="space-y-6">
                <div className="group flex items-start p-6 bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100">
                  <div className="bg-indigo-50 text-indigo-600 mr-5 flex h-[50px] w-[50px] items-center justify-center rounded-lg">
                    <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <h4 className="mb-1 text-lg font-semibold text-gray-900">Our Location</h4>
                    <p className="text-gray-600">Bruche, Warrington, England, UK</p>
                  </div>
                </div>

                <div className="group flex items-start p-6 bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100">
                  <div className="bg-green-50 text-green-600 mr-5 flex h-[50px] w-[50px] items-center justify-center rounded-lg">
                    <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <h4 className="mb-1 text-lg font-semibold text-gray-900">WhatsApp Number</h4>
                    <p className="text-gray-600">+44 330-828-5961</p>
                  </div>
                </div>

                <div className="group flex items-start p-6 bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100">
                  <div className="bg-blue-50 text-blue-600 mr-5 flex h-[50px] w-[50px] items-center justify-center rounded-lg">
                    <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <h4 className="mb-1 text-lg font-semibold text-gray-900">Email Address</h4>
                    <p className="text-gray-600">connect@morynnetwork.com</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Contact Form */}
          <div className="w-full px-4 lg:w-1/2 xl:w-5/12">
            <div className="relative p-8 bg-white/80 backdrop-blur-lg rounded-3xl shadow-2xl sm:p-12 border border-gray-200">
              {/* Form Header */}
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Send us a Message</h3>
                <p className="text-gray-600">We'd love to hear from you. Send us a message and we'll respond as soon as possible.</p>
              </div>

              {/* Submission status messages */}
              {submitStatus === 'success' && (
                <div className="mb-6 p-4 bg-green-50 text-green-700 rounded-lg border border-green-200">
                  Message sent successfully! We'll get back to you soon.
                </div>
              )}
              {submitStatus === 'error' && (
                <div className="mb-6 p-4 bg-red-50 text-red-700 rounded-lg border border-red-200">
                  There was an error submitting your message. Please try again.
                </div>
              )}

              <form onSubmit={submitData} className="space-y-6">
                <div className="relative">
                  <input
                    type="text"
                    name="name"
                    placeholder="Enter Your Name"
                    value={userData.name}
                    onChange={postUserData}
                    onFocus={() => setFocusedField("name")}
                    onBlur={() => setFocusedField("")}
                    className={`w-full px-4 py-4 text-gray-900 bg-gray-50 border-2 rounded-xl outline-none transition-all duration-300 placeholder:text-gray-400 ${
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
                    className={`w-full px-4 py-4 text-gray-900 bg-gray-50 border-2 rounded-xl outline-none transition-all duration-300 placeholder:text-gray-400 ${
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
                    className={`w-full px-4 py-4 text-gray-900 bg-gray-50 border-2 rounded-xl outline-none transition-all duration-300 placeholder:text-gray-400 ${
                      focusedField === "phone" ? "border-indigo-500 bg-white shadow-lg" : "border-gray-200 hover:border-gray-300"
                    }`}
                    required
                  />
                </div>

                <div className="relative">
                  <textarea
                    name="message"
                    rows={6}
                    placeholder="Enter Your Message"
                    value={userData.message}
                    onChange={postUserData}
                    onFocus={() => setFocusedField("message")}
                    onBlur={() => setFocusedField("")}
                    className={`w-full px-4 py-4 text-gray-900 bg-gray-50 border-2 rounded-xl outline-none transition-all duration-300 resize-none placeholder:text-gray-400 ${
                      focusedField === "message" ? "border-indigo-500 bg-white shadow-lg" : "border-gray-200 hover:border-gray-300"
                    }`}
                    required
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full px-8 py-4 text-white font-semibold rounded-xl transition-all duration-300 ${
                    isSubmitting
                      ? "bg-gray-400 cursor-not-allowed"
                      : "bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                  }`}
                >
                  {isSubmitting ? (
                    <div className="flex items-center justify-center">
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                      Submitting...
                    </div>
                  ) : (
                    "Send Message"
                  )}
                </button>
              </form>

              {/* Decorative elements */}
              <div className="absolute top-4 right-4 w-20 h-20 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-full opacity-50"></div>
              <div className="absolute bottom-4 left-4 w-16 h-16 bg-gradient-to-br from-purple-100 to-pink-100 rounded-full opacity-50"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactFormWithInfo;