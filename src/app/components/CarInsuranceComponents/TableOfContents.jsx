import React from 'react';

const TableOfContents = () => {
  const items = [
    "What is a car insurance quote?",
    "Factors that affect your car insurance quotes",
    "How to use RATESDOTCA to get the cheapest car insurance quotes",
    "RATESDOTCA's Best Home and Auto Insurance Awards",
    "Who provides car insurance quotes?",
    "Why should I compare car insurance quotes from different insurance companies?",
    "Types of car insurance quotes",
    "Types of car insurance coverage in Canada",
    "Car insurance in Canada: A national picture",
    "Average car insurance premium by province",
    "Car insurance quotes by company",
    "How to get the cheapest auto insurance quote",
    "Frequently asked questions about car insurance",
    "How much does it cost to compare car insurance rates on RATESDOTCA?",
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

export default TableOfContents;
