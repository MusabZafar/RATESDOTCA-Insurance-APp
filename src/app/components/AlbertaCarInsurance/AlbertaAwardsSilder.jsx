"use client"
import React, { useState } from 'react';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';

const AlbertaAwardsSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const awardsData = [
    {
      title: "CAA Insurance: WINNER",
      description: `CAA Insurance is the best overall insurance company, say Canadian drivers surveyed by RATESDOTCA. It excels in trustworthiness, policy documents, and app technology. Consumers also perceive CAA as having the cheapest premiums. Half of them opted for CAA due to its competitive pricing and value proposition, for example, complimentary tire coverage.`,
      points: [
        "Rated highest in overall satisfaction by current customers.",
        "Most affordable premiums, according to customers.",
        "Coverage provides good value in return for premiums, customers also say.",
        "Rated highly for having innovative products and coverage options.",
        "Market leader in issuing policy documents that are easy to understand.",
      ],
      image: "/award1.svg",
      awards: [
        { type: "Platinum", name: "Best Overall" },
        { type: "Platinum", name: "Most Trustworthy" },
        { type: "Silver", name: "Auto Claims Experience" },
      ],
    },
    {
      title: "Northbridge Insurance",
      description: `Northbridge Insurance offers home and auto insurance across Canada. Their underwriters and claims personnel are well-versed in the insurance practices specific to each region they serve. Current customers praise Northbridge's claims handling.`,
      points: [
        "Customers are likely to say that Northbridge is a trustworthy brand.",
        "Most customers say Northbridge has products that meet their needs.",
        "Northbridge scores high for its claims service.",
        "Customers say that Northbridge’s claims agents are proactive and knowledgeable.",
        "Customers believe that filing a claim with Northbridge would be hassle-free.",
      ],
      image: "/award1.svg",
      awards: [
        { type: "Gold", name: "Best Overall" },
        { type: "Gold", name: "Most Trustworthy" },
        { type: "Silver", name: "Auto Claims Experience" },
      ],
    },
    {
      title: "Wawanesa Insurance",
      description: `As a mutual insurer, Wawanesa Insurance is owned by its policyholders, a structure that ensures customers are prioritized. Overall, Wawanesa is well-liked by customers, as they believe their premiums are priced fairly and their interactions with the company are hassle-free.`,
      points: [
        "Most Wawanesa customers are happy with their rate.",
        "Top rated in trustworthiness.",
        "Top rated for easy-to-understand policy documents and billing statements.",
        "Customers say Wawanesa's customer portal is easy to navigate.",
        "Wawanesa's customer service is rated highly in all aspects: digital tools, ease of filing a claim, and insurance products.",
      ],
      image: "/award1.svg",
      awards: [
        { type: "Silver", name: "Best Overall" },
        { type: "Silver", name: "Most Trustworthy" },
      ],
    },
  ];

  const handleNext = () => {
    setCurrentSlide((prevSlide) => (prevSlide + 1) % awardsData.length);
  };

  const handlePrev = () => {
    setCurrentSlide((prevSlide) => (prevSlide - 1 + awardsData.length) % awardsData.length);
  };

  return (
    <>
    <section className="py-10 bg-white ">
      <div className="container mx-auto px-4 relative">
        <div className="bg-white shadow-lg rounded-lg p-6 flex items-center">
          <button onClick={handlePrev} className="text-gray-500 hover:text-gray-800 absolute left-0 ml-2">
            <FaChevronLeft size={30} />
          </button>
          <div className="flex flex-col md:flex-row items-center justify-center mx-auto">
            <div className="flex-1 text-center md:text-left">
              <h3 className="text-xl font-bold text-gray-800 mb-2">{awardsData[currentSlide].title}</h3>
              <p className="text-gray-600 mb-4">{awardsData[currentSlide].description}</p>
              <ul className="list-disc pl-5 space-y-2">
                {awardsData[currentSlide].points.map((point, index) => (
                  <li key={index} className="text-gray-600">{point}</li>
                ))}
              </ul>
            </div>
            <div className="flex-1 flex justify-center flex-col">
              <img src={awardsData[currentSlide].image} alt="Insurance Logo" className="mx-auto mb-8 md:mb-0 w-48 " />
              <div className="flex justify-center space-x-4">
                {awardsData[currentSlide].awards.map((award, index) => (
                  <div key={index} className="text-center md:mt-10 px-6">
                    <div className="text-lg font-semibold">{award.type}</div>
                    <div className="text-sm text-gray-600">{award.name}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <button onClick={handleNext} className="text-gray-500 hover:text-gray-800 absolute right-0 mr-2">
            <FaChevronRight size={30} />
          </button>
        </div>
      </div>


      
    </section>

    <section className="py-8 bg-white">
  <div className="container mx-auto px-4">
    <h3 className="text-lg font-bold text-gray-800 mb-4">What factors affect your Alberta car insurance premium?</h3>
    
    <p className="text-sm text-gray-600 mb-4">
      <strong>Your driving and insurance records.</strong> An insurance company's prerogative is to figure out how likely you are to file a claim in the future. To determine that, they consider the following:
    </p>

    <ul className="list-disc pl-5 space-y-2 text-sm text-gray-600">
      <li>The number of years you've had your driver license,</li>
      <li>Whether you have any traffic convictions (think speeding tickets, not parking tickets),</li>
      <li>The number of accidents you've been in and how many you've been at fault for,</li>
      <li>The number of claims you've made in the past,</li>
      <li>Whether you have gaps in your insurance history,</li>
      <li>And whether you've taken driver training from an accredited driving school.</li>
    </ul>

    <p className="text-sm text-gray-600 mt-4">
      <strong>Where you live.</strong> If you live and drive in a city, your premiums will likely be higher than those in a rural area. Car theft isn't as frequent outside major cities, nor are collisions. But insurance companies don't stop at the level of city or town. They base your rate on your forward sortation area (the first three letters of your postal code that denotes geographical boundaries).
    </p>

    <p className="text-sm text-gray-600 mt-4">
      <strong>Your age and gender.</strong> Insurance companies also care about your personal characteristics, including age and gender. Statistical data show that men get into more road accidents than women. They're also more likely to be charged with driving infractions.
    </p>

    <p className="text-sm text-gray-600 mt-4">
      <strong>The type of vehicle.</strong> Insurance companies base a part of your premium on your car's make, model, and year. They need to know how much it might cost to repair or replace your vehicle. Insurers will often give preferred rates to customers with cars that have strong safety and handling features. Your rate will be even lower if thieves don't target your car.
    </p>

    <p className="text-sm text-gray-600 mt-4">
      <strong>How you use your vehicle.</strong> The number of kilometers you drive daily is also of interest to insurance companies. You will pay more for insurance if you have a long commute every day. If you drive a long way to and from work every day, insurers will offer you commuter coverage, which costs more than coverage for cars that are only used occasionally. The latter are rated “pleasure use” cars. To be eligible for pleasure-use rates, you must drive under a certain amount per year. The cutoff varies by insurer.
    </p>

    <p className="text-sm text-gray-600 mt-4">
      <strong>The business environment.</strong> Insurance companies report that the cost of doing business in Alberta is increasing. When operating costs rise, so do premiums. Car insurance companies single out these factors for causing rates to climb:
    </p>

    <ul className="list-disc pl-5 space-y-2 text-sm text-gray-600">
      <li>The rising cost of medical treatment,</li>
      <li>Rising number of severe injuries,</li>
      <li>Insurance fraud,</li>
      <li>And increasing levels of automobile theft in Alberta.</li>
    </ul>

    <p className="text-sm text-gray-600 mt-4">
      The car insurance industry is also feeling the impact of climate change — claims for damage caused by hail, flooding, and wildfire and increasing in Alberta.
    </p>

    <p className="text-sm text-gray-600 mt-4">
      <strong>Politics.</strong> When consumers complain about the price of insurance, governments tend to get involved. For example, in 2017, the Alberta government imposed a cap on premium increases. The province let it expire in 2019 and started an inquiry into the regulatory system. In 2022, Bill 41 went into effect. It aims to streamline the claims process and limit an injured person's ability to sue for damages. The changes brought Alberta's regulatory system in line with other provinces.
    </p>

    <a href="#table-of-contents" className="text-red-500 hover:underline">Back to table of contents</a>
  </div>
</section>

</>

  );
};

export default AlbertaAwardsSlider;
