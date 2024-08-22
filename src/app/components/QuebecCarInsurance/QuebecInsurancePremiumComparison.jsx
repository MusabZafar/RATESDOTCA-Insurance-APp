import React from 'react';

const QuebecInsurancePremiumComparison = () => {
  return (
    <div className="w-full py-8">
      <div className="max-w-5xl mx-auto bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-2xl font-bold mb-4 text-gray-900">Facts and statistics about Quebec auto insurance</h2>
        <p className="text-gray-700 mb-4">
          On average, Quebec drivers pay the lowest car insurance premiums in Canada.
        </p>
        <table className="table-auto w-full text-left text-gray-700 mb-8">
          <thead>
            <tr>
              <th className="px-4 py-2">Province</th>
              <th className="px-4 py-2">Average Annual Premium</th>
              <th className="px-4 py-2">Annual Monthly Premium</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border px-4 py-2">British Columbia</td>
              <td className="border px-4 py-2">$1,832.00</td>
              <td className="border px-4 py-2">$152.67</td>
            </tr>
            <tr>
              <td className="border px-4 py-2">Ontario</td>
              <td className="border px-4 py-2">$1,505.00</td>
              <td className="border px-4 py-2">$125.42</td>
            </tr>
            <tr>
              <td className="border px-4 py-2">Alberta</td>
              <td className="border px-4 py-2">$1,316.00</td>
              <td className="border px-4 py-2">$109.67</td>
            </tr>
            <tr>
              <td className="border px-4 py-2">Newfoundland and Labrador</td>
              <td className="border px-4 py-2">$1,168.00</td>
              <td className="border px-4 py-2">$97.33</td>
            </tr>
            <tr>
              <td className="border px-4 py-2">Saskatchewan</td>
              <td className="border px-4 py-2">$1,235.00</td>
              <td className="border px-4 py-2">$102.92</td>
            </tr>
            <tr>
              <td className="border px-4 py-2">Manitoba</td>
              <td className="border px-4 py-2">$1,080.00</td>
              <td className="border px-4 py-2">$90.00</td>
            </tr>
            <tr>
              <td className="border px-4 py-2">Nova Scotia</td>
              <td className="border px-4 py-2">$891.00</td>
              <td className="border px-4 py-2">$74.25</td>
            </tr>
            <tr>
              <td className="border px-4 py-2">New Brunswick</td>
              <td className="border px-4 py-2">$867.00</td>
              <td className="border px-4 py-2">$72.25</td>
            </tr>
            <tr>
              <td className="border px-4 py-2">Prince Edward Island</td>
              <td className="border px-4 py-2">$816.00</td>
              <td className="border px-4 py-2">$68.00</td>
            </tr>
            <tr>
              <td className="border px-4 py-2">Quebec</td>
              <td className="border px-4 py-2">$717.00</td>
              <td className="border px-4 py-2">$59.75</td>
            </tr>
          </tbody>
        </table>

        {/* Historical Data Section */}
        <section className="mt-14">
          <h2 className="text-2xl font-bold mb-4 text-gray-900">Historical average premiums in Quebec</h2>
          <p className="text-gray-700 mb-4">
            While Quebec’s average premiums have been creeping up in recent years, they have remained remarkably stable over the last decade.
          </p>
          <table className="table-auto w-full text-left text-gray-700">
            <thead>
              <tr>
                <th className="px-4 py-2">Year</th>
                <th className="px-4 py-2">Average Premium</th>
                <th className="px-4 py-2">Changes (year over year)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border px-4 py-2">2008</td>
                <td className="border px-4 py-2">$707</td>
                <td className="border px-4 py-2">Unavailable</td>
              </tr>
              <tr>
                <td className="border px-4 py-2">2009</td>
                <td className="border px-4 py-2">$715</td>
                <td className="border px-4 py-2">1.13%</td>
              </tr>
              <tr>
                <td className="border px-4 py-2">2010</td>
                <td className="border px-4 py-2">$720</td>
                <td className="border px-4 py-2">0.70%</td>
              </tr>
              <tr>
                <td className="border px-4 py-2">2011</td>
                <td className="border px-4 py-2">$712</td>
                <td className="border px-4 py-2">-1.11%</td>
              </tr>
              <tr>
                <td className="border px-4 py-2">2012</td>
                <td className="border px-4 py-2">$712</td>
                <td className="border px-4 py-2">0.00%</td>
              </tr>
              <tr>
                <td className="border px-4 py-2">2013</td>
                <td className="border px-4 py-2">$716</td>
                <td className="border px-4 py-2">0.56%</td>
              </tr>
              <tr>
                <td className="border px-4 py-2">2014</td>
                <td className="border px-4 py-2">$717</td>
                <td className="border px-4 py-2">0.14%</td>
              </tr>
              <tr>
                <td className="border px-4 py-2">2015</td>
                <td className="border px-4 py-2">$716</td>
                <td className="border px-4 py-2">-0.14%</td>
              </tr>
              <tr>
                <td className="border px-4 py-2">2016</td>
                <td className="border px-4 py-2">$661</td>
                <td className="border px-4 py-2">-7.68%</td>
              </tr>
              <tr>
                <td className="border px-4 py-2">2017</td>
                <td className="border px-4 py-2">$685</td>
                <td className="border px-4 py-2">3.63%</td>
              </tr>
              <tr>
                <td className="border px-4 py-2">2018</td>
                <td className="border px-4 py-2">$717</td>
                <td className="border px-4 py-2">4.67%</td>
              </tr>
            </tbody>
          </table>
        </section>
      </div>
    </div>
  );
};

export default QuebecInsurancePremiumComparison;
