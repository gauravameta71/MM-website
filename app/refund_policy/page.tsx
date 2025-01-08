// components/Terms.js

import Link from "next/link";
import React from "react";

const Terms = () => {
  return (
    <div className="mb-8 mx-auto mt-24 p-4 lg:ml-32 lg:mr-32 sm:ml-8 sm:mr-8 ml-8 mr-8 bg-gray-200 shadow-lg rounded-lg">
      <div className="mb-4">
        {/* <Link href="/" legacyBehavior>
          <a className="inline-flex items-center px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50">
            <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
              <path fillRule="evenodd" d="M7.707 14.707a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l2.293 2.293a1 1 0 010 1.414z" clipRule="evenodd"></path>
            </svg>
            Back
          </a>
        </Link> */}
      </div>
      <h1 className="text-2xl font-bold mb-4 text-black bg-gray-200">
        Refund Policy - Moryn Network
      </h1>
      <h1 className="text-xl font-bold mb-4 text-black bg-gray-200">
        We Resolve All Refund Requests as Per the Given Terms and Conditions:
      </h1>

      <section className="mb-4 bg-gray-200">
        <h2 className="text-lg font-bold mb-2 text-black bg-gray-200">
          Expert’s Unavailability:
        </h2>
        <p className="text-black bg-gray-200">
          If an expert is unavailable to complete the outsourcing services you've requested, and you've paid the full amount, you may place a new order for a service of equal value. Additionally, you will receive a 10GBP bonus for any delays in service delivery due to expert unavailability.
        </p>
        <br />
        <h2 className="text-lg font-bold mb-2 text-black bg-gray-200">
          When the Deadline is Missed:
        </h2>
        <p className="text-black bg-gray-200">
          If you assign a project to us and the designated expert fails to complete it by the agreed deadline, you can request a refund, which will be processed by our customer support team. If the delay is due to incorrect or insufficient information provided by you, no refund will be issued. However, if the expert’s failure to meet the deadline results in incomplete service, you will receive a full refund or credit for a new project. We will take appropriate action against the expert involved. Our customer support team will make the final decision after reviewing the situation.
        </p>
        <br />
        <h2 className="text-lg font-bold mb-2 text-black bg-gray-200">
          Failed Service Deliverables:
        </h2>
        <p className="text-black bg-gray-200">
          If the service provided does not meet the agreed standards or fails to meet your expectations, you can submit a feedback report within 60 days from the date of delivery. After reviewing the feedback, if we determine that the quality of the work is below our standards or failed to meet your requirements, you will be eligible for a refund ranging from 50-100%, depending on the investigation results. To ensure high-quality services, we recommend discussing your project with our experts before final delivery.
        </p>
        <br />
        <h2 className="text-lg font-bold mb-2 text-black bg-gray-200">
          Money-Back Guarantee:
        </h2>
        <p className="text-black bg-gray-200">
          If the service is not delivered as expected, a Money-Back Guarantee request can be processed. You will need to submit the original feedback report, which will be reviewed by our customer support team. The final decision will be made by our customer support team, who will assess the validity of the claim.
        </p>
        <br />
        <h2 className="text-lg font-bold mb-2 text-black bg-gray-200">
          Case Scenarios Where Refund Requests Will Not Be Processed:
        </h2>
        <ul className="bg-gray-200">
          <li className="bg-gray-200 text-black m-2 font-semibold">
            1. When partial payments for the outsourcing services are still due.
          </li>
          <li className="bg-gray-200 text-black m-2 font-semibold">
            2. If feedback is submitted after 60 days from the completion of the service.
          </li>
          <li className="bg-gray-200 text-black m-2 font-semibold">
            3. If the service deadline is less than 72 hours.
          </li>
          <li className="bg-gray-200 text-black m-2 font-semibold">
            4. Refunds will not be processed if the deadline adjustment is requested within 3 days of service delivery.
          </li>
          <li className="bg-gray-200 text-black m-2 font-semibold">
            5. Refunds will not be issued if the client does not actively communicate with the expert and fails to provide the necessary information for the outsourcing service.
          </li>
          <li className="bg-gray-200 text-black m-2 font-semibold">
            6. Refund requests will only be considered if the feedback is provided through the official company email and not through any third-party platforms.
          </li>
        </ul>
      </section>

      {/* Add more sections for different parts of your terms and conditions */}
    </div>
  );
};

export default Terms;
