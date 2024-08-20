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
const CarFAQItem = () => {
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
                Frequently asked questions about car insurance
              </h3>
              <p className="text-gray-600">
                We answer common questions about car insurance to help you make informed decisions.
              </p>
            </div>
          </div>
        </div>

        {/* Right side with FAQ items */}
        <div className="lg:w-2/3">
          <FAQItem
            question="Is it legal to drive without car insurance?"
            answer={
              <>
                No. All registered vehicles in Canada must have insurance, as
                required by law. If you own and drive a vehicle, you are
                required to take out a basic car insurance policy that includes
                all mandatory coverages. You also risk having your license
                suspended, and your vehicle impounded, not to mention facing
                sky-high insurance rates in the future.
                <br />
                <br />
                Here are the penalties for driving without insurance in some
                provinces:
                <ul className="list-disc ml-6">
                  <li>
                    <strong>B.C.:</strong> Fine of $276, no demerit points taken
                    off, according to the{" "}
                    <a
                      href="https://www.icbc.com/"
                      className="text-red-600 underline"
                    >
                      Insurance Corporation of British Columbia
                    </a>
                    .
                  </li>
                  <li>
                    <strong>Alberta:</strong> A fine of $2,875 to $10,000 for
                    the first offence. A second offence carries a fine of $5,000
                    to $20,000.
                  </li>
                  <li>
                    <strong>Saskatchewan:</strong> Driving an unregistered car
                    carries a{" "}
                    <a
                      href="https://www.sgi.sk.ca/"
                      className="text-red-600 underline"
                    >
                      penalty of $580
                    </a>{" "}
                    (basic insurance is included in the cost of registration).
                    Re-offending within 12 months can lead to having your
                    vehicle seized for seven days.
                  </li>
                  <li>
                    <strong>Manitoba:</strong> Driving without registration
                    carries a $298 fine, and{" "}
                    <a
                      href="https://www.mpi.mb.ca/"
                      className="text-red-600 underline"
                    >
                      driving without insurance
                    </a>{" "}
                    carries a $672 fine.
                  </li>
                  <li>
                    <strong>Ontario:</strong> The first offence carries a{" "}
                    <strong>minimum fine of $5,000</strong> and the possibility
                    of license suspension. Repeat offences can result in fines
                    of $10,000 to $50,000 with the possibility of license
                    suspension and the car being impounded for three months (you
                    are charged the impoundment fees). A surcharge of 25% is
                    added to all fines. No demerit points are added.
                  </li>
                  <li>
                    <strong>Quebec:</strong> A fine of up to $2,800, plus an
                    automatic license suspension, with the possibility of{" "}
                    <strong>
                      being barred from obtaining one in the future
                    </strong>
                    .
                  </li>
                  <li>
                    <strong>Nova Scotia:</strong> Convictions result in license
                    suspension and a fine. The fine for a first offence is
                    between $1,250 to $2,000. Repeat convictions carry fines of
                    up to $5,850.
                  </li>
                  <li>
                    <strong>Newfoundland and Labrador:</strong> A fine of $2600
                    and six demerit points. A second or third offence carries a
                    fine of $3900 and six demerit points. Your car's
                    registration may also be canceled, and it could be
                    impounded.
                  </li>
                </ul>
              </>
            }
          />
          <FAQItem
            question="Is RATESDOTCA car insurance service available throughout Canada?"
            answer="RATESDOTCA is currently available to drivers in Ontario and Alberta."
          />
          <FAQItem
            question="Are the auto insurance rates you show accurate?"
            answer="What you see is what you get. The auto insurance quotes you receive are accurate, based on the details you provide. A representative from the insurance company will confirm your information before issuing a policy. As long as your details stay the same, so will your rate."
          />
          <FAQItem
            question="What's a car insurance deductible, and how does it work?"
            answer="A deductible is the amount of money you agree to pay in the event of a claim before your insurance coverage kicks in. A driver with a $500 deductible and $2,000 in damage resulting from an accident will pay $500 out of pocket while the insurance company covers the remaining $1,500. Think of a deductible as your share of the repair cost. Your deductible will also determine your policy premium. The higher the deductible you are willing to pay, the lower your insurance rate will be."
          />
          <FAQItem
            question="Which auto insurance companies will I get quotes from?"
            answer="RATESDOTCA partners with over 50 top insurance companies in Canada, more than any other comparison site. Our partners include Intact, Aviva, Wawanesa, Jevco, and Echelon, to name a few."
          />
        </div>
      </div>
    </section>
  );
};
export default CarFAQItem;
