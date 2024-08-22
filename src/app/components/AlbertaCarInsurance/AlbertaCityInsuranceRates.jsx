import React from 'react';

const AlbertaCityInsuranceRates = () => {
  const data = [
    { city: 'Calgary', premium: '$2,230' },
    { city: 'Edmonton', premium: '$2,124' },
    { city: 'Airdrie', premium: '$2,000' },
    { city: 'Chestermere', premium: '$2,000' },
    { city: 'Blackfalds', premium: '$1,969' },
    { city: 'St. Albert', premium: '$1,940' },
    { city: 'Alcomdale', premium: '$1,849' },
    { city: 'Olds', premium: '$1,849' },
    { city: 'Hinton', premium: '$1,849' },
    { city: 'Aldersyde', premium: '$1,849' },
    { city: 'Taber', premium: '$1,849' },
    { city: 'Alliance', premium: '$1,849' },
    { city: 'Abee', premium: '$1,849' },
  ];

  return (
    <div className="w-full py-8 bg-gray-50">
      <div className="max-w-4xl mx-auto bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-2xl font-bold mb-4 text-gray-900">Car insurance rates in Alberta by city</h2>
        <p className="text-gray-700 mb-4">
          To do a fair comparison of cities, we pulled quotes using the same driver profile: a 35-year-old man driving a 2018 Honda Civic with a conviction and claims-free insurance record.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full table-auto">
            <thead>
              <tr className="bg-gray-100 text-left">
                <th className="px-4 py-2 text-sm font-semibold text-gray-700">Alberta City</th>
                <th className="px-4 py-2 text-sm font-semibold text-gray-700">Average Premium</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {data.map((item, index) => (
                <tr key={index}>
                  <td className="px-4 py-2 text-gray-900">{item.city}</td>
                  <td className="px-4 py-2 text-gray-900">{item.premium}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <a href="#table-of-contents" className="text-red-500 hover:underline mt-4 inline-block">Back to table of contents</a>
      </div>
    </div>
  );
};

export default AlbertaCityInsuranceRates;
