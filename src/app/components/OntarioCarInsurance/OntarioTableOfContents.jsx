import React from 'react';

const OntarioTableOfContents = () => {
  const items = [
    "Car insurance in Ontario",
    "Ontario car insurance rates and regulations",
    "How to file a car insurance claim in Ontario",
    "What it means to be 'at fault' in Ontario",
    "What's the average cost of car insurance in Ontario?",
    "Factors that determine the cost of your Ontario car insurance premium",
    "Mandatory and optional auto insurance in Ontario",
    "Recent auto insurance quotes in Ontario",
    "How to get Ontario car insurance quotes on RATESDOTCA",
    "Frequently asked questions about car insurance in Ontario",
    "How to get the cheapest car insurance in Ontario",
    "Rising car thefts in Ontario: Protect your wheels and secure affordable coverage",
    "RATESDOTCA's Best Home and Auto Insurance Awards",
    "Complete ranking of car insurance premiums by Ontario city",
    "Ontario car insurance premiums by age cohort",
    "Ontario's average car insurance rate (2012-2023)",
    "Ontario car insurance rate changes by company 2024",
    "Analysis: 2024 car insurance rate trends in Ontario",
    "Province proposes solutions to unaffordability in 2024 budget",
    "Find the best Ontario car insurance on RATESDOTCA"
  ];

  return (
    <div className="px-32 py-4 bg-white border border-gray-300 rounded-md shadow-md flex justify-center flex-col mx-auto mb-6 mt-8">
      <h2 className="text-lg font-semibold text-gray-900 mb-4">On this page:</h2>
      <ul className="space-y-2">
        {items.map((item, index) => (
          <li key={index} className=" space-x-2">
            <span className="inline-block w-3 h-3 mt-1 rounded-full bg-gray-400"></span>
            <a href={`#${item.replace(/\s+/g, '-').toLowerCase()}`} className="text-sm text-red-600 hover:text-red-800">
              {item}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default OntarioTableOfContents;
