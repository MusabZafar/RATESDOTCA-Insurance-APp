import React from 'react';

const InsurancePremiumTable = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 py-12 md:mt-20 mt-10">
      <div className="w-full max-w-4xl bg-white p-8 rounded-lg shadow-md">
        <h2 className="text-xl md:text-2xl font-bold mb-6 text-center">
          Average car insurance premium by province 2023
        </h2>

        <div className="overflow-x-auto">
          <table className="w-full table-auto">
            <thead>
              <tr>
                <th className="px-4 py-2 text-left text-sm md:text-base font-semibold text-gray-600">Province or Territory</th>
                <th className="px-4 py-2 text-right text-sm md:text-base font-semibold text-gray-600">Average Annual Premiums</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border-t px-4 py-2 text-sm md:text-base text-red-600">Alberta</td>
                <td className="border-t px-4 py-2 text-right text-sm md:text-base">$1,514</td>
              </tr>
              <tr>
                <td className="border-t px-4 py-2 text-sm md:text-base">British Columbia</td>
                <td className="border-t px-4 py-2 text-right text-sm md:text-base">$1,582</td>
              </tr>
              <tr>
                <td className="border-t px-4 py-2 text-sm md:text-base">Manitoba</td>
                <td className="border-t px-4 py-2 text-right text-sm md:text-base">$1,200</td>
              </tr>
              <tr>
                <td className="border-t px-4 py-2 text-sm md:text-base">New Brunswick</td>
                <td className="border-t px-4 py-2 text-right text-sm md:text-base">$1,014</td>
              </tr>
              <tr>
                <td className="border-t px-4 py-2 text-sm md:text-base">Newfoundland & Labrador</td>
                <td className="border-t px-4 py-2 text-right text-sm md:text-base">$1,251</td>
              </tr>
              <tr>
                <td className="border-t px-4 py-2 text-sm md:text-base">Northwest Territories</td>
                <td className="border-t px-4 py-2 text-right text-sm md:text-base">$978*</td>
              </tr>
              <tr>
                <td className="border-t px-4 py-2 text-sm md:text-base">Nova Scotia</td>
                <td className="border-t px-4 py-2 text-right text-sm md:text-base">$1,066</td>
              </tr>
              <tr>
                <td className="border-t px-4 py-2 text-sm md:text-base">Nunavut</td>
                <td className="border-t px-4 py-2 text-right text-sm md:text-base">$1,033**</td>
              </tr>
              <tr>
                <td className="border-t px-4 py-2 text-sm md:text-base text-red-600">Ontario</td>
                <td className="border-t px-4 py-2 text-right text-sm md:text-base">$1,655</td>
              </tr>
              <tr>
                <td className="border-t px-4 py-2 text-sm md:text-base">Prince Edward Island</td>
                <td className="border-t px-4 py-2 text-right text-sm md:text-base">$885</td>
              </tr>
              <tr>
                <td className="border-t px-4 py-2 text-sm md:text-base text-red-600">Quebec</td>
                <td className="border-t px-4 py-2 text-right text-sm md:text-base">$857</td>
              </tr>
              <tr>
                <td className="border-t px-4 py-2 text-sm md:text-base">Saskatchewan</td>
                <td className="border-t px-4 py-2 text-right text-sm md:text-base">$1,274</td>
              </tr>
              <tr>
                <td className="border-t px-4 py-2 text-sm md:text-base">Yukon Territories</td>
                <td className="border-t px-4 py-2 text-right text-sm md:text-base">$889**</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="mt-6 text-sm md:text-base text-gray-600">
          <h3 className="font-semibold">Sources:</h3>
          <p className="mt-2">
            Ontario, Alberta, Nova Scotia, New Brunswick, Prince Edward Island, and Newfoundland and Labrador – IBC with data from GISA exhibits auto1005-2020-ON, AB, and ATL; British Columbia (ICBC only)- ICBC Annual Report; Manitoba - MPI Annual Report, private insurers; Québec - Société de l'assurance automobile du Québec; Saskatchewan- IBC calculation with data from SGI, SAF, and private insurers; SK premiums are a proxy per policy for all vehicles.
          </p>
          <p className="mt-2">* Annual average of year 2017</p>
          <p className="mt-2">**IBC with data from GISA exhibits AUTO1010-TER-2020</p>
        </div>
      </div>
    </div>
  );
};

export default InsurancePremiumTable;
