import React from 'react';

const AlbertaInsuranceInfo = () => {
  return (
    <div className="w-full bg-[#FF0000] py-8">
      <div className="max-w-4xl mx-auto bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-2xl font-bold mb-4 text-gray-900">Are car insurance prices regulated in Alberta?</h2>
        <p className="text-gray-700 mb-4">
          Alberta has a private auto insurance system that is subject to some regulation. In basic terms, it means drivers buy their coverage from insurance companies, which compete for business, and there are government-imposed rules that dictate how insurance companies can conduct business in the province.
        </p>
        <p className="text-gray-700 mb-4">
          A provincial body, the <a href="#" className="text-red-500 hover:underline">Automobile Insurance Rate Board (AIRB)</a>, establishes guidelines on how insurance companies can rate consumers. Insurance ratings determine how much the company charges a driver for coverage.
        </p>
        <p className="text-gray-700 mb-4">
          AIRB also enforces price caps. The Grid system outlines the most and least an insurance company can charge for basic car insurance. Basic coverage includes third-party liability, accident benefits, and direct compensation property damage. Insurance companies can set prices for optional coverage as they see fit.
        </p>
        <h3 className="text-2xl font-bold mb-4 text-gray-900">What is the Grid system and how does it work?</h3>
        <p className="text-gray-700 mb-4">
          The Grid outlines the maximum amount drivers motorists can pay for insurance. As a driver, your rates will go up or down depending on many factors. But they can never exceed the maximum premium outlined on the Grid for a driver with your record.
        </p>
        <p className="text-gray-700 mb-4">
          You can see where you fall on the spectrum by using the <a href="#" className="text-red-500 hover:underline">Grid rate calculator</a> from AIRB.
        </p>
        <p className="text-gray-700 mb-4">
          Insurers must compare the base premium determined by the grid to the policyholder’s quoted premium and charge the lesser of the two. Only a few Albertans end up paying the Grid rate.
        </p>
        <a href="#table-of-contents" className="text-red-500 hover:underline">Back to table of contents</a>
      </div>
    </div>
  );
};

export default AlbertaInsuranceInfo;
