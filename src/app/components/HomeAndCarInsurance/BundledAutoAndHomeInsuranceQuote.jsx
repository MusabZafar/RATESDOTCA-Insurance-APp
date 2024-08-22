import React from 'react';

const BundledAutoAndHomeInsuranceQuote = () => {
  return (
    <div className="w-full py-8">
      <div className="max-w-6xl mx-auto bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-2xl font-bold mb-4 text-gray-900 text-center">Recent Bundled Auto And Home Insurance Quote in Canada</h2>

        <div className="bg-gradient-to-r from-red-500 to-pink-600 p-6 rounded-lg text-white flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
          {/* Left Section - Vehicle Information */}
          <div className="text-center md:text-left">
            <p className="text-lg font-semibold">Male, Age 54</p>
            <p className="text-xl font-bold">2024 KIA EV9 LAND 4DR AWD</p>
            <p className="text-sm">INROW IN KINGSTON, ON</p>
            <p className="text-xs mt-2">August 21, 2024</p>
          </div>

          {/* Middle Section - Quote Information */}
          <div className="flex justify-between w-full md:w-auto bg-white rounded-lg text-black p-4 shadow-lg">
            <div className="text-center mx-4">
              <p className="text-lg font-bold">Cheapest Quote</p>
              <p className="text-xl font-bold">$206 <span className="text-sm">/month</span></p>
              <p className="text-sm text-gray-500">$2,466 / year</p>
            </div>
            <div className="text-center mx-4">
              <p className="text-lg font-bold">Average Quote</p>
              <p className="text-xl font-bold">$341 <span className="text-sm">/month</span></p>
              <p className="text-sm text-gray-500">$4,089 / year</p>
            </div>
            <div className="text-center mx-4">
              <p className="text-lg font-bold">Savings</p>
              <p className="text-xl font-bold">$135 <span className="text-sm">/month</span></p>
              <p className="text-sm text-gray-500">$1,623 / year</p>
              <p className="text-sm font-bold text-pink-600">39.69%</p>
            </div>
          </div>

          {/* Pagination Section */}
          <div className="flex space-x-2">
            <span className="w-3 h-3 bg-white rounded-full inline-block"></span>
            <span className="w-3 h-3 bg-white opacity-50 rounded-full inline-block"></span>
            <span className="w-3 h-3 bg-white opacity-50 rounded-full inline-block"></span>
          </div>
        </div>

        <p className="text-gray-500 text-center mt-4">
          Auto and home insurance bundle quotes are compared from CAA, Echelon Insurance, Economical Insurance, Gore Mutual
        </p>
      </div>
    </div>
  );
};

export default BundledAutoAndHomeInsuranceQuote;
