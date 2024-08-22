import React from 'react';

const AutoInsuranceTable = () => {
  return (
    <div className="container mx-auto p-4 lg:p-8">
      <div className="bg-white shadow-lg rounded-lg overflow-hidden max-w-4xl mx-auto">
        <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
          Mandatory and optional auto insurance in Ontario
        </h2>
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white border border-gray-300">
            <thead>
              <tr>
                <th className="px-4 py-2 border-b-2 border-gray-300 text-left font-semibold text-red-600">
                  Insurance type
                </th>
                <th className="px-4 py-2 border-b-2 border-gray-300 text-left font-semibold">
                  Mandatory coverage
                </th>
                <th className="px-4 py-2 border-b-2 border-gray-300 text-left font-semibold">
                  Optional/Additional coverage
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="px-4 py-2 border-b border-gray-200">
                  <span className="font-semibold text-red-600">Third-Party Liability</span>
                </td>
                <td className="px-4 py-2 border-b border-gray-200">
                  $200,000 minimum. Provides coverage in the event of a lawsuit resulting from an accident where you are at fault.
                </td>
                <td className="px-4 py-2 border-b border-gray-200">
                  Coverage can be increased to $500,000, $1 million, or $2 million, with up to $2 million limit.
                </td>
              </tr>
              <tr>
                <td className="px-4 py-2 border-b border-gray-200">
                  <span className="font-semibold text-red-600">Uninsured Automobile Insurance</span>
                </td>
                <td className="px-4 py-2 border-b border-gray-200">
                  Provides up to $200,000 in coverage if you are injured or killed by an uninsured driver, or if your vehicle is damaged as a result of a hit-and-run by an unidentified, uninsured motorist.
                </td>
                <td className="px-4 py-2 border-b border-gray-200">
                  Family Protection Coverage is an optional coverage that includes additional coverage of up to $1 million in the case of a hit-and-run by an uninsured motorist.
                </td>
              </tr>
              <tr>
                <td className="px-4 py-2 border-b border-gray-200">
                  <span className="font-semibold text-red-600">Statutory Accident Benefits</span>
                </td>
                <td className="px-4 py-2 border-b border-gray-200">
                  Provides coverage if you are injured in an accident, regardless of who is at fault. Covers medical expenses that aren’t covered by OHIP.
                </td>
                <td className="px-4 py-2 border-b border-gray-200">
                  Coverage limits can be increased.
                </td>
              </tr>
              <tr>
                <td className="px-4 py-2 border-b border-gray-200">
                  <span className="font-semibold text-red-600">Collision Coverage</span> (Also Upset Coverage)
                </td>
                <td className="px-4 py-2 border-b border-gray-200">Optional</td>
                <td className="px-4 py-2 border-b border-gray-200">
                  Covers the costs of repairing or replacing your vehicle following a collision with another vehicle, an object, or property.
                </td>
              </tr>
              <tr>
                <td className="px-4 py-2 border-b border-gray-200">
                  <span className="font-semibold text-red-600">Comprehensive Coverage</span>
                </td>
                <td className="px-4 py-2 border-b border-gray-200">Optional</td>
                <td className="px-4 py-2 border-b border-gray-200">
                  Covers damages caused by named perils identified under the Specified Perils coverage, as well as losses from other perils like theft or flying objects, fire, theft, hail, windstorms, vandalism, and more.
                </td>
              </tr>
              <tr>
                <td className="px-4 py-2 border-b border-gray-200">
                  <span className="font-semibold text-red-600">Direct Compensation-Property Damage (DC-PD)</span>
                </td>
                <td className="px-4 py-2 border-b border-gray-200">Mandatory</td>
                <td className="px-4 py-2 border-b border-gray-200">
                  DCPD is a standard coverage, but drivers in Ontario can opt to remove it. It covers damage to your car, or loss of use of your vehicle, if someone else is at fault. It must have involved another insured vehicle.
                </td>
              </tr>
              <tr>
                <td className="px-4 py-2 border-b border-gray-200">
                  <span className="font-semibold text-red-600">OPCF 20: Coverage for Transportation Replacement</span>
                </td>
                <td className="px-4 py-2 border-b border-gray-200">Optional</td>
                <td className="px-4 py-2 border-b border-gray-200">
                  Covers the cost of your transportation replacement and rental car insurance if you were to get into a car accident or if your car gets stolen.
                </td>
              </tr>
              <tr>
                <td className="px-4 py-2 border-b border-gray-200">
                  <span className="font-semibold text-red-600">OPCF 27: Liability for Damage to Non-Owned Automobiles</span>
                </td>
                <td className="px-4 py-2 border-b border-gray-200">Optional</td>
                <td className="px-4 py-2 border-b border-gray-200">
                  Covers if you damage a borrowed or rental vehicle. The coverage limit is usually around $25,000 to $50,000.
                </td>
              </tr>
              <tr>
                <td className="px-4 py-2 border-b border-gray-200">
                  <span className="font-semibold text-red-600">OPCF 39: Accident Waiver/Forgiveness</span>
                </td>
                <td className="px-4 py-2 border-b border-gray-200">Optional</td>
                <td className="px-4 py-2 border-b border-gray-200">
                  Protect your premium from rising when you have your first at-fault accident.
                </td>
              </tr>
              <tr>
                <td className="px-4 py-2 border-b border-gray-200">
                  <span className="font-semibold text-red-600">OPCF 44R: Family Protection Coverage</span>
                </td>
                <td className="px-4 py-2 border-b border-gray-200">Optional</td>
                <td className="px-4 py-2 border-b border-gray-200">
                  Protects you if you or a family member is injured, regardless of whether the at-fault driver has insurance.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AutoInsuranceTable;
