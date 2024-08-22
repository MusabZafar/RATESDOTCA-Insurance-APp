import React from 'react';
import Image from 'next/image';

const AlbertaInsuranceQuotes = () => {
  return (
    <div className="w-full bg-white py-8">
      <div className="max-w-5xl mx-auto px-4">
        {/* Header Section */}
        <h2 className="text-2xl font-bold text-gray-900 mb-4">
          Compare car insurance quotes and save money in Alberta
        </h2>
        <p className="text-gray-700 mb-4">
          It's expensive to be a driver in Alberta. Shopping around for the best insurance coverage at the lowest price is more important than ever. Knowing a little about how car insurance works can help you find more savings. RATESDOTCA is here to help. Read on to learn about car insurance in Alberta.
        </p>
        <p className="text-gray-700 mb-4">
          Here's the bottom line. You owe it to yourself to explore all your options before committing to an insurance company. We work with over 50 of Canada's best insurance providers, showing you their rates side by side. All you have to do is choose the best one.
        </p>
        <a href="#table-of-contents" className="text-red-500 hover:underline mb-6">
          Back to table of contents
        </a>

        {/* Recent Alberta Car Insurance Section */}
        <h3 className="text-xl font-bold text-gray-900 mt-8">Recent Alberta car insurance quotes</h3>
        <div className="bg-red-500 text-white p-6 rounded-lg shadow-lg mt-4 flex justify-between items-center">
          <div className="flex flex-col justify-center md:w-2/3">
            <h4 className="text-lg font-semibold">
              Recent Auto Insurance Quote from CADOMIN, ALBERTA
            </h4>
            <p>Female, Age 32</p>
            <p className="text-sm">2009 DODGE/RAM JOURNEY R/T 4DR AWD</p>
            <p className="text-xs">August 21, 2024</p>
            <div className="flex justify-between bg-white text-black p-4 rounded-lg mt-4">
              <div>
                <p className="text-lg font-semibold">$157</p>
                <p className="text-sm">/ month</p>
                <p className="text-xs">$1,879 / year</p>
              </div>
              <div>
                <p className="text-lg font-semibold">$229</p>
                <p className="text-sm">/ month</p>
                <p className="text-xs">$2,750 / year</p>
              </div>
              <div>
                <p className="text-lg font-semibold text-green-500">$73</p>
                <p className="text-sm">/ month</p>
                <p className="text-xs">$871 / year</p>
                <p className="text-sm text-green-500">or 31.67%</p>
              </div>
            </div>
          </div>

          {/* Image Section */}
          <div className="relative w-64 h-48 ml-4">
            <Image
              src="/girl.jpg" // Adjust to the correct path
              alt="Woman in car"
              layout="fill" // Ensures the image fills the div
              objectFit="cover" // Ensures the image is properly scaled and cropped to fit
              className="rounded-lg"
            />
          </div>
        </div>

        {/* Footer Note */}
        <p className="text-sm text-gray-600 mt-6">
          Auto insurance quotes are compared from CAA, Coachman Insurance Company, Echelon Insurance, Economical Insurance, Gore Mutual, Pafco, Pembridge, SGI, Travelers, Zenith Insurance Company.
        </p>
      </div>
    </div>
  );
};

export default AlbertaInsuranceQuotes;
