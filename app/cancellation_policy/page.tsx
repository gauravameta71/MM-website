// components/Terms.js

import Link from "next/link";
import React from "react";

const Privacy = () => {
  return (
    <div className=" mb-8  mx-auto mt-8 p-4 lg:ml-32 lg:mr-32 sm:ml-8 sm:mr-8 ml-8 mr-8 bg-gray-200 shadow-lg rounded-lg">
       <div className="mb-4">
        <Link href="/" legacyBehavior>
          <a className="inline-flex items-center px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50">
            <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
              <path fillRule="evenodd" d="M7.707 14.707a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l2.293 2.293a1 1 0 010 1.414z" clipRule="evenodd"></path>
            </svg>
            Back
          </a>
        </Link>
      </div>
      <h1 className="text-2xl font-bold mb-4 text-black bg-gray-200">
        Our Cancellation Policy - MindMosaic
      </h1>

      <section className="mb-4 bg-gray-200">
        <h2 className="text-lg font-bold mb-2 text-black bg-gray-200">
          MindMosaic provides an option of cancellation of any of the
          orders as now and then students have to drop the idea of taking the
          help of external sources due to some reasons. We do cancel the order
          by following conditions given below:
        </h2>

        <br />
        
          <ul className="font-semibold bg-gray-200 ">
            <li className="bg-gray-200 text-black m-4 text-semibold">
              1. If a student places the order twice and wants to cancel one.
            </li>
            <li className="bg-gray-200 text-black m-4 text-semibold">
              2. If the requirements of the assignment have been changed by his/
              her tutor.
            </li>
            <li className="bg-gray-200 text-black m-4 text-semibold">
              3. In case if we are not able to complete the project due to the
              absence of the experts.
            </li>
            <li className="bg-gray-200 text-black m-4 text-semibold">
              4. In case, we cannot complete the work until the given period.
            </li>
            <li className="bg-gray-200 text-black m-4 text-semibold">
              6. If the customer breaches any terms and conditions mentioned.
            </li>
            
          </ul>
        
      </section>
    </div>
  );
};

export default Privacy;
