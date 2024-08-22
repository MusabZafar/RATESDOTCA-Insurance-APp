import React from 'react';

const AlbertaInsuranceCoverageTable = () => {
  const coverageData = [
    { coverage: 'Third-party liability', designation: 'Mandatory', description: "Coverage for when you're found responsible for an accident that causes injury or damage to someone else." },
    { coverage: 'Accident benefits', designation: 'Mandatory', description: "Covers the cost of medical care for you and your passengers. Coverage extends to rehabilitation, funeral expenses, death benefits, and income replacement." },
    { coverage: 'Direct compensation for property damage (DCPD)', designation: 'Mandatory', description: "Covers the cost of replacing your vehicle and pays for replacement transportation costs. You receive the benefit if you were not at fault for causing the accident. Partially at-fault drivers may still qualify for DCPD." },
    { coverage: 'Collision', designation: 'Optional', description: "Will pay to repair or replace your car if it’s involved in a collision with an object other than a car. Carries a deductible." },
    { coverage: 'Comprehensive', designation: 'Optional', description: "Will cover damage to your car caused by something other than a collision. Insurable perils include falling objects, vandalism, theft, and fire. Carries a deductible." },
    { coverage: 'Specified perils', designation: 'Optional', description: "Covers the same types of perils as comprehensive insurance. You must specify which ones you want coverage against. Carries a deductible." },
    { coverage: 'Comprehensive Cover Limited Glass (SEF 13D)', designation: 'Endorsement', description: "Reduces the amount of coverage for glass damage in your policy. In return, you get a lower premium." },
    { coverage: 'Loss of Use (SEF 20)', designation: 'Endorsement', description: "Compensation for transportation costs (taxis and public transportation), up to a pre-determined limit." },
    { coverage: 'Legal Liability for Damage to Non-Owned Automobiles (SEF 27)', designation: 'Endorsement', description: "Extends physical damage coverage (and deductible) to rental cars." },
    { coverage: 'Accident Rating Waiver (SEF 39)', designation: 'Endorsement', description: "Prevents your premium from increasing after an at-fault accident." },
    { coverage: 'Limited Waiver of Depreciation (SEF 43R)', designation: 'Endorsement', description: "This waives depreciation on the repair or replacement of a new vehicle. Only applicable if an insurable peril damages it." },
    { coverage: 'Family Protection (SEF 44)', designation: 'Endorsement', description: "Protects you if you're involved in a collision with an underinsured or uninsured driver. The Family Protection endorsement will bridge the gap if the costs exceed the other driver’s insurance benefit." },
  ];

  return (
    <div className="w-full py-8 ">
      <div className="max-w-4xl mx-auto bg-white p-6 rounded-lg shadow-2xl">
        <h2 className="text-2xl font-bold mb-6 text-center text-gray-900">Mandatory and optional car insurance coverage in Alberta</h2>
        <table className="table-auto w-full border-collapse">
          <thead>
            <tr className="text-left border-b-2">
              <th className="p-3 text-gray-800">Coverage</th>
              <th className="p-3 text-gray-800">Designation</th>
              <th className="p-3 text-gray-800">Description</th>
            </tr>
          </thead>
          <tbody>
            {coverageData.map((item, index) => (
              <tr key={index} className="border-b">
                <td className="p-3 text-red-600 font-semibold">{item.coverage}</td>
                <td className="p-3">{item.designation}</td>
                <td className="p-3">{item.description}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AlbertaInsuranceCoverageTable;
