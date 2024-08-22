import React from 'react';

const AlbertaInsuranceCost = () => {
  return (
    <div className="w-full bg-[#FF0000] py-8">
      <div className="max-w-4xl mx-auto bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-2xl font-bold mb-4 text-gray-900">How much does car insurance cost in Alberta?</h2>
        <p className="text-gray-700 mb-4">
          The average cost of car insurance in Alberta is $1,514, according to 2020 data from the <a href="#" className="text-red-500 hover:underline">Insurance Bureau of Canada (IBC)</a>.
        </p>
        <p className="text-gray-700 mb-4">
          However, a 35-year-old Alberta man can expect to pay $1,991 a year for car insurance, according to RATESDOTCA data from late 2021.
        </p>
        <p className="text-gray-700 mb-4">
          That's an increase of 35%. Why the difference? The IBC collects premiums from all age groups, whereas RATESDOTCA data can filter out older drivers who bring the average down.
        </p>
        <p className="text-gray-700 mb-4">
          We use age 35 as a benchmark, a milestone in the insurance world. At this age, the differences in rates offered to men and women narrow by a significant degree. It's also close to the average age of Alberta, which is 39, according to the 2021 census.
        </p>
        <p className="text-gray-700 mb-4">
          The average savings for Alberta drivers who compared auto insurance quotes on RATESDOTCA is $736 in 2021. We found the savings by comparing the highest and lowest quotes offered.
        </p>
        <p className="text-gray-700 mb-4">
          Find your own personal savings rate by comparing insurance quotes. It's the best way to find out how much you'll pay.
        </p>
        <a href="#table-of-contents" className="text-red-500 hover:underline">Back to table of contents</a>
      </div>
    </div>
  );
};

export default AlbertaInsuranceCost;
