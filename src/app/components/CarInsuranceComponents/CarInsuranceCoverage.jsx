"use client"
import React, { useState } from 'react';

const CarInsuranceCoverage = () => {
  const [showMore, setShowMore] = useState(false);

  const toggleShowMore = () => {
    setShowMore(!showMore);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-red-500 to-pink-500 py-12 md:mt-20 mt-10">
      <div className="w-full max-w-3xl bg-white p-8 rounded-lg shadow-md text-left">
        <h2 className="text-xl md:text-2xl font-bold mb-4 text-center">Types of car insurance coverage in Canada</h2>
        
        <section className="mb-6">
          <h3 className="text-lg md:text-xl font-semibold">Mandatory coverages</h3>
          <p className="text-sm md:text-base mt-2">
            Every Canadian province and territory requires drivers to have car insurance. The types and amounts of coverage needed vary by location.
          </p>
          <p className="text-sm md:text-base mt-2">
            Mandatory car insurance requirements typically include the following coverages:
          </p>
          <ul className="list-disc list-inside mt-2">
            <li><strong>Third-party liability:</strong> This coverage protects against losses incurred from third-party claims when you're at fault for causing an accident. This includes damage to someone else's property, bodily injury, or death. Your auto insurance quote will always include third-party auto insurance coverage since it's mandatory across all provinces and territories in Canada.</li>
            <li><strong>Direct compensation-property damage (DCPD):</strong> This coverage means the insurer compensates you directly when your vehicle is damaged in an accident for which you are not at fault. It covers the damage to your car, its contents, and the loss of use of your vehicle. Property damage coverage is mandatory in most provinces.</li>
            <li><strong>Uninsured automobile protection:</strong> This coverage protects you if you get in an accident with someone who does not have valid insurance coverage. It can also protect you if you're the victim of a hit-and-run.</li>
            <li><strong>Accident benefits:</strong> This coverage protects you from injury in a collision, whether you are the driver, a passenger, a pedestrian, or a cyclist. There are four primary accident benefits: income replacement, medical, death/funeral, and miscellaneous.</li>
          </ul>
        </section>

        {showMore && (
          <>
            <section className="mb-6">
              <h3 className="text-lg md:text-xl font-semibold">Optional car insurance coverage</h3>
              <p className="text-sm md:text-base mt-2">
                These types of coverage are usually optional and can be added to a car insurance policy if you want extra protection. Note that in some provinces or territories, these coverages may be mandatory.
              </p>
              <ul className="list-disc list-inside mt-2">
                <li><strong>Collision coverage:</strong> This coverage protects your vehicle against damage from a collision with an object (like another car). With this coverage, your provider will pay to repair or replace your vehicle up to its actual cash value, regardless of who is at fault. Collision insurance is not mandatory, except in Manitoba.</li>
                <li><strong>Comprehensive coverage:</strong> Comprehensive insurance covers non-collision damage to your vehicle, such as theft, hail, vandalism, etc. Comprehensive insurance is only mandatory in Manitoba.</li>
                <li><strong>Specified perils coverage:</strong> This coverage protects against damages caused by named perils, such as theft, attempted theft, explosions, and natural disasters like fire or lightning. Only perils specified by the policy are covered.</li>
                <li><strong>All-perils coverage:</strong> This coverage is a combination of both collision and comprehensive insurance. All-perils coverage protects your vehicle from all causes of loss except those directly mentioned as exclusions in your policy. It also provides additional protection if your car is stolen or damaged by another driver.</li>
              </ul>
            </section>

            <section className="mb-6">
              <h3 className="text-lg md:text-xl font-semibold">Endorsements</h3>
              <p className="text-sm md:text-base mt-2">
                Insurance endorsements are another optional coverage type, often referred to as "riders."
              </p>
              <p className="text-sm md:text-base mt-2">
                These coverages are purchased in addition to your base policy and change the terms of the contract. Endorsements can be used to add, delete, alter, or exclude coverage, and adding them will increase the cost of your insurance.
              </p>
              <p className="text-sm md:text-base mt-2">
                Endorsements can be added at any point, meaning you don't have to wait for your policy's renewal period to adjust your coverage.
              </p>
              <p className="text-sm md:text-base mt-2">
                Here are the most common endorsements available to drivers in Ontario and Alberta:
              </p>

              <h4 className="text-md md:text-lg font-semibold mt-4">Ontario endorsements</h4>
              <ul className="list-disc list-inside mt-2">
                <li><strong>OPCF 20:</strong> Coverage for Transportation Replacement: Provides replacement transportation and rental car insurance if you get into a car accident or if your car is stolen.</li>
                <li><strong>OPCF 27:</strong> Liability for Damage to Non-Owned Automobile(s): Provides comprehensive collision coverage for vehicles you rent or borrow. Your third-party liability and accident benefits will also be extended to your temporary vehicle. Coverage is active while driving in Canada and the U.S. If you have this endorsement, you don't need to purchase insurance from a car rental service.</li>
                <li><strong>OPCF 39:</strong> Accident Waiver/Forgiveness: Your claims and driving histories greatly impact how much you pay on car insurance. If you get into an accident, your premium will likely rise upon renewal. Adding this endorsement will ensure that your premiums will not increase in the event of your first at-fault accident and your first claim.</li>
                <li><strong>OPCF 43:</strong> Waiver of Depreciation: This endorsement prevents your insurance company from factoring in depreciation from the value of your car when settling for damage or loss. You'll be able to replace your car with one of the same make and value.</li>
                <li><strong>OPCF 44R:</strong> Family Protection Coverage: This endorsement provides extra compensation if you are involved in an accident with a driver who doesn't have adequate insurance coverage to cover the full cost of your medical expenses. This endorsement will bridge the gap so that you receive the outstanding funds.</li>
              </ul>

              <h4 className="text-md md:text-lg font-semibold mt-4">Alberta endorsements</h4>
              <p className="text-sm md:text-base mt-2">
                Alberta has two categories of endorsements: Standard Endorsement Forms (SEF) and non-standard endorsements.
              </p>
              <p className="text-sm md:text-base mt-2">
                Non-standard endorsements have conditional approval from the Superintendent of Insurance and are offered by insurance companies that look to address unique coverage needs. SEFs have been approved for use by the Superintendent of Insurance and are commonly available in Alberta. The most popular endorsements in Alberta are listed below.
              </p>
              <ul className="list-disc list-inside mt-2">
                <li><strong>Comprehensive Cover Limited Glass (SEF 13D):</strong> Instead of increasing your coverage, this endorsement can either limit or exclude coverage for glass damage caused by rocks, chips, and other "debris." By adding this to your policy, your premiums are reduced.</li>
                <li><strong>Loss of Use (SEF 20):</strong> Provides daily reimbursement for taxis or rental cars if your vehicle is damaged and unusable. Daily amounts are capped.</li>
                <li><strong>Legal Liability for Damage to Non-Owned Automobiles (SEF 27):</strong> Provides car insurance for rented or borrowed cars. Extends any physical damage coverage you carry on your car insurance policy to any rented or borrowed vehicles. Your deductibles on your primary insurance policy are also extended. If you're driving anywhere in Canada or the U.S, this endorsement covers you.</li>
                <li><strong>Accident Rating Waiver (SEF 39):</strong> This prevents your premium from increasing at renewal if you have an at-fault accident during your insurance term.</li>
                <li><strong>Limited Waiver of Depreciation (SEF 43R):</strong> This endorsement prevents your insurance company from factoring in depreciation when you file a claim to be reimbursed for the repair or replacement of your car. You'll be able to get a replacement car for the same value as your old car without factoring in your old car's decline in value over time. This endorsement is usually available only for newer cars.</li>
                <li><strong>Family Protection (SEF 44):</strong> Protects you and your family members if you're involved in an accident with an underinsured or uninsured driver. Without this coverage, you may not have your claim fully paid, given the high cost of medical rehabilitation for multiple injured people. This endorsement ensures that your claims are covered, even if the uninsured party cannot pay.</li>
              </ul>
            </section>
          </>
        )}

        <div className="text-center mt-6">
          <button
            onClick={toggleShowMore}
            className="px-6 py-2 text-sm md:text-base font-semibold text-white bg-blue-500 rounded-full shadow-md hover:bg-blue-600 transition duration-300"
          >
            {showMore ? 'See Less' : 'See More'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default CarInsuranceCoverage;
