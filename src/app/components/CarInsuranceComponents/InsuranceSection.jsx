"use client"
import { useState } from 'react';

const InsuranceSection = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggle = (index) => {
    if (activeIndex === index) {
      setActiveIndex(null);
    } else {
      setActiveIndex(index);
    }
  };

  const provinces = [
    {
      name: 'Ontario',
      content: (
        <>
          <p className="text-gray-600 ">The average Ontario car insurance cost is $1,655*</p>
          <h3 className="font-semibold text-gray-800 mt-6">Mandatory coverages</h3>
          <ul className="list-disc list-inside text-gray-700 space-y-2">
            <li>
              <span className="font-semibold">Third-party liability:</span> This benefit covers you from claims from a third party when you have an at-fault accident. It covers you if you cause damage to someone else's property, bodily injury, or death. In Ontario, you must carry at least $200,000 in third-party liability.
            </li>
            <li>
              <span className="font-semibold">Accident benefits:</span> Up to $3,500 is available for minor injuries. Up to $65,000 per person per year (up to five years) is available for non-minor injuries. Up to $1 million is available for catastrophic injury.
            </li>
            <li>
              <span className="font-semibold">Funeral expense benefits:</span> Up to $6,000 is available to cover funeral expenses (more if you buy indexation coverage, which ensures your benefit grows with inflation).
            </li>
            <li>
              <span className="font-semibold">Income replacement benefits:</span> You could receive 70% of your gross wages to a maximum of $400 per week and a minimum of $185 per week for 104 weeks (possibly longer). Also included are benefits for dependent non-earners.
            </li>
            <li>
              <span className="font-semibold">Death benefits:</span> If you die within 180 days of an accident (or if you’re left disabled for three years before your passing), your beneficiaries will receive compensation from your insurance company.
            </li>
            <li>
              <span className="font-semibold">Uninsured automobile protection:</span> This mandatory coverage provides up to $200,000 in compensation for damage to property and injuries. You can top it up to $1 million by purchasing the family protection coverage endorsement (OPCF44).
            </li>
          </ul>
          <h3 className="font-semibold text-gray-800 mt-6">Optional coverages</h3>
          <ul className="list-disc list-inside text-gray-700 space-y-2">
            <li>
              <span className="font-semibold">Direct compensation property damage (DCPD):</span> Covers damage to your vehicle if the other person was responsible for the accident. Your car insurance company compensates you. DCPD is included in standard policies, but some insurance companies offer an endorsement that removes it. We recommend keeping it.
            </li>
            <li>
              <span className="font-semibold">Collision coverage:</span> Pays for damage caused by collision with another vehicle or object or if your car rolls over. You must pay a deductible for this coverage.
            </li>
            <li>
              <span className="font-semibold">Comprehensive coverage:</span> Coverage against fire, theft, vandalism, falling objects, windshield damage, and other types of damage that are unrelated to a collision. You must pay a deductible for this coverage.
            </li>
            <li>
              <span className="font-semibold">All perils:</span> This coverage combines collision and comprehensive insurance. With this option, you pay only one deductible.
            </li>
            <li>
              <span className="font-semibold">Specified perils:</span> Similar to comprehensive coverage but covers fewer perils. It costs less than comprehensive insurance.
            </li>
          </ul>
          <h3 className="font-semibold text-gray-800 mt-6">Endorsements</h3>
          <ul className="list-disc list-inside text-gray-700 space-y-2">
            <li>
              <span className="font-semibold">OPCF 20: Coverage for Transportation Replacement:</span> Covers the cost of a rental car, rideshares, or public transportation if you get into a car accident or your vehicle is stolen.
            </li>
            <li>
              <span className="font-semibold">OPCF 27: Liability for Damage to Non-Owned Automobiles:</span> For when you damage a borrowed or rental vehicle. The coverage limit is around $25,000 to $50,000.
            </li>
            <li>
              <span className="font-semibold">OPCF 39: Accident Waiver/Forgiveness:</span> Prevents your premium from rising after your first at-fault accident.
            </li>
            <li>
              <span className="font-semibold">OPCF 43: Waiver of Depreciation:</span> Your insurer won’t be allowed to subtract depreciation from your claim. Only for new vehicles with fewer than 5,000 kilometers.
            </li>
            <li>
              <span className="font-semibold">OPCF 44R: Family Protection Coverage:</span> Provides additional compensation if another party's third-party liability benefit isn't enough to cover the damage.
            </li>
          </ul>
          <p className="text-gray-500 text-sm mt-4">*IBC with data from GISA exhibits AUTO1010-TER-2020</p>
        </>
      ),
    },
    {
      name: 'Alberta',
      content: (
        <p className="text-gray-700">
          Content for Alberta goes here.
        </p>
      ),
    },
    {
      name: 'British Columbia',
      content: (
        <p className="text-gray-700">
          Content for British Columbia goes here.
        </p>
      ),
    },
    {
      name: 'Quebec',
      content: (
        <p className="text-gray-700">
          Content for Quebec goes here.
        </p>
      ),
    },
  ];

  return (
    <section className="py-8 px-4 md:px-24 mt-14  border-2  shadow-lg  items-center">
      <h1 className="text-2xl font-semibold mb-4 ">
        Car insurance in Canada: a national picture
      </h1>
      <p className="text-gray-600 mb-6">
        Saskatchewan, Manitoba and British Columbia operate within a public car insurance model. 
        Car insurance in these provinces is available through the government. In other provinces, 
        including Alberta and Ontario, drivers must purchase insurance from private insurance companies. 
        Quebec is the only province that uses a mix of both.
      </p>
      <p className="text-gray-600 mb-6">
        In each province and territory, a minimum amount of auto insurance is required by law. 
        This typically includes <span className="text-red-600">third-party liability insurance</span>, 
        which covers medical expenses and property damage caused by the insured (aka, you). 
        There’s also some level of <span className="text-red-600">accident benefits</span> or 
        <span className="text-red-600">property damage coverage</span> that is also mandatory.
      </p>
      <p className="text-gray-600 mb-6">
        Average rates vary across the country. According to the Insurance Bureau of Canada, Ontario has 
        the highest average auto insurance rate in Canada, averaging $1,655 per year. British Columbia 
        and Alberta are in second and third place, averaging $1,582 and $1,514, respectively. 
        Drivers in Quebec pay the least in Canada, with an average premium of just $857.
      </p>
      <p className="text-gray-600 mb-6">
        Below are the required car insurance coverages in each province as well as the optional products 
        drivers can buy to enhance their policy.
      </p>

      <div className="space-y-4">
        {provinces.map((province, index) => (
          <div key={province.name}>
            <button
              onClick={() => toggle(index)}
              className="w-full flex justify-between items-center text-left py-2 px-4 bg-white shadow-md rounded-lg focus:outline-none"
            >
              <span className="text-red-600 font-semibold">{province.name}</span>
              <span className="text-red-600 font-bold text-xl">
                {activeIndex === index ? '-' : '+'}
              </span>
            </button>
            {activeIndex === index && (
              <div className="mt-2 bg-gray-100 p-4 rounded-lg shadow-inner">
                {province.content}
              </div>
            )}
          </div>
        ))}
      </div>

     
    </section>
  );
};

export default InsuranceSection;
