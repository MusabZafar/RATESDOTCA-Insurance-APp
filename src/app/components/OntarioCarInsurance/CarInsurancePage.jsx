import React from 'react';

const CarInsurancePage = () => {
  return (
    <div className="flex justify-center py-12" style={{ backgroundColor: '#FF0000' }}>
      <div className="max-w-3xl w-full bg-white rounded-md p-8 shadow-lg">
        <h1 className="text-2xl font-bold text-red-700 mb-4">Car insurance in Ontario</h1>
        <p className="mb-6">
          Car owners in Ontario are required by <a href="#" className="text-red-600">law</a> to have car insurance.
        </p>
        <p className="mb-6">
          Car insurance helps ensure that you and your vehicle are financially protected in the event of vehicle damage or personal injury.
          Ontario operates under a no-fault insurance system, which means drivers always go through their insurance company, no matter who is at fault in an accident.
        </p>
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Ontario car insurance rates and regulations</h2>
        <p className="mb-6">
          In Ontario, auto insurance is regulated by the Financial Services Regulatory Authority of Ontario (FSRA), formerly known as the Financial Services Commission of Ontario (FSCO), an agency of the Ministry of Finance.
          FSRA oversees all insurance regulations in Ontario and can approve or decline rate change requests. Car insurance providers apply to increase or decrease their rates throughout the year. If an insurer pays more claims within a fiscal year due to car accidents, they will likely apply for permission to raise their rates to help offset their costs.
        </p>
        <p className="mb-6">
          Ontario auto insurance is privatized, meaning you purchase your policy from companies rather than a government body. 
          <a href="#" className="text-red-600">FSRA’s approved quarterly changes</a> show how often rates fluctuate, making comparing quotes and finding the lowest rate essential.
        </p>
        <p className="mb-6">
          In 2023, Ontario drivers who used RATESDOTCA saved, on average, $877* on their car insurance.
        </p>
        <h2 className="text-xl font-semibold text-gray-800 mb-4">How to file a car insurance claim in Ontario</h2>
        <p className="mb-6">
          An auto insurance claim should be filed as soon as possible. Your claim could be denied if you don’t file it within a week.
        </p>
        <p className="mb-6">
          When filing an auto insurance claim in Ontario, include as many of the following as possible:
        </p>
        <ul className="list-disc list-inside mb-6">
          <li>Your auto insurance policy number</li>
          <li>Your licence number</li>
          <li>Your vehicle information, such as make, model and year</li>
          <li>A description of the event</li>
          <li>A description of the damage or injury, including photos if possible</li>
          <li>A list of the passengers present at the time of the incident</li>
          <li>A list of drivers involved, along with their licence numbers and insurance providers</li>
          <li>The badge number of the police officer if one is called to the scene</li>
        </ul>
        <p className="mb-6">
          Once your claim is filed, you will be contacted by a claims adjuster to discuss your case and determine your eligibility and the amount you may be entitled to.
          If an at-fault driver is uninsured, your claim will be processed through the uninsured automobile portion of your policy.
        </p>
        <h2 className="text-xl font-semibold text-gray-800 mb-4">What it means to be 'at fault' in Ontario</h2>
        <p className="mb-6">
          Being at fault means you have been deemed responsible for damage or injury by your insurance company. A driving event, like a collision, can have multiple at-fault motorists.
        </p>
        <p className="mb-6">
          If you are found to be 50% or more at fault for a claim, the event will go on your insurance record. Having an at-fault accident on your record may cause your premiums to increase, though some insurance providers offer accident forgiveness, which permits one accident before premiums are raised.
        </p>
      </div>
    </div>
  );
};

export default CarInsurancePage;
