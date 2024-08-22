"use client"
import React, { useState } from 'react';

const CarInsuranceTable = () => {
  const [visibleRecords, setVisibleRecords] = useState(15);

  const insuranceData = [
    { rank: 1, city: "BRAMPTON", premium2023: "$2,707", premium2021: "$1,976", change: "37%" },
    { rank: 2, city: "TORONTO", premium2023: "$2,325", premium2021: "$1,953", change: "19%" },
    { rank: 3, city: "MISSISSAUGA", premium2023: "$2,311", premium2021: "$1,971", change: "17%" },
    { rank: 4, city: "RICHMOND HILL", premium2023: "$2,188", premium2021: "$2,025", change: "8%" },
    { rank: 5, city: "VAUGHAN", premium2023: "$2,158", premium2021: "$2,179", change: "-1%" },
    { rank: 6, city: "PICKERING", premium2023: "$1,985", premium2021: "$1,959", change: "1%" },
    { rank: 7, city: "MARKHAM", premium2023: "$1,870", premium2021: "$1,744", change: "7%" },
    { rank: 8, city: "OSHAWA", premium2023: "$1,839", premium2021: "$1,833", change: "0%" },
    { rank: 9, city: "HAMILTON", premium2023: "$1,810", premium2021: "$1,564", change: "16%" },
    { rank: 10, city: "SCHOMBERG", premium2023: "$1,801", premium2021: "$1,766", change: "2%" },
    { rank: 11, city: "BOWMANVILLE", premium2023: "$1,796", premium2021: "$1,378", change: "30%" },
    { rank: 12, city: "NEWMARKET", premium2023: "$1,763", premium2021: "$1,582", change: "11%" },
    { rank: 13, city: "BRADFORD", premium2023: "$1,754", premium2021: "$1,636", change: "7%" },
    { rank: 14, city: "WINDSOR", premium2023: "$1,743", premium2021: "$1,491", change: "17%" },
    { rank: 15, city: "LONDON", premium2023: "$1,730", premium2021: "$1,505", change: "15%" },
    { rank: 16, city: "AJAX", premium2023: "$1,726", premium2021: "$2,104", change: "-18%" },
    { rank: 17, city: "CALEDON", premium2023: "$1,696", premium2021: "$1,717", change: "-1%" },
    { rank: 18, city: "WHITBY", premium2023: "$1,690", premium2021: "$1,792", change: "-6%" },
    { rank: 19, city: "OAKVILLE", premium2023: "$1,683", premium2021: "$1,408", change: "20%" },
    { rank: 20, city: "GEORGETOWN", premium2023: "$1,683", premium2021: "$1,526", change: "10%" },
    // Add more records as needed
  ];

  return (
    <section className="py-10 bg-white">
      <div className="container mx-auto px-4">

        {/* Parent container to hold both table and footer card */}
        <div className="w-full max-w-4xl mx-auto">

          {/* Scrollable table */}
          <div className="overflow-y-auto max-h-96 w-full mx-auto">
            <table className="min-w-full bg-white border border-gray-300">
              <thead>
                <tr className="bg-gray-200">
                  <th className="px-4 py-2 border text-left">Rank</th>
                  <th className="px-4 py-2 border text-left">City</th>
                  <th className="px-4 py-2 border text-left">2023 premium</th>
                  <th className="px-4 py-2 border text-left">2021 premium</th>
                  <th className="px-4 py-2 border text-left">Change (%)</th>
                </tr>
              </thead>
              <tbody>
                {insuranceData.slice(0, visibleRecords).map((item, index) => (
                  <tr key={index} className="hover:bg-gray-100">
                    <td className="px-4 py-2 border">{item.rank}</td>
                    <td className="px-4 py-2 border text-red-500">{item.city}</td>
                    <td className="px-4 py-2 border">{item.premium2023}</td>
                    <td className="px-4 py-2 border">{item.premium2021}</td>
                    <td className="px-4 py-2 border">{item.change}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Footer card (Equal width as table) */}
          <div className="flex justify-between items-center bg-gradient-to-r from-red-500 to-pink-500 text-white py-4 mt-6 rounded-lg w-full">
            <div className="text-center w-1/2">
              <p className="text-lg font-semibold">Average 2023 Ontario premium</p>
              <p className="text-3xl font-bold">$1,744</p>
            </div>
            <div className="text-center w-1/2">
              <p className="text-lg font-semibold">Change from late 2021</p>
              <p className="text-3xl font-bold">+12%</p>
            </div>
          </div>

        </div>

        {/* Button to load more records */}
        {visibleRecords < insuranceData.length && (
          <div className="text-center mt-6">
            <button
              onClick={() => setVisibleRecords(visibleRecords + 15)}
              className="px-6 py-2 text-sm md:text-base font-semibold text-white bg-blue-500 rounded-full shadow-md hover:bg-blue-600 transition duration-300"
            >
              Load More
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default CarInsuranceTable;
