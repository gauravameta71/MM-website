// components/Terms.js

import Link from "next/link";
import React from "react";

const CancellationPolicy = () => {
  return (
    <div className="mb-8 mx-auto mt-24 p-4 lg:ml-32 lg:mr-32 sm:ml-8 sm:mr-8 ml-8 mr-8 bg-gray-200 shadow-lg rounded-lg">
      <h1 className="text-2xl font-bold mb-4 text-black bg-gray-200">
        Our Cancellation Policy - Moryn Network
      </h1>

      <section className="mb-4 bg-gray-200">
        <h2 className="text-lg font-bold mb-2 text-black bg-gray-200">
          Moryn Network provides clients with the option to cancel outsourcing and offshoring services under the following conditions:
        </h2>

        <br />

        <ul className="font-semibold bg-gray-200">
          <li className="bg-gray-200 text-black m-4 text-semibold">
            1. If the client places the order twice and requests cancellation of one.
          </li>
          <li className="bg-gray-200 text-black m-4 text-semibold">
            2. If there is a change in the scope or requirements of the project due to adjustments in client needs.
          </li>
          <li className="bg-gray-200 text-black m-4 text-semibold">
            3. If we are unable to complete the project due to a lack of available offshore experts.
          </li>
          <li className="bg-gray-200 text-black m-4 text-semibold">
            4. If the project cannot be delivered by the agreed deadline due to unforeseen circumstances.
          </li>
          <li className="bg-gray-200 text-black m-4 text-semibold">
            5. If the client breaches any terms and conditions outlined in the service agreement.
          </li>
        </ul>
      </section>
    </div>
  );
};

export default CancellationPolicy;
