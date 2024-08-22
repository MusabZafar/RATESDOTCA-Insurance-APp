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
const QuebecFAQItem = () => {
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
                Frequently asked questions about car insurance in Quebec
              </h3>
              <p className="text-gray-600">
                We answer common questions about car insurance in Quebec to help you make informed decisions.
              </p>
            </div>
          </div>
        </div>

        {/* Right side with FAQ items */}
        <div className="lg:w-2/3">
          <FAQItem
            question="Can you drive without car insurance in Quebec?"
            answer={
              <>
                No, you need valid car insurance to legally drive in Quebec. It’s the law across Canada. In addition, Quebec drivers must have a valid driver’s licence (Class 5 licence is required to drive a passenger vehicle), and a copy of the vehicle registration.
              </>
            }
          />
          <FAQItem
            question="What car insurance is mandatory in Quebec?"
            answer={
              <>
                By law, you need both public and private car insurance in Quebec. The public plan covers bodily injury, while the private plan provides coverage for damage to property and additional liability coverage.
                <div>
                  <ul>
                    <li>Income replacement following an accident</li>
                    <li>Compensation for permanent impairment</li>
                    <li>Compensation for private care expenses</li>
                    <li>Medication and medical supplies</li>
                    <li>Personal home assistance</li>
                    <li>Death benefits if you have lost a loved one</li>
                  </ul>
                </div>
              </>
            }
          />
          <FAQItem
            question="What types of optional auto insurance are available in Quebec?"
            answer={
              <>
                You are not legally required to purchase insurance coverage for repairs to your own vehicle, but coverage is available and recommended most of the time. The most common optional auto insurance coverages in Quebec are:
                <div>
                  <ul>
                    <li>Collision: Covers repairs to your vehicle following a collision</li>
                    <li>Comprehensive: Covers damage to your vehicle caused by non-collision events such as hail, theft, or vandalism</li>
                    <li>All perils: Combines collision and comprehensive coverage</li>
                  </ul>
                </div>
              </>
            }
          />
          <FAQItem
            question="How much is car insurance in Quebec?"
            answer={
              <>
                According to the latest stats from the Insurance Bureau of Canada, the average car insurance premium in Quebec is $717 per year, or $59.75 per month. Drivers in Montreal and other dense urban areas face the highest premiums in the province, while rural Quebec has the cheapest rates.
              </>
            }
          />
          <FAQItem
            question="How does no fault car insurance work in Quebec?"
            answer={
              <>
                Under Quebec’s public insurance model, all Quebecers involved in motor accidents are covered for bodily injury, regardless of who is at fault for the accident. You will receive compensation from SAAQ and not the other driver. This is called no fault insurance. As a result, you cannot sue the person responsible for an accident in which you were involved.
              </>
            }
          />
          <FAQItem
            question="Who regulates auto insurance in Quebec?"
            answer={
              <>
                In Quebec, car insurance companies must join the Groupement des assureurs automobiles (GAA). This organization regulates pricing. They use two tools to determine fair rates in the province:
                <div>
                  <ul>
                    <li>The Automobile Statistical Plan: Analyses last year’s premiums and claims to calculate how much insurers should charge for coverage.</li>
                    <li>The Fichier central des sinistres automobiles: Essentially a record of accidents and claims for each driver in Quebec.</li>
                  </ul>
                </div>
              </>
            }
          />
          <FAQItem
            question="What other factors influence car insurance premiums in Quebec?"
            answer={
              <>
                Quebec’s car insurance companies base your premiums on a number of different factors, including:
                <div>
                  <ul>
                    <li>How often you drive: The more you drive, the more likely you are to be involved in a collision.</li>
                    <li>Your driving history: A driving infraction on your record, especially if it leads to demerit points, will cause your annual premiums to increase.</li>
                    <li>The make and model of your car: Some cars cost more to repair, or are notoriously popular with car thieves.</li>
                    <li>Where you live: Drivers who live in rural Quebec, where there are typically fewer cars on the roads, pay less than drivers who live in the province’s urban centres like Montreal, Quebec City, Laval, and Gatineau.</li>
                  </ul>
                </div>
              </>
            }
          />
          <FAQItem
            question="Do I need winter tires in Quebec?"
            answer={
              <>
                Yes, cars registered in Quebec are legally required to install winter tires from December to mid-March, every year. If you get caught driving without winter tires during this winter period, you will face a fine of $200-$300.
              </>
            }
          />
          <FAQItem
            question="How can I get cheap car insurance in Quebec?"
            answer={
              <>
                Follow these tips for maximum savings:
                <div>
                  <ul>
                    <li>Practice defensive driving and don’t speed. A clean driving record is the easiest way to get the cheapest rates.</li>
                    <li>Increase your deductible. The amount you are able to pay in the event of a claim, in exchange for a lower premium.</li>
                    <li>Bundle insurance policies. Many insurance companies offer a discount if you purchase both your auto and home insurance with them.</li>
                  </ul>
                </div>
              </>
            }
          />
        </div>
      </div>
    </section>
  );
};

export default QuebecFAQItem;
