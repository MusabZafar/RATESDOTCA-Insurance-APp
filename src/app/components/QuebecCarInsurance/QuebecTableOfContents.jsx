import React from 'react';

const QuebecTableOfContents = () => {
  const items = [
    "How does car insurance work in Quebec?",
    "FAQ – Frequently asked questions about car insurance in Quebec",
    "Mandatory auto insurance coverage in Quebec",
    "Optional auto insurance coverage in Quebec",
    "How much is car insurance in Quebec?",
    "Facts and statistics about auto insurance in Quebec"
  ];

  return (
    <div className="px-32 py-4  bg-white border border-gray-300 rounded-md shadow-md flex justify-center flex-col mx-auto mb-6 mt-8">
      <h2 className="text-lg font-semibold text-gray-900 mb-4">Head straight to:</h2>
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

export default QuebecTableOfContents;
