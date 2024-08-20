"use client"
import React, { useState } from 'react';

const calculatorLists = [
  [
    { label: 'Mortgage Payment Calculator', link: 'Go to Payment Calculator', icon: '/icon_85.webp' },
    { label: 'Mortgage Renewal Calculator', link: 'Go to Renewal Calculator', icon: '/icon_4.webp' },
    { label: 'Mortgage Affordability Calculator', link: 'Go to Affordability Calculator', icon: '/icon_37.webp' },
  ],
  [
    { label: 'Mortgage Stress Test Calculator', link: 'Go to Stress Test Calculator', icon: '/icon_103.webp' },
    { label: 'Mortgage Insurance Calculator', link: 'Go to Insurance Calculator', icon: '/icon_109.webp' },
    { label: 'Land Transfer Tax Calculator', link: 'Go to LTT Calculator', icon: '/icon_112.webp' },
  ],
  [
    { label: 'Land Transfer Tax Calculator', link: 'Go to LTT Calculator', icon: '/icon_118.webp' },
    { label: 'Home Closing Cost Calculator', link: 'Go to Closing Cost Calculator', icon: 'RDOT_Icon_Home_140x140_Black.webp' },
    { label: 'Home Sale Proceeds Calculator', link: 'Go to Sale Proceeds Calculator', icon: 'sale-proceeds-icon-url' },
  ],
];

const MortgageCalculatorCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % calculatorLists.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + calculatorLists.length) % calculatorLists.length);
  };

  return (
    <section className="w-full h-auto bg-white p-10 mt-8 ">
      <div className="bg-white p-8 rounded-lg shadow-lg max-w-7xl mx-auto  border-l-2 md:border-spacing-5 border-red-700">
        <h2 className="text-3xl font-bold text-gray-800 mb-4 text-center">Mortgage Calculators</h2>

        <div className="flex flex-wrap justify-around space-y-6">
          {calculatorLists[currentIndex].map((calculator, index) => (
            <div key={index} className="bg-white w-64 p-4 rounded-lg shadow-lg text-center">
              <div className="flex justify-center items-center mb-4">
                <img src={calculator.icon} alt={calculator.label} className="w-12 h-12" />
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">{calculator.label}</h3>
              <p className="text-red-500 text-sm">{calculator.link}</p>
              <div className="mt-2 bg-red-500 h-1 w-full rounded"></div>
            </div>
          ))}
        </div>

        <div className="flex justify-center items-center mt-8">
          <button onClick={handlePrev} className="text-red-500 font-bold py-2 px-4 rounded-full shadow-md hover:bg-red-500 hover:text-white transition duration-300">{"<"}</button>
          <div className="flex space-x-2 mx-4">
            {calculatorLists.map((_, idx) => (
              <div key={idx} className={`h-3 w-3 rounded-full ${currentIndex === idx ? 'bg-red-500' : 'bg-gray-300'}`}></div>
            ))}
          </div>
          <button onClick={handleNext} className="text-red-500 font-bold py-2 px-4 rounded-full shadow-md hover:bg-red-500 hover:text-white transition duration-300">{">"}</button>
        </div>
      </div>
    </section>
  );
};

export default MortgageCalculatorCarousel;
