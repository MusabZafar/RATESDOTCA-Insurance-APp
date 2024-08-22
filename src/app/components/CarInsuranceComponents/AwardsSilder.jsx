"use client"
import React, { useState } from 'react';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';

const AwardsSlider = () => {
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

<section className="md:py-8 bg-white">
  <div className="container mx-auto px-4">
    <h3 className="text-lg font-bold text-gray-800 mb-4">How we got this ranking</h3>
    <p className="text-sm text-gray-600 mb-4">
      The web is teeming with customer reviews, but they only capture one person's experience. 
      To accurately capture how the majority of consumers feel about Canada's largest insurance providers, you need a much larger sample size.
    </p>
    <p className="text-sm text-gray-600 mb-4">
      So, RATESDOTCA surveyed more than 8,875 drivers in Ontario and Alberta, asking them to rate their insurance company in some key areas. The highest-scoring companies were eligible for three awards: <strong>Best Overall</strong>, <strong>Most Trustworthy</strong>, and <strong>Best Auto Claims Experience</strong>. Here are the criteria our respondents used to rate their insurer:
    </p>
    <ul className="list-disc pl-5 space-y-2 text-sm text-gray-600">
      <li><strong>Trustworthiness:</strong> This section assessed whether and insurance company provides good value for the premiums charged and whether their products meet the current needs of drivers.</li>
      <li><strong>Claims experience:</strong> We asked drivers how easy filing a claim is with a company and asked them to rate the service they received (for example, did they do a good job of outlining next steps and was it resolved in a timely manner?).</li>
      <li><strong>Policy documents:</strong> We asked whether Canada’s insurers make it to understand what coverages are (and are not) included in a policy and whether they make it clear who you should contact in different situations.</li>
      <li><strong>Billing statements:</strong> We wanted to know if the bills issued by Canada’s insurers are easy to read and understand. Is the premium amount and payment schedule clearly outlined?</li>
      <li><strong>Customer portal/app:</strong> The design of an app can make or break your opinion about your insurance company. We asked customer whether about their insurer’s app makes it easy to find to complete a task.</li>
    </ul>
    <p className="text-sm text-gray-600 mt-4">
      We took the scores for each category and found the average score to determine the best overall score, with a margin of error of +/- 1.01%. Learn more about the methodology we used for the Best Home and Auto Insurance Awards.
    </p>
  </div>
</section>
</>

  );
};

export default AwardsSlider;
