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
const OntarioCarFAQItem = () => {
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
                Frequently asked questions about car insurance in Ontario
              </h3>
              <p className="text-gray-600">
                Got more questions about car insurance? We answer them here.
              </p>
            </div>
          </div>
        </div>

        {/* Right side with FAQ items */}
        <div className="lg:w-2/3">
          <FAQItem
            question="Why should Ontario drivers compare car insurance rates?"
            answer={
              <>
                Insurance companies use similar rating factors to determine your
                quote but evaluate risk differently. This results in different
                prices for the same coverage. As a result, provincial regulators,
                like FSRA, recommend shopping around and getting multiple quotes
                before you purchase a policy. It’s the easiest way to ensure you
                get the best rate available.
              </>
            }
          />
          <FAQItem
            question="Which city in Ontario has the cheapest car insurance?"
            answer={
              <>
                According to data from the RATESDOTCA Insuramap, Cloyne, located
                in Eastern Ontario in the Greater Napanee area, has the cheapest
                auto insurance in Ontario; the average auto insurance premium is
                $546 per year.
                <br />
                <br />
                Several other locales have average premiums that are in the
                hundreds of dollars. Most are in Northern and Northwestern
                Ontario, including Summer Beaver, Dryden, and Keewatin (all
                averaged at $586 per year). Kapuskasing’s average premium is
                $888 per year. Chesley, which is in Southwestern Ontario,
                averages out at $894.
                <br />
                <br />
                Generally, car insurance rates trend below the provincial
                average the further away from urbanized areas you get. For
                example, cities like Toronto and Brampton have some of the
                highest insurance rates in the province. In contrast, small
                towns are relatively cheap.
              </>
            }
          />
          <FAQItem
            question="Which city has the most expensive car insurance in Ontario?"
            answer={
              <>
                According to data from the{" "}
                <a
                  href="https://www.ratesdotca.com/insuramap"
                  className="text-red-600 underline"
                >
                  RATESDOTCA Insuramap
                </a>
                , the Ontario cities with the highest car insurance premiums are
                all in the GTA.
                <br />
                <br />
                Brampton has the highest overall premium at $2,707 annually.
                Toronto is second ($2,325), followed by Mississauga ($2,311),
                Richmond Hill ($2,188), and Vaughan ($2,158).
                <br />
                <br />
                Collisions occur more frequently in the GTA, meaning insurance
                companies pay more claims to customers. The high premiums
                represent the increased cost of doing business here.
              </>
            }
          />
          <FAQItem
            question="Which car has the cheapest car insurance in Ontario?"
            answer={
              <>
                Insurance companies pour a lot of resources into accurately
                predicting how much it would cost to repair or replace each car
                model on the road, meaning the make and model of the vehicle you
                drive will significantly impact your rates.
                <br />
                <br />
                So, which models were the cheapest to insure in Ontario last
                year?
                <br />
                <br />
                To find out, we looked at some of the best-selling cars in
                Canada. Then, we compared quotes for a 35-year-old driver from
                Toronto, where the average premium is $2,325. Our persona had no
                convictions or tickets and lived in the west-end postal code of
                M6H.
                <br />
                <br />
                Pickup trucks occupied the top three spots. The best-selling
                2021 GMC Sierra, a light-duty pickup truck, came first,
                commanding premiums of $1,779 per year (about $150 a month).
                <br />
                <br />
                The Chevrolet Silverado ($1,811) and the Ford F-150 ($1,862)
                came in second and third, respectively.
                <br />
                <br />
                According to the Insurance Institute for Highway Safety, pickup
                trucks are among the safest vehicles on the road, which helps
                keep their rates low.
                <br />
                <br />
                Unsurprisingly, pickups also reigned supreme when we compared
                cars by body type.
                <br />
                <br />
                The Chevrolet Colorado cost $1,542 annually ($128 monthly) to
                insure in late 2021.
                <br />
                <br />
                The Honda Civic is one of the most stolen vehicles in Canada,
                which is part of the reason it is more expensive to insure. The
                Civic costs $2,592 annually ($216 monthly) to insure in Toronto.
                <br />
                <br />
                How does your car compare? Check out our{" "}
                <a
                  href="https://www.ratesdotca.com/cheapest-cars-insurance"
                  className="text-red-600 underline"
                >
                  complete rankings of the cars that are cheapest to insure in
                  Ontario in 2022
                </a>
                , including an analysis of cars by price, body segment, and
                overall popularity.
              </>
            }
          />
          <FAQItem
            question="What do statutory accident benefits cover?"
            answer={
              <>
                Statutory accident benefits provide coverage if you are injured
                in an automobile accident, regardless of who is at fault. This
                helps cover the costs of medical expenses, including
                physiotherapy and rehabilitation costs that OHIP doesn’t pay.
                This coverage is mandatory in Ontario and included in a standard
                auto insurance policy, however the Ontario government proposed
                making some accident benefits optional in the 2024 budget. If
                passed, the changes are expected to be implemented by 2026.
                <br />
                <br />
                Here is a more detailed breakdown of what statutory accident
                benefits cover:
                <ul className="list-disc ml-6">
                  <li>
                    <strong>Income Replacement Benefits:</strong> Weekly
                    replacement of 70% of your gross income up to $400 per week.
                  </li>
                  <li>
                    <strong>
                      Medical, Rehabilitation and Attendant Care Benefits:
                    </strong>{" "}
                    Up to $65,000 for serious injuries like sprains and broken
                    bones, and $1 million for catastrophic injuries like loss of
                    limb, paralysis, etc.
                  </li>
                  <li>
                    <strong>Caregiver Benefits:</strong> Up to $250 per week for
                    the first dependant and $50 per week for each additional
                    dependant for catastrophic injuries.
                  </li>
                  <li>
                    <strong>Housekeeping and Home Maintenance Expenses:</strong>{" "}
                    Maximum of up to $100 payout per week in the case of a
                    catastrophic injury.
                  </li>
                  <li>
                    <strong>Death and Funeral Benefits:</strong> Up to $25,000
                    payout to the spouse, $10,000 for each dependent, and a
                    maximum of $6,000 in funeral costs.
                  </li>
                </ul>
                <br />
                Additional protection is available for purchase on top of the
                minimum Statutory Accident Benefits in a basic policy. This
                includes:
                <ul className="list-disc ml-6">
                  <li>
                    <strong>Income Replacement Benefits:</strong> Can be
                    extended to $600, $800, or $1000 per week.
                  </li>
                  <li>
                    <strong>
                      Medical, Rehabilitation and Attendant Care Benefits:
                    </strong>{" "}
                    Can be increased up to $1 million for serious injuries and
                    $2 million for catastrophic injuries.
                  </li>
                  <li>
                    <strong>Caregiver Benefits Expenses:</strong> Can be
                    increased to apply to all injuries, not just catastrophic
                    ones.
                  </li>
                  <li>
                    <strong>Housekeeping and Home Maintenance Expenses:</strong>{" "}
                    Can be increased to apply to injuries, not just catastrophic
                    ones.
                  </li>
                  <li>
                    <strong>Death and Funeral Benefits:</strong> Can be
                    increased to $50,000 for the spouse, $20,000 for each
                    dependant, and $8,000 for funeral costs.
                  </li>
                </ul>
              </>
            }
          />
          <FAQItem
            question="Why do Ontario car insurance rates change so much?"
            answer={
              <>
                Insurers in Ontario must go to the Financial Services Regulatory
                Authority of Ontario (FSRA) to increase (or decrease) rates.
                FSRA releases a list of these insurance companies, and the{" "}
                <a
                  href="https://www.fsrao.ca/"
                  className="text-red-600 underline"
                >
                  approved rate changes
                </a>{" "}
                shortly after approval is granted.
              </>
            }
          />
          <FAQItem
            question="Why are car insurance rates in Ontario going up?"
            answer={
              <>
                Car insurance prices are rising again in Ontario after an
                unprecedented period of no growth during provincially mandated
                quarantines.
                <br />
                <br />
                Mass vaccination programs have allowed Ontarians to return to
                routines resembling pre-pandemic ones, which included much more
                driving. More cars back on the road means drivers are more
                likely to be in a collision that results in a claim, which their
                insurance company will pay.
                <br />
                <br />
                Predictably, the agency that helps regulate auto insurance
                prices approved 56 rate increases by the end of the third
                quarter of 2023, compared with 29 during the same period in
                2022.
                <br />
                <br />
                When COVID-19 first struck Ontario, insurance companies issued
                rebates to policyholders who had decreased their coverage or
                needed financial relief.
                <br />
                <br />
                The story today is very different.
                <br />
                <br />
                Inflation is putting strain on insurers' operating budgets. And
                essential car parts, particularly semiconductors, have been in
                short supply, which is driving up prices.
                <br />
                <br />
                A Canada-wide spike in car thefts is also aggravating the
                situation as drivers with comprehensive insurance file claims to
                have their cars replaced. Thefts in Ontario spiked 48.3% in
                2022, and this year’s count is on track to surpass that.
                <br />
                <br />
                Plus, issues that predate the pandemic, which insurers said were
                forcing them to raise prices, still exist.
                <br />
                <br />
                For example, car repair costs have increased as manufacturers
                introduce new technologies like sensors and cameras to even
                economy cars.
                <br />
                <br />
                There are more collisions, too, and the claims stemming from
                them tend to be more expensive. The province now reports that
                accident benefits and third-party liability claims account for
                over half of all auto insurance claims. Translated, many of
                these claim payouts are going towards legal and medical costs,
                which add up quickly.
                <br />
                <br />
                If you feel like you’re paying too much, one of the most
                effective and immediate ways to lower your car insurance costs
                is to shop around for quotes, according to the{" "}
                <a
                  href="https://www.fsrao.ca/"
                  className="text-red-600 underline"
                >
                  Financial Services Regulatory Authority of Ontario (FSRA)
                </a>
                . Ontario drivers save $877* on average when comparing car
                insurance quotes on RATESDOTCA.
              </>
            }
          />
        </div>
      </div>
    </section>
  );
};
export default OntarioCarFAQItem;
