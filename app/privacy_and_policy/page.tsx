import React from "react";

const Privacy = () => {
  return (
    <div className="flex flex-col items-center bg-white text-black min-h-screen p-8 pt-28">
      <h1 className="text-3xl font-bold mb-6">Privacy Policy - MindMosaic</h1>

      <section className="w-full max-w-4xl bg-gray-100 rounded-lg shadow-lg p-8 mb-8">
        <h2 className="text-2xl font-semibold mb-4">1. Introduction</h2>
        <p className="text-base leading-6 mb-4">
          Welcome to MindMosaic, your trusted provider of assignment services.
          We are committed to safeguarding the privacy of our users. This Privacy Policy outlines how we collect, use, disclose, and protect your personal information when you use our website and services.
        </p>

        <h2 className="text-2xl font-semibold mb-4">2. Information We Collect</h2>
        <p className="text-base leading-6 mb-4">
          We may collect personal information from you when you use our website or avail yourself of our assignment services. This information may include, but is not limited to:
        </p>
        <ul className="list-disc list-inside mb-4">
          <li>Name</li>
          <li>Email</li>
          <li>Address</li>
          <li>Contact Details</li>
          <li>Academic Details</li>
          <li>Payment Information</li>
        </ul>

        <h2 className="text-2xl font-semibold mb-4">3. How We Use Your Information</h2>
        <p className="text-base leading-6 mb-4">
          To request our services, you must provide accurate and complete information, including assignment details, deadlines, and any specific requirements. MindMosaic reserves the right to refuse service if we believe the request violates any academic integrity policies.
        </p>

        <h2 className="text-2xl font-semibold mb-4">4. Payment</h2>
        <p className="text-base leading-6 mb-4">
          We use the collected information for the following purposes:
        </p>
        <ul className="list-disc list-inside mb-4">
          <li>To provide and improve our assignment services</li>
          <li>To process payments and prevent fraud</li>
          <li>To personalize your user experience</li>
          <li>To comply with legal obligations</li>
        </ul>

        <h2 className="text-2xl font-semibold mb-4">5. Information Sharing and Disclosure</h2>
        <p className="text-base leading-6 mb-4">
          We do not sell, trade, or otherwise transfer your personal information to outside parties. However, we may share your information with trusted third parties who assist us in operating our website, conducting our business, or providing services to you, as long as those parties agree to keep this information confidential.
        </p>

        <h2 className="text-2xl font-semibold mb-4">6. Security</h2>
        <p className="text-base leading-6 mb-4">
          We take appropriate measures to protect your personal information from unauthorized access, disclosure, alteration, and destruction. We use industry-standard security protocols and technology to ensure the security of your data.
        </p>

        <h2 className="text-2xl font-semibold mb-4">7. Cookies and Tracking Technologies</h2>
        <p className="text-base leading-6 mb-4">
          Our website may use cookies and similar tracking technologies to enhance your user experience. You have the option to control cookies through your browser settings, but please note that disabling cookies may affect the functionality of our website.
        </p>

        <h2 className="text-2xl font-semibold mb-4">8. Contact Us</h2>
        <p className="text-base leading-6 mb-4">
          If you have any questions or concerns regarding our Privacy Policy, please contact us at <a href="mailto:nick@themindmosaic.com" className="text-blue-500 underline">nick@themindmosaic.com</a>.
        </p>
      </section>
    </div>
  );
};

export default Privacy;
