"use client";
import React, { useState } from "react";

const CheapestInsurance = () => {
  const [showMore, setShowMore] = useState(false);

  const toggleShowMore = () => {
    setShowMore(!showMore);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-red-500 to-pink-500 py-12 md:mt-20 mt-10">
      <div className="w-full max-w-3xl bg-white p-8 rounded-lg shadow-md text-left">
        <h2 className="text-xl md:text-2xl font-bold mb-4 text-center">
          How to get the cheapest auto insurance quote
        </h2>

        <section className="mb-6">
          <p className="text-sm md:text-base mt-2">
            There are a lot of tactics you can use to lower your car insurance
            premiums, but some make more of a difference than others. Here are
            the most impactful moves you can make to lower your rate.
          </p>
          <ul className="list-disc list-inside mt-4 space-y-2">
            <li>
              <strong>Buy a cheaper car:</strong> The vehicle you choose has an
              outsized impact on how much you pay for insurance. It's perhaps
              even as consequential as driver behaviour, potentially more.
              Choose a vehicle that's less likely to be stolen. The Insurance
              Bureau of Canada publishes a list annually of the most frequently
              stolen cars. While thieves often target luxury car brands like
              Lexus, brands like Toyota and Ford make up a significant portion
              of thefts.
            </li>
            <li>
              Also, remember that a fully-optioned car will cost more to repair
              or replace and, therefore, to insure. A vehicle with a basic trim,
              on the other hand, will have lower potential claims costs and will
              be less expensive to insure.
            </li>
            <li>
              Lastly, avoid financing a car. Loan providers and lessors make you
              purchase comprehensive insurance coverage for the vehicle. It
              ensures the lender doesn't lose their investment if you default on
              your loan.
            </li>
          </ul>
        </section>

        {showMore && (
          <>
            <section className="mb-6">
              <ul className="list-disc list-inside mt-4 space-y-2">
                <li>
                  <strong>Keep a clean driving and insurance record:</strong>{" "}
                  This tip doesn't result in immediate savings, but it's up
                  there with buying a cheaper car to keep your premiums low.
                </li>
                <li>
                  Don't rack up traffic tickets, avoid making insurance claims,
                  and always pay your premium on time. Suppose you can maintain
                  a spotless continuous insurance history over the years.
                  Insurance companies will eventually offer you their preferred
                  (lowest) rates.
                </li>
                <li>
                  To protect your reputation as a great driver, consider
                  purchasing an endorsement that covers you from a rate increase
                  on your first at-fault accident. A reputation for good driving
                  behaviour takes time and effort to establish. Still, it will
                  significantly impact your insurance rates in the long run.
                </li>
              </ul>

              <ul className="list-disc list-inside mt-4 space-y-2">
                <li>
                  <strong>Take a pass on optional coverages:</strong> Your car
                  loses value over time. At some point, your car will depreciate
                  to the point where it would be cheaper to replace rather than
                  continue paying for collision and comprehensive insurance.
                  Vehicles five years old or more typically don't need collision
                  or comprehensive insurance.
                </li>
                <li>
                  <strong>Increase your deductible:</strong> The deductible is
                  how much you agree to pay out of pocket for damages before
                  your insurance company pays out your benefit. If you offer to
                  shoulder more of the expense, your insurance company will
                  lower your premium.
                </li>
                <li>
                  <strong>Try usage-based insurance:</strong> If you drive
                  12,000 kilometres a year or less, consider getting a
                  usage-based insurance policy. When you apply for a car
                  insurance policy, insurance companies ask you to predict the
                  number of kilometres you expect to log over the coming year.
                  This leads some people to inflate the number to stay on the
                  safe side. A usage-based policy offers more flexibility than a
                  traditional policy. After you use up your base number of
                  kilometres, you pay for every extra 1,000 kilometres you
                  drive. Essentially, you can err on the side of being a
                  low-mileage driver, reap a cheaper premium, and pay the
                  difference on the off chance you do go over your allotment of
                  kilometres.
                </li>
                <li>
                  <strong>Sign up for telematics:</strong> Telematics refers to
                  insurance technology that monitors your driving habits.
                  Insurance companies give you a compact sensor you install in
                  your car and pair with an app.
                </li>
                <li>
                  Together, the devices can monitor your speed, how hard you
                  brake, and the distance travelled. If the device reflects
                  cautious driving habits, you'll receive a discount at renewal
                  — up to 20% in some cases. Some insurance companies offer an
                  initial discount for enrolling in the program.
                </li>
                <li>
                  Telematics programs are available in Ontario, Nova Scotia, New
                  Brunswick, Quebec, and Alberta. One word of caution: insurance
                  companies can use the information to raise your rates in
                  Ontario.
                </li>
              </ul>
            </section>

            <section className="mb-6">
              <ul className="list-disc list-inside mt-4 space-y-2">
                <li>
                  <strong>Compare rates:</strong> Be sure to compare rates. Car
                  insurance companies in provinces with private insurance
                  markets don't charge the same for coverage. The price of your
                  car insurance depends on the insurer you choose. In 2022,
                  RATESDOTCA drivers saved an average of $882* annually in
                  Ontario. Both the Auto Insurance Rate Board of Alberta and the
                  Financial Services Regulatory Authority of Ontario recommend
                  shopping around as a strategy to find a lower rate.
                </li>
                <li>
                  However, be wary of switching insurance companies midway
                  through your term, as this will likely result in a premium
                  increase. Waiting until your renewal period is recommended to
                  avoid cancellation penalties.
                </li>
              </ul>

              <ul className="list-disc list-inside mt-4 space-y-2">
                <li>
                  <strong>Other tactics worth trying:</strong> Pay for your
                  annual coverage upfront.
                </li>
                <li>
                  Reduce your dependency on your car: the more kilometres you
                  log, the more you'll pay for insurance, so try to incorporate
                  other modes of transportation into your lifestyle, like
                  walking, biking, and public transit.
                </li>
                <li>
                  Take a ministry-approved driver training program. Check with
                  your insurance provider about courses that could earn you a
                  discount on your coverage.
                </li>
                <li>
                  Apply for as many discounts as you can. Examples of typical
                  insurance discounts include:
                </li>
                <ul className="list-disc list-inside ml-6 mt-2 space-y-1">
                  <li>Winter tire discount</li>
                  <li>Alumni and employer discounts</li>
                  <li>Savings for students who maintain a certain GPA</li>
                  <li>
                    Bundling discount (insure multiple cars with the same
                    provider or combine home and auto)
                  </li>
                </ul>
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

export default CheapestInsurance;
