import React from 'react';

const QuebecInsuranceCoverage = () => {
  return (
    <div className="w-full bg-[#FF0000] py-8">
      <div className="max-w-5xl mx-auto bg-white p-6 rounded-lg shadow-md">
        {/* Public Portion Section */}
        <h2 className="text-2xl font-bold mb-4 text-gray-900">
          Public portion of Quebec auto insurance coverage:
        </h2>
        <p className="text-gray-700 mb-4">
          All Québeckers are covered by the province's public auto insurance plan. It provides compensation in the event of injury or death resulting from a motor accident.
        </p>
        <ul className="list-disc pl-5 space-y-2 text-gray-700 mb-6">
          <li>Is included in your annual drivers license fees</li>
          <li>Is provided by the Société de l’assurance automobile du Québec (SAAQ)</li>
          <li>Covers bodily injury sustained in an automobile accident</li>
          <li>Covers injuries sustained from accidents in Québec or anywhere else in the world</li>
        </ul>
        <p className="text-gray-700 mb-6">
          The public plan includes “no fault coverage.” This means that everyone involved is covered for injury or death, regardless of who was at fault. You can’t be sued as a result of a collision in Quebec.
        </p>

        {/* Private Portion Section */}
        <h2 className="text-2xl font-bold mb-4 text-gray-900">
          Private portion of auto insurance coverage:
        </h2>
        <p className="text-gray-700 mb-4">
          Public insurance does not replace private insurance in Quebec. Drivers need public AND private insurance!
        </p>
        <ul className="list-disc pl-5 space-y-2 text-gray-700 mb-6">
          <li>Must be purchased from a private insurance company</li>
          <li>Includes mandatory civil liability and property damage coverage</li>
          <li>Includes additional (optional) car insurance coverage</li>
        </ul>
      </div>
    </div>
  );
};

export default QuebecInsuranceCoverage;
