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
      {isOpen && <div className="text-gray-600 mb-4">{answer}</div>}
    </div>
  );
};

// FAQSection Component
const HomeAndCarFAQ = () => {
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
                Frequently asked questions about home and auto insurance bundles
              </h3>
              
            </div>
          </div>
        </div>

        {/* Right side with FAQ items */}
        <div className="lg:w-2/3">
          <FAQItem
            question="What is a multi-line discount?"
            answer={
              <>
                A multi-line discount is another way of saying bundling. Both terms refer to the discount you receive when you buy multiple different insurance policies, such as auto and home, from the same provider.
              </>
            }
          />
          <FAQItem
            question="What happens if my home and car get damaged at the same time?"
            answer={
              <>
                If there is an incident in which your home and car are both damaged, (for example, you reverse into your driveway, and your rear bumper hits your house), a bundled home and auto policy means you may only have to file one claim and may only have to pay one deductible. Without bundling, you would have to file separate claims for home and auto, recounting the event for each insurer, and paying separate deductibles.
              </>
            }
          />
          <FAQItem
            question="How do I bundle home and auto insurance on RATESDOTCA?"
            answer={
              <>
                It’s simple and fast. When you get a free car insurance quote on RATESDOTCA, you will be asked if you want to move your home insurance to the same company for a discount. Select “yes”. Once you receive a quote for the best policy with a home and auto insurance bundle, we’ll connect you with the insurance provider.
              </>
            }
          />
          <FAQItem
            question="When is insurance bundling not a good option?"
            answer={
              <>
                We recommend bundling to most consumers; however, it may not be advantageous for those in unique circumstances. For example, if your home is not insurable, there’s no benefit to bundling it with auto insurance.
              </>
            }
          />
        </div>
      </div>
    </section>
  );
};

export default HomeAndCarFAQ;
