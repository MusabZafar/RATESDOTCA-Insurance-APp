import React from 'react';

const InsuranceQuoteTable = () => {
  const companies = [
    'Aviva', 'Coachman', 'Dominion', 'Echelon', 'Economical',
    'Facility Association', 'Gore Mutual', 'Grey Power', 'Hagerty',
    'IA Financial Group', 'Northbridge', 'Onlia', 'PAFCO', 'Pembridge',
    'Perth', 'RBC', 'RSA', 'Travelers', 'Wawanesa', 'Western Assurance'
  ];

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 py-12 md:mt-20 mt-10">
      <div className="w-full max-w-3xl bg-white p-8 rounded-lg shadow-md">
        <h2 className="text-xl md:text-2xl font-bold mb-6 text-center">
          Car insurance quotes by company
        </h2>

        <div className="overflow-x-auto">
          <table className="w-full table-auto">
            <tbody>
              {companies.map((company, index) => (
                <tr key={index}>
                  <td className="border-t px-4 py-2 text-sm md:text-base text-left">{company}</td>
                  <td className="border-t px-4 py-2 text-sm md:text-base text-right">
                    <button
                      className="text-red-600  hover:underline focus:outline-none"
                    >
                      Quote Now
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default InsuranceQuoteTable;
