import React from 'react';

const CompareInsuranceQuotes = () => {
  return (
    <div className="flex flex-col md:flex-row items-center justify-between bg-gradient-to-r from-red-600 to-pink-600 p-8 rounded-lg shadow-lg">
      <div className="w-full md:w-1/2">
        <img
          src="/c.jpg" // Replace with the actual path to your image
          alt="Comparing Insurance Quotes"
          className="rounded-lg shadow-md w-full h-auto object-cover"
        />
      </div>
      <div className="w-full md:w-1/2 mt-6 md:mt-0 md:ml-8">
        <h2 className="text-3xl font-semibold text-white">Why should I compare car insurance quotes from different companies?</h2>
        <p className="text-white mt-4">
          Which car insurance company is right for you? It's impossible to know for sure if you don't shop the market.
        </p>
        <p className="text-white mt-4">
          Insurance companies charge different rates for the same coverage. That means there are savings to be found. Last year, drivers who shopped for car insurance quotes on RATESDOTCA saved an average of $882 on their annual premium.
        </p>
        <p className="text-white mt-4">
          RATESDOTCA makes insurance transparent, simple, and fun. By comparing quotes, you can easily see which company offers you the best insurance rate based on your unique driving history and insurance needs.
        </p>
        <p className="text-white mt-4">
          Find out why people trust us to find the cheapest car insurance quotes in Canada and compare rates today. Ready? Let's get started.
        </p>
        <button className="mt-6 bg-white text-red-600 font-semibold py-2 px-4 rounded-lg shadow hover:bg-gray-200">
          Get Quotes
        </button>
      </div>
    </div>
  );
};

export default CompareInsuranceQuotes;
