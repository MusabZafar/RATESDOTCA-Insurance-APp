  import React from 'react';

  const AlbertaInsurancePremiumComparison = () => {
    return (
      <div className="w-full py-8">
        <div className="max-w-5xl mx-auto bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-2xl font-bold mb-4 text-gray-900">Compare Alberta auto insurance premiums</h2>
          <p className="text-gray-700 mb-4">
            Alberta’s drivers pay the third-highest car insurance premiums in Canada. The latest figures from the Insurance Bureau of Canada show a 15% increase in 2020 compared to the previous year.
          </p>
          <table className="table-auto w-full text-left text-gray-700 mb-8">
            <thead>
              <tr>
                <th className="px-4 py-2">Province</th>
                <th className="px-4 py-2">Avg annual premium</th>
                <th className="px-4 py-2">Avg monthly premium</th>
                <th className="px-4 py-2">Year over year change*</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border px-4 py-2">British Columbia</td>
                <td className="border px-4 py-2">$1582</td>
                <td className="border px-4 py-2">$132</td>
                <td className="border px-4 py-2">15.05%</td>
              </tr>
              <tr>
                <td className="border px-4 py-2 text-red-500">Ontario</td>
                <td className="border px-4 py-2">$1655</td>
                <td className="border px-4 py-2">$138</td>
                <td className="border px-4 py-2">9.97%</td>
              </tr>
              <tr>
                <td className="border px-4 py-2 text-red-500">ALBERTA</td>
                <td className="border px-4 py-2">$1514</td>
                <td className="border px-4 py-2">$126</td>
                <td className="border px-4 py-2">15.05%</td>
              </tr>
              <tr>
                <td className="border px-4 py-2">Saskatchewan</td>
                <td className="border px-4 py-2">$1200</td>
                <td className="border px-4 py-2">$100</td>
                <td className="border px-4 py-2">-2.83%</td>
              </tr>
              <tr>
                <td className="border px-4 py-2">Newfoundland and Labrador</td>
                <td className="border px-4 py-2">$1274</td>
                <td className="border px-4 py-2">$106</td>
                <td className="border px-4 py-2">9.08%</td>
              </tr>
              <tr>
                <td className="border px-4 py-2">Manitoba</td>
                <td className="border px-4 py-2">$1251</td>
                <td className="border px-4 py-2">$104</td>
                <td className="border px-4 py-2">15.83%</td>
              </tr>
              <tr>
                <td className="border px-4 py-2">Nova Scotia</td>
                <td className="border px-4 py-2">$1066</td>
                <td className="border px-4 py-2">$88</td>
                <td className="border px-4 py-2">19.64%</td>
              </tr>
              <tr>
                <td className="border px-4 py-2">New Brunswick</td>
                <td className="border px-4 py-2">$1014</td>
                <td className="border px-4 py-2">$85</td>
                <td className="border px-4 py-2">16.96%</td>
              </tr>
              <tr>
                <td className="border px-4 py-2">Prince Edward Island</td>
                <td className="border px-4 py-2">$885</td>
                <td className="border px-4 py-2">$74</td>
                <td className="border px-4 py-2">7.8%</td>
              </tr>
              <tr>
                <td className="border px-4 py-2">Quebec</td>
                <td className="border px-4 py-2">$857</td>
                <td className="border px-4 py-2">$71</td>
                <td className="border px-4 py-2">19.53%</td>
              </tr>
            </tbody>
          </table>

          {/* New Section for Historical Data */}
          <section className="mt-14">
            <h2 className="text-2xl font-bold mb-4 text-gray-900">Historical average car insurance premiums in Alberta</h2>
            <p className="text-gray-700 mb-4">
              The average amounts Alberta drivers have paid for auto insurance since 2008.
            </p>
            <table className="table-auto w-full text-left text-gray-700">
              <thead>
                <tr>
                  <th className="px-4 py-2">Year</th>
                  <th className="px-4 py-2">Avg annual premium</th>
                  <th className="px-4 py-2">Avg monthly premium</th>
                  <th className="px-4 py-2">Year over year change</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border px-4 py-2">2008</td>
                  <td className="border px-4 py-2">$1,057.00</td>
                  <td className="border px-4 py-2">$88.08</td>
                  <td className="border px-4 py-2">-0.30%</td>
                </tr>
                <tr>
                  <td className="border px-4 py-2">2009</td>
                  <td className="border px-4 py-2">$1,095.00</td>
                  <td className="border px-4 py-2">$91.25</td>
                  <td className="border px-4 py-2">+3.60%</td>
                </tr>
                <tr>
                  <td className="border px-4 py-2">2010</td>
                  <td className="border px-4 py-2">$1,081.00</td>
                  <td className="border px-4 py-2">$90.08</td>
                  <td className="border px-4 py-2">-1.28%</td>
                </tr>
                <tr>
                  <td className="border px-4 py-2">2011</td>
                  <td className="border px-4 py-2">$1,070.00</td>
                  <td className="border px-4 py-2">$89.17</td>
                  <td className="border px-4 py-2">-1.02%</td>
                </tr>
                <tr>
                  <td className="border px-4 py-2">2012</td>
                  <td className="border px-4 py-2">$1,087.00</td>
                  <td className="border px-4 py-2">$90.58</td>
                  <td className="border px-4 py-2">+1.59%</td>
                </tr>
                <tr>
                  <td className="border px-4 py-2">2013</td>
                  <td className="border px-4 py-2">$1,113.00</td>
                  <td className="border px-4 py-2">$92.75</td>
                  <td className="border px-4 py-2">+2.39%</td>
                </tr>
                <tr>
                  <td className="border px-4 py-2">2014</td>
                  <td className="border px-4 py-2">$1,153.00</td>
                  <td className="border px-4 py-2">$96.08</td>
                  <td className="border px-4 py-2">+5.59%</td>
                </tr>
                <tr>
                  <td className="border px-4 py-2">2015</td>
                  <td className="border px-4 py-2">$1,179.00</td>
                  <td className="border px-4 py-2">$98.25</td>
                  <td className="border px-4 py-2">+2.25%</td>
                </tr>
                <tr>
                  <td className="border px-4 py-2">2016</td>
                  <td className="border px-4 py-2">$1,206.00</td>
                  <td className="border px-4 py-2">$100.50</td>
                  <td className="border px-4 py-2">+2.29%</td>
                </tr>
                <tr>
                  <td className="border px-4 py-2">2017</td>
                  <td className="border px-4 py-2">$1,251.00</td>
                  <td className="border px-4 py-2">$104.25</td>
                  <td className="border px-4 py-2">+3.73%</td>
                </tr>
                <tr>
                  <td className="border px-4 py-2">2018</td>
                  <td className="border px-4 py-2">$1,316.00</td>
                  <td className="border px-4 py-2">$109.67</td>
                  <td className="border px-4 py-2">+5.20%</td>
                </tr>
                <tr>
                  <td className="border px-4 py-2">2019</td>
                  <td className="border px-4 py-2">$1,407.00</td>
                  <td className="border px-4 py-2">$117.25</td>
                  <td className="border px-4 py-2">+6.47%</td>
                </tr>
                <tr>
                  <td className="border px-4 py-2">2020</td>
                  <td className="border px-4 py-2">$1,514.00</td>
                  <td className="border px-4 py-2">$126.17</td>
                  <td className="border px-4 py-2">+7.07%</td>
                </tr>
              </tbody>
            </table>
          </section>
        </div>
      </div>
    );
  };

  export default AlbertaInsurancePremiumComparison;
