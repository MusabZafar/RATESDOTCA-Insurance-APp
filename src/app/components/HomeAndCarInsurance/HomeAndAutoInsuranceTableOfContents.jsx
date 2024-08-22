import React from 'react';

const HomeAndAutoInsuranceTableOfContents = () => {
  const items = [
    "What is home and auto insurance bundling?",
    "How to quote your home and auto insurance bundle on RATESDOTCA",
    "Average home and auto insurance bundle discount in Ontario",
    "Things to consider before you bundle your home and auto insurance",
    "Frequently asked questions about home and auto insurance bundles",
    "Save on home and car insurance bundles with RATESDOTCA",
    "What people say about our quotes"
  ];

  return (
    <div className="px-32 py-4  bg-white border border-gray-300 rounded-md shadow-md flex justify-center flex-col mx-auto mb-6 mt-8">
      <h2 className="text-lg font-semibold text-gray-900 mb-4">Jump straight to:</h2>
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

export default HomeAndAutoInsuranceTableOfContents;
