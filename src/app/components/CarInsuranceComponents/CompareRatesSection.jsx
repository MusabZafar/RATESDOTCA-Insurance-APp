"use client";
import React from "react";
import Image from "next/image";
import CoupleImage from "/public/couple.webp"; // Ensure you replace this with the correct path to your image

const CompareRatesSection = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-white py-12">
      <div className="w-full max-w-7xl mx-auto flex flex-col md:flex-row bg-white shadow-lg rounded-lg overflow-hidden">
        
        {/* Left side with the gradient background and text */}
        <div className="w-full md:w-1/2 p-8 md:py-12 bg-gradient-to-r from-red-500 to-pink-500 text-white">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            How much does it cost to compare car insurance rates on RATESDOTCA?
          </h2>
          <p className="text-lg mb-4">
            RATESDOTCA is 100% free, and we are committed to saving you time and money.
          </p>
          <h3 className="text-xl font-semibold mb-2">What's the catch?</h3>
          <p className="text-lg mb-4">
            There's no catch and no hidden costs or strings attached. We make our money from our partners, not from you.
          </p>
          <h3 className="text-xl font-semibold mb-2">Is it cheaper to shop direct?</h3>
          <p className="text-lg mb-4">
            No. Your quotes come straight from auto insurance companies. They are the same rates you would get if you called them directly.
          </p>
          <h3 className="text-xl font-semibold mb-2">The last word</h3>
          <p className="text-lg mb-8">
            RATESDOTCA makes buying car insurance easy. We compare more insurance providers than anyone else, so you can be confident that you are getting the best deal.
          </p>
          <button className="px-6 py-3 text-lg font-semibold bg-white text-red-500 rounded-full shadow-md hover:bg-gray-100 transition duration-300">
            Get Quotes
          </button>
        </div>

        {/* Right side with the image */}
        <div className="w-full md:w-1/2 mt-24">
          <Image
            src={CoupleImage}
            alt="Couple looking at insurance rates"
            className="object-cover w-full h-full"
            layout="responsive"
            priority
          />
        </div>
      </div>
    </div>
  );
};

export default CompareRatesSection;
