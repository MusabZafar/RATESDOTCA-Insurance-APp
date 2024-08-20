import React from 'react';

const RecentQuotesSection = () => {
  return (
    <section className="py-10 bg-white mb-10">
      <div className="container mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-800 text-center mb-8">Recent car insurance quotes in Canada</h2>

        <div className="bg-gradient-to-r from-red-500 to-pink-500 text-white p-6 rounded-lg flex flex-col md:flex-row justify-between items-center shadow-lg">
          <div className="flex-1 mb-6 md:mb-0">
            <h3 className="text-lg font-semibold mb-2">Recent Auto Insurance Quote from ETOBICOKE, ONTARIO</h3>
            <p className="text-sm mb-1">Male, Age 21</p>
            <h4 className="text-xl font-bold">2007 CHRYSLER CROSSFIRE 2DR</h4>
            <p className="text-xs">August 18, 2024</p>
          </div>

          <div className="flex-1 text-center mb-6 md:mb-0">
            <div className="bg-white text-gray-900 p-4 rounded-lg shadow-md">
              <div className="mb-4">
                <h5 className="font-semibold">Cheapest Quote</h5>
                <p className="text-xl font-bold">$541 <span className="text-sm font-normal">/month</span></p>
                <p className="text-sm">$6,495 / year</p>
              </div>
              <div className="mb-4">
                <h5 className="font-semibold">Average Quote</h5>
                <p className="text-xl font-bold">$710 <span className="text-sm font-normal">/month</span></p>
                <p className="text-sm">$8,524 / year</p>
              </div>
              <div className="mb-4">
                <h5 className="font-semibold">Savings</h5>
                <p className="text-xl font-bold">$169 <span className="text-sm font-normal">/month</span></p>
                <p className="text-xl font-bold">or 23.80%</p>
                <p className="text-sm">$2,029 / year</p>
              </div>
            </div>
          </div>

          <div className="flex-1">
            <img src="/girl.jpg" alt="Happy Driver" className="rounded-lg shadow-md" />
          </div>
        </div>

        <p className="text-sm text-gray-600 mt-4 text-center">
          Auto insurance quotes are compared from CAA, Coachman Insurance Company, Echelon Insurance, Economical Insurance, Gore Mutual, Pafco, Pembridge, SGI, Travelers, Zenith Insurance Company.
        </p>
      </div>
    </section>
  );
};

export default RecentQuotesSection;
