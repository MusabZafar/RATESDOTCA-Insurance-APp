import React from 'react';
import { FaCar, FaClipboardCheck, FaShieldAlt, FaCheckCircle } from 'react-icons/fa';

const HowToUseSection = () => {
  return (
    <section className="py-12 bg-white text-center mt-10">
      <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">How to use RATESDOTCA to get the cheapest car insurance rates</h2>
      <p className="text-gray-600 mb-10">Ready to compare quotes and save?</p>

      <div className="flex flex-col md:flex-row justify-center items-center space-y-8 md:space-y-0 md:space-x-12">
        <div className="flex flex-col items-center">
          <div className="w-16 h-16 bg-red-500 text-white flex justify-center items-center rounded-full mb-4">
            <FaCar className="text-2xl" />
          </div>
          <h3 className="text-lg font-semibold text-gray-800 mb-2">Tell us about your vehicle</h3>
          <p className="text-gray-600">Answer a few basic questions about your driving & car insurance history.</p>
        </div>

        <div className="flex flex-col items-center">
          <div className="w-16 h-16 bg-red-500 text-white flex justify-center items-center rounded-full mb-4">
            <FaClipboardCheck className="text-2xl" />
          </div>
          <h3 className="text-lg font-semibold text-gray-800 mb-2">Compare your quotes</h3>
          <p className="text-gray-600">See quotes from insurance companies side by side.</p>
        </div>

        <div className="flex flex-col items-center">
          <div className="w-16 h-16 bg-red-500 text-white flex justify-center items-center rounded-full mb-4">
            <FaShieldAlt className="text-2xl" />
          </div>
          <h3 className="text-lg font-semibold text-gray-800 mb-2">Choose the right coverage</h3>
          <p className="text-gray-600">Find the right protection for your vehicle.</p>
        </div>

        <div className="flex flex-col items-center">
          <div className="w-16 h-16 bg-red-500 text-white flex justify-center items-center rounded-full mb-4">
            <FaCheckCircle className="text-2xl" />
          </div>
          <h3 className="text-lg font-semibold text-gray-800 mb-2">Get covered</h3>
          <p className="text-gray-600">Connect with the provider and secure your rate.</p>
          <button className="mt-4 px-6 py-2 bg-red-500 text-white rounded-full hover:bg-red-600">Get Quotes</button>
        </div>
      </div>
    </section>
  );
};

export default HowToUseSection;
