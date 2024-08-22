"use client";
import React, { useState } from 'react';

const InsuranceRates = () => {
  const [activeTab, setActiveTab] = useState('By City');

  const categories = ['By City', 'By Province', 'By Provider', 'By Type', 'By Brand', 'By Broker'];
  const cityList = ['Airdrie', 'Ajax', 'Barrie', 'Belleville', 'Brampton', 'Brantford', 'Burlington', 'Calgary', 'Cambridge', 'Cornwall', 'Edmonton', 'Etobicoke', 'Fort McMurray', 'Grande Prairie', 'Guelph', 'Hamilton', 'Kingston', 'Kitchener', 'Lethbridge', 'London', 'Markham', 'Milton', 'Mississauga', 'Muskoka', 'Newmarket', 'Niagara Falls', 'North Bay', 'North York', 'Oakville', 'Orangeville', 'Ottawa', 'Oshawa', 'Peterborough', 'Pickering', 'Richmond Hill', 'Sarnia', 'St. Catharines', 'Stratford', 'Sudbury', 'Thunder Bay', 'Toronto', 'Vancouver', 'Vaughan', 'Waterloo', 'Whitby', 'Windsor'];

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h2 className="text-2xl font-semibold mb-6 text-center">Find more great auto insurance rates</h2>

      {/* Tab Navigation */}
      <div className="flex justify-center mb-6 cursor-pointer flex-wrap">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setActiveTab(category)}
            className={`px-4 py-2 mx-2 mb-2 border-b-2 ${activeTab === category ? 'border-gray-800 text-gray-800' : 'border-transparent text-gray-500'} transition-colors duration-300`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="bg-gradient-to-r from-red-500 to-pink-500 text-white p-6 rounded-lg shadow-lg cursor-pointer">
        {activeTab === 'By City' && (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {cityList.map((city) => (
              <div key={city} className="text-center">
                {city}
              </div>
            ))}
          </div>
        )}
        {/* You can create similar structures for other tabs like By Province, By Provider, etc. */}
      </div>
    </div>
  );
};

export default InsuranceRates;
