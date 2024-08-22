import React from 'react';

const HomeAndAutoInsuranceBundling = () => {
  return (
    <div className="w-full bg-[#FF0000] py-8">
      <div className="max-w-5xl mx-auto bg-white p-6 rounded-lg shadow-md">
        {/* Bundling Section */}
        <h2 className="text-2xl font-bold mb-4 text-gray-900">
          What is home and auto insurance bundling?
        </h2>
        <p className="text-gray-700 mb-4">
          Bundling is an insurance industry term for opting to have each of your policies held by a single provider. It results in a discount of 5-15%, depending on the insurance company. It’s the most significant savings available.
        </p>
        <p className="text-gray-700 mb-4">
          Policies that are most often bundled include home and auto insurance. However, condo owners and renters are also eligible for savings when they bundle their home and auto insurance coverage.
        </p>
        <p className="text-gray-700 mb-4">
          You can also bundle the following insurance policies in Canada:
        </p>
        <ul className="list-disc pl-5 space-y-2 text-gray-700 mb-6">
          <li>
            <strong>Condo + Auto:</strong> If you have condo insurance and own a car, bundling the two is an easy way to save.
          </li>
          <li>
            <strong>Tenant + Auto:</strong> It's a common misconception that bundling is limited to property owners or multiple vehicle households. In fact, renters are eligible for savings through bundling as well when each policy is held with a single provider.
          </li>
          <li>
            <strong>Auto + Auto:</strong> Households with more than one vehicle can bundle each policy and end up paying less overall.
          </li>
        </ul>

        {/* Benefits Section */}
        <h2 className="text-2xl font-bold mb-4 text-gray-900">
          Why should I bundle my home and auto insurance policies?
        </h2>
        <p className="text-gray-700 mb-4">
          Aside from savings, bundling is also advantageous because:
        </p>
        <ul className="list-disc pl-5 space-y-2 text-gray-700 mb-6">
          <li>You only deal with one insurance company</li>
          <li>You can combine your bills and payment statements</li>
          <li>You can align your renewal periods</li>
          <li>You could have a single deductible</li>
          <li>You can more easily identify any coverage gaps</li>
        </ul>

        <p className="text-gray-700 mb-6">
          To find out how much you can save, use our online tool to compare quotes for policies with home and auto insurance bundled. It takes less than three minutes and is free.
        </p>
      </div>
    </div>
  );
};

export default HomeAndAutoInsuranceBundling;
