import React from 'react';

const CarInsuranceCostPage = () => {
  return (
    <div className="container mx-auto p-4 lg:p-8">
      <div className="bg-white rounded-lg shadow-lg p-6 lg:p-10 max-w-3xl mx-auto">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">
          What's the average cost of car insurance in Ontario?
        </h2>
        <p className="mb-4">
          Several organizations monitor car insurance premiums in Ontario. Here’s what each one reports as the typical premium.
        </p>
        <ul className="list-disc pl-5 mb-6 space-y-2">
          <li>
            <a href="#" className="text-red-600 hover:underline">
              RATESDOTCA Auto Insuramap data from 2023
            </a>{' '}
            shows that the average Ontario car insurance premium is $1,744 annually or $145 monthly.
          </li>
          <li>
            The Financial Services Regulatory Association of Ontario estimates the average Ontario car insurance premium to be $1,796 annually or $149.67 monthly as of October 2023.
          </li>
          <li>
            According to the General Insurance Statistical Agency, Ontario drivers paid an average of $1,662 annually for car insurance or $139 per month in 2022.
          </li>
        </ul>
        <p className="mb-4">
          Despite variations in the data, one fact emerges: Ontario consistently holds the title for Canada’s highest car insurance premiums.
        </p>

        <h2 className="text-xl font-bold text-gray-900 mb-4">
          Factors that determine the cost of your Ontario car insurance premium
        </h2>
        <p className="mb-4">
          Though the average cost of car insurance in Ontario is high, it varies among individual drivers. Numerous factors contribute to the cost of an auto insurance policy. In Ontario, the most influential of these factors are:
        </p>

        <ol className="list-decimal pl-5 space-y-2 mb-6">
          <li>
            <strong>The make and model of your vehicle:</strong> The cost to repair your vehicle affects your premiums. Your vehicle’s safety rating, driving features, and the statistical likelihood of being stolen also contribute. You can save big by selecting a vehicle that is cheap to insure.
          </li>
          <li>
            <strong>Your driving record:</strong> Your claims history and driving record are major contributors. The number of speeding tickets, driving convictions, and at-fault accidents you’ve had will all influence how much you pay for insurance.
          </li>
          <li>
            <strong>Your driving experience:</strong> Your history of driving will determine how much you pay for car insurance. Speeding tickets and at-fault accidents, for instance, will mean you have to pay more for coverage.
          </li>
          <li>
            <strong>Location, location, location:</strong> Your city, and even your postal code, affect your premiums. You’ll pay more if you live somewhere with a high rate of theft, fraud, or accidents. Typically (but not always),{' '}
            <a href="#" className="text-red-600 hover:underline">
              car insurance costs more in larger cities
            </a>.
          </li>
          <li>
            <strong>Vehicle usage:</strong> The number of kilometers you drive in a year affects the cost of car insurance in Ontario. The more you drive, the more likely you’ll make a claim and the more you’ll pay. If you use your vehicle only sparingly, consider a{' '}
            <a href="#" className="text-red-600 hover:underline">
              pay-as-you-go policy
            </a>.
          </li>
          <li>
            <strong>The coverage you have:</strong> Ontario has mandatory and optional auto insurance coverages. If you select coverages beyond the minimum requirement, you’ll pay more for protection. See the{' '}
            <a href="#" className="text-red-600 hover:underline">
              mandatory and optional types of car insurance in Ontario
            </a>.
          </li>
          <li>
            <strong>Discount eligibility:</strong> Ontario car insurance may be expensive, but there are numerous opportunities to save. Your age, occupation, and alumni are all potential sources of discounts. Ask your insurance provider{' '}
            <a href="#" className="text-red-600 hover:underline">
              what discounts you're eligible for
            </a>{' '}
            to ensure you don’t overpay.
          </li>
          <li>
            <strong>Additional drivers:</strong> A policy that includes Secondary drivers will expand your vehicle’s coverage, but it also means you’ll pay more.
          </li>
          <li>
            <strong>Bundle your insurance:</strong> Bundling insurance, such as home and car, is an easy way to save anywhere from 5%-15% on your premiums.
          </li>
        </ol>
      </div>
    </div>
  );
};

export default CarInsuranceCostPage;
