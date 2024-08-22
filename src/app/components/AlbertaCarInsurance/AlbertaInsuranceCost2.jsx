import React from 'react';

const AlbertaInsuranceCost2 = () => {
  return (
    <div className="w-full bg-[#FF0000] py-8">
      <div className="max-w-4xl mx-auto bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-2xl font-bold mb-4 text-gray-900">What are the Alberta cities with the cheapest and most expensive car insurance premiums?</h2>
        <p className="text-gray-700 mb-4">
          Two communities are currently tied for the cheapest car insurance rates in Alberta: Red Deer and Sylvan Lake. They sit roughly 25 kilometers apart from each other in central Alberta and are also equidistant from Calgary in the south and Edmonton in the north. The average rate for a claim and conviction-free adult in both places was $1,712 per year in late 2021. That's 14% less than the provincial average for drivers of the same age.
        </p>
        <p className="text-gray-700 mb-4">
          The city with the highest premiums was <span className="text-red-500">Calgary</span>. The average rate for Calgarians fitting our driver profile was $2,230, 12% higher than the provincial average. No surprise there — theft and collisions are more common in cities, and both result in claims that insurance companies must pay.
        </p>
        <p className="text-gray-700 mb-4">
          <span className="text-red-500">Edmonton</span>, the capital city, lays claim to the second-highest premiums. Drivers aged 35 pay roughly $2,124 per year, 7% more than the provincial average but about 5% less than Calgarians. Interestingly, the premium difference corresponds with the difference in population size: Edmonton has approximately 4% fewer residents than Calgary.
        </p>
        <a href="#table-of-contents" className="text-red-500 hover:underline">Back to table of contents</a>
      </div>
    </div>
  );
};

export default AlbertaInsuranceCost2;
