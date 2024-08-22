"use client";
import React, { useState } from "react";
import QM from "/public/questionmark.png";
import Image from "next/image";

// FAQItem Component
const FAQItem = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b">
      <div
        className="flex justify-between items-center py-4 cursor-pointer"
        onClick={() => setIsOpen(!isOpen)}
      >
        <h4 className="text-lg font-semibold text-gray-800">{question}</h4>
        <span className="text-red-500 text-xl">{isOpen ? "-" : "+"}</span>
      </div>
      {isOpen && <p className="text-gray-600 mb-4">{answer}</p>}
    </div>
  );
};

// FAQSection Component
const AlbertaFAQItem = () => {
  return (
    <section className="max-w-7xl mx-auto px-4 lg:px-8 py-10 mt-14 mb-8">
      <div className="lg:flex lg:items-start">
        {/* Left side with the question mark and introductory text */}
        <div className="lg:w-1/3 mb-8 lg:mb-0 md:mr-16">
          <div className="flex items-start space-x-4 md:flex-col">
            <div className="text-red-500 sm:text-4xl">
              <span className="material-icons">
                <Image src={QM} alt="error" height={50} width={50} />
              </span>
            </div>
            <div>
              <h3 className="text-3xl font-bold text-gray-800 mb-2">
                Frequently asked questions about car insurance in Alberta
              </h3>
              <p className="text-gray-600">
                We answer common questions about car insurance in Alberta to help you make informed decisions.
              </p>
            </div>
          </div>
        </div>

        {/* Right side with FAQ items */}
        <div className="lg:w-2/3">
          <FAQItem
            question="Why is Alberta car insurance so expensive?"
            answer={
              <>
                Alberta car insurance is expensive due to population density, distracted driving, and car theft.
                <br/><br/>
                <strong>Busy roads:</strong> Alberta’s two major cities, Calgary and Edmonton, are also among the largest in Canada. These urban centers are home to some of the busiest roads in the country. 
                <br/><br/>
                <strong>Cell phone use:</strong> From 2012 to 2019, Alberta averaged 24,000 convictions per year for distracted driving due to cell phone use. 
                <br/><br/>
                <strong>Auto theft:</strong> Alberta has a disproportionately high rate of vehicle thefts. In 2020, 19,215 vehicles were stolen in the province.
              </>
            }
          />
          <FAQItem
            question="I am a newcomer to Canada. Can I get car insurance in Alberta?"
            answer={
              <>
                Car insurance is mandatory in Alberta. But before you can get insurance, you need a license. Operating a car without one is illegal.
                Some countries have reciprocal licensing agreements with Alberta. You can exchange your current license for a Class 5 Alberta license without additional training if you have a full license from certain countries like Australia, Germany, and the United States.
              </>
            }
          />
          <FAQItem
            question="Does my auto insurance cover me if I drive for Uber or Lyft?"
            answer={
              <>
                Your car insurance policy won’t cover you if you drive for a rideshare app. The good news is ridesharing insurance has been available to Albertans since 2016, introduced with Bill 16. You’ll need personal insurance as well as a commercial insurance policy if you drive for Uber or Lyft.
              </>
            }
          />
        </div>
      </div>
    </section>
  );
};

export default AlbertaFAQItem;
