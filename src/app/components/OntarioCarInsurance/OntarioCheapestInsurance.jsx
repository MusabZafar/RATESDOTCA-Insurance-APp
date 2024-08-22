"use client";
import React, { useState } from "react";

const OntarioCheapestInsurance = () => {
  const [showMore, setShowMore] = useState(false);

  const toggleShowMore = () => {
    setShowMore(!showMore);
  };

  return (
    <div className="min-h-screen flex items-center justify-center  py-12 md:mt-20 mt-10 bg-[#FF0000]">
      <div className="w-full max-w-3xl bg-white p-8 rounded-lg shadow-md text-left">
        <h2 className="text-xl md:text-2xl font-bold mb-4 text-center">
          How to get the cheapest car insurance in Ontario
        </h2>

        <section className="mb-6">
          <p className="text-sm md:text-base mt-2">
            Maintaining a conviction-free driving record is, without a doubt,
            the best way to keep your premiums down, but there are plenty of other ways to save.
          </p>
          <ul className="list-disc list-inside mt-4 space-y-2">
            <li>
              <strong>Compare quotes:</strong> The easiest way to save money is to compare auto insurance quotes on RATESDOTCA. If you're looking to buy a new car, compare quotes for the vehicles you're considering to see which one is the cheapest to insure.
            </li>
            <li>
              <strong>Increase your deductible:</strong> The deductible is what you must pay out of pocket if you file a claim. The more you agree to pay, the lower your premium will be.
            </li>
            <li>
              <strong>Bundle home and auto insurance:</strong> If you bundle your home and auto insurance under the same insurance company, you can save 5 to 15% off both policies. This is also called a multi-line discount.
            </li>
            <li>
              <strong>Change into winter tires:</strong> Ontario roads face some harsh winter conditions. Save 5% on your car insurance by installing winter tires for the season.
            </li>
            <li>
              <strong>Know what coverage you need:</strong> Review your coverage each year and cancel any add-ons you no longer need. For example, cancelling your collision coverage would make economic sense if you drive an older car and buying a new one would be more cost-effective.
            </li>
            <li>
              <strong>Pay annually:</strong> If you can pay your premiums annually rather than monthly, you can often save a bit. Some insurance companies offer a discount on the payment of annual premiums upfront.
            </li>
            <li>
              <strong>Drive less:</strong> The less you drive, the more you save. If you commute to work via car, switching to transit can slash your premiums. If you don't drive as much as you used to, call your insurance company and let them know.
            </li>
            <li>
              <strong>Driver's education:</strong> Most insurance companies offer discounts for new drivers who complete driver training from a Ministry of Transportation accredited driving school. A defensive driving course can also make you eligible for discounts.
            </li>
            <li>
              <strong>Multi-vehicle discounts:</strong> Like multi-product discounts, multi-vehicle discounts allow you to insure more than one vehicle under the same insurance company to snag a 5 to 15% discount on your premiums.
            </li>
            <li>
              <strong>Group discounts:</strong> If you are part of a professional association, union, or non-profit association, you may be eligible for group discounts.
            </li>
            <li>
              <strong>Safety features:</strong> Installing approved anti-theft devices or safety features on your car can lead to discounts. Check device eligibility before you purchase and install it.
            </li>
          </ul>
        </section>

        {showMore && (
          <>
            <section className="mb-6">
              <h3 className="text-lg md:text-xl font-semibold mb-4">Rising car thefts in Ontario: Protect your wheels and secure affordable coverage</h3>
              <p className="text-sm md:text-base mt-2">
                Car theft poses a significant challenge in Ontario, with one vehicle stolen every 48 minutes. Unfortunately, this problem is on the rise, and it coincides with an upward trend in car prices. Between 2022 and 2023, car prices surged by 21.3%, resulting in an average new vehicle cost of $66,288. These combined factors are driving up insurance costs for all drivers, not only those with theft coverage. Insurance companies must raise rates for all drivers to some extent to cover the claims of customers whose cars have been stolen. This collective adjustment helps manage the costs associated with theft-related claims.
              </p>

              <p className="text-sm md:text-base mt-4">
                To safeguard your vehicle and potentially prevent your insurance premiums from increasing, consider trying some of the following measures.
              </p>

              <ul className="list-disc list-inside mt-4 space-y-2">
                <li>
                  <strong>Choose your car based on insurance cost:</strong> Doing some research will help you control your insurance costs before you even take ownership of a car. The make and model significantly influence insurance. If cost reduction is a priority, opt for an entry-level vehicle — used ones are particularly cost-effective to insure since they don’t require specialized parts and labour. Additionally, modest cars are less appealing to thieves (unlike SUVs and crossovers, which tend to attract their attention). The Equite Association keeps track of models that are less prone to theft, and several GM models make the list.
                </li>
                <li>
                  <strong>Park in a private garage:</strong> If possible, avoid parking overnight outside. The safest place to park your car is in a private, covered garage. Doing this can impede car thieves and might lower your insurance rate.
                </li>
                <li>
                  <strong>Explore aftermarket security systems:</strong> Thieves are outpacing the security measures provided by manufacturers (such as car immobilizers). To enhance protection, consider installing aftermarket devices. Doing so could reduce your risk exposure and potentially lower your car insurance premium. Available products include:
                  <ul className="list-disc list-inside ml-6 mt-2 space-y-1">
                    <li>Steering wheel clubs</li>
                    <li>Wheel locks</li>
                    <li>AirTags</li>
                    <li>OBD port locks</li>
                    <li>Pedal locks</li>
                    <li>Faraday pouches</li>
                    <li>Security cameras for your home and inside your car</li>
                  </ul>
                </li>
              </ul>
            </section>
          </>
        )}

        <div className="text-center mt-6">
          <button
            onClick={toggleShowMore}
            className="px-6 py-2 text-sm md:text-base font-semibold text-white bg-blue-500 rounded-full shadow-md hover:bg-blue-600 transition duration-300"
          >
            {showMore ? "See Less" : "See More"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default OntarioCheapestInsurance;
