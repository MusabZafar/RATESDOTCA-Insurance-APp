import React from 'react';

const ThingsToConsider = () => {
  return (
    <div className="w-full bg-white py-8">
      <div className="max-w-5xl mx-auto bg-white p-6 rounded-lg shadow-md border-t-4 border-red-600">
        <h2 className="text-2xl font-bold mb-4 text-gray-900">
          Things to consider before you bundle your home and auto insurance
        </h2>
        
        <ul className="list-none space-y-6 text-gray-700">
          <li className="flex space-x-4">
            <span className="inline-block w-3 h-3 mt-2 rounded-full bg-gray-400"></span>
            <p>
              <strong>Decide on coverage type and amount:</strong> One of the easiest ways to save on insurance is by tailoring your coverage. You only want to be paying for what you need and nothing more. Once you're clear on the different policy types, figure out if it makes financial sense to add additional coverage. In general, you'  ll pay less for less protection.
            </p>
          </li>
          <li className="flex space-x-4">
            <span className="inline-block w-3 h-3 mt-2 rounded-full bg-gray-400"></span>
            <p>
              <strong>Shop the competitors:</strong> Comparison shopping is the single most effective way to lower your insurance costs. Using our free online tool, you can discover premiums from more than 50 of the most-trusted carriers across the country in less than three minutes. When you indicate that you'd like to have your home and auto insurance policies, the free home insurance and <a href="#" className="text-red-500 hover:text-red-700">car insurance quotes</a> you receive will reflect a discount of up to 15%.
            </p>
          </li>
          <li className="flex space-x-4">
            <span className="inline-block w-5 h-5 mt-1 text-red-600 material-icons"></span>
            <p>
              <strong>Revisit your coverage annually:</strong> Consider changing your policy every time it's up for renewal when there will be no penalty associated with a switch. Your life circumstances may have changed and with it your coverage needs.
            </p>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default ThingsToConsider;
