import React from 'react';
import Image from 'next/image';
import sampleImage from '/public/girl2.jpg'; // replace with your actual image path

const SaveOnInsurance = () => {
  return (
    <div className="w-full bg-gradient-to-r from-red-600 via-pink-500 to-pink-700 py-8">
      <div className="max-w-7xl mx-auto p-6 flex flex-col lg:flex-row items-center justify-between">
        {/* Left Section */}
        <div className="lg:w-1/2 text-white">
          <h2 className="text-3xl font-bold mb-4">
            Save on home and car insurance bundles with RATESDOTCA
          </h2>
          <p className="mb-4 text-lg">
            Bundling your home, condo or tenant insurance with your car insurance could save you hundreds of dollars each year.
          </p>
          <p className="mb-4 text-lg">
            Use RATESDOTCA to find a better rate. Compare quotes for insurance bundles today.
          </p>
          <button className="bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-full font-semibold">
            Get Quotes
          </button>
        </div>

        {/* Right Section */}
        <div className="lg:w-1/2 mt-6 lg:mt-0">
          <Image
            src={sampleImage} // Use your image path here
            alt="Save on Insurance"
            className="rounded-lg"
            width={600} // Adjust as per your requirement
            height={400} // Adjust as per your requirement
          />
        </div>
      </div>
    </div>
  );
};

export default SaveOnInsurance;
