import React from 'react';

const AlbertaTableOfContents = () => {
  const items = [
    "Are car insurance prices regulated in Alberta?",
    "What is the Grid system and how does it work?",
    "Mandatory and optional car insurance coverage in Alberta",
    "What are the standard insurance policy limits in Alberta?",
    "Compare car insurance quotes and save on your Alberta car insurance",
    "Recent auto insurance quotes in Alberta",
    "How to get Alberta car insurance quotes on RATESDOTCA",
    "How much does car insurance cost in Alberta?",
    "Car insurance rates in Alberta by city",
    "What are the Alberta cities with the cheapest and most expensive car insurance premiums?",
    "RATESDOTCA's Best Home and Auto Insurers Awards 2024",
    "What factors affect your Alberta car insurance premium?",
    "10 tips to get cheap car insurance in Alberta",
    "Frequently asked questions about car insurance in Alberta",
    "Compare Alberta auto insurance premiums"
  ];

  return (
    <div className="px-8 py-4 bg-white border border-gray-300 rounded-md shadow-md flex justify-center flex-col mx-auto mb-6 mt-8">
      <h2 className="text-lg font-semibold text-gray-900 mb-4">On this page:</h2>
      <ul className="space-y-2">
        {items.map((item, index) => (
          <li key={index} className="space-x-2">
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

export default AlbertaTableOfContents;
