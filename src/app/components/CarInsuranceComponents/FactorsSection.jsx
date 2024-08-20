import React from 'react';

const FactorsSection = () => {
  return (
    <section className="py-10 px-6 md:px-16 lg:px-32 bg-gradient-to-r from-red-500 to-pink-500 text-white ">
      <div className="bg-white text-gray-900 p-8 rounded-lg shadow-md">
        <h1 className="text-2xl font-bold mb-4">Factors that affect your car insurance quotes</h1>
        <p className="mb-4">
          Insurance companies consider many factors when calculating your insurance rate.
        </p>
        <ul className="space-y-4">
          <li>
            <strong>Vehicle type:</strong> The type of car you drive impacts the premiums you pay. Some cars are associated with additional risks, including their likelihood of being stolen, how much they cost to repair, and their safety rating and features. There is also some perceived behavioral risk associated with different vehicles. Insurers are more willing to offer low rates to drivers with "sensible" cars. As a result, when shopping for insurance, you might notice your dad’s 10-year-old minivan suddenly seems more appealing.
          </li>
          <li>
            <strong>Commute distance:</strong> How far you drive will also affect your premiums, which is why insurers always ask for your anticipated vehicle usage. The less you drive, the cheaper your car insurance premium is. The more you drive, the higher your chance of being involved in a car accident, and the more you will have to pay for insurance.
          </li>
          <li>
            <strong>Driving history:</strong> Individuals with clean driving histories can expect to pay lower premiums than those with tickets and accidents on their record. The number of years you have had a license also matters.
          </li>
          <li>
            <strong>Demographics:</strong> Where you live makes a difference. Areas with higher occurrences of theft and collisions result in higher premiums. Your age can also come into play. Drivers aged 25 or older will generally pay less to insure a vehicle. Statistics show that younger, less experienced drivers are more likely to be involved in traffic collisions.
          </li>
          <li>
            <strong>Coverage type:</strong> The larger the scope of the coverage and the higher the coverage limits you choose, the more you will pay for insurance. The deductible, which is the amount you pay out of pocket following a claim, also influences your insurance premium. The insurer will offer a cheaper rate if you are willing to take on more risk with a higher deductible.
          </li>
          <li>
            <strong>Discounts:</strong> Most insurance companies will provide discounts if you meet specific criteria. For example, if you have winter tires or more than one vehicle, you may be eligible for discounts. When you get quotes with RATESDOTCA, we ask the same questions as the insurers to ensure you are getting the lowest possible price.
          </li>
          <li>
            <strong>Age and gender:</strong> Teens and twenty-somethings pay the most for car insurance. Within that demographic, males can expect to pay significantly more than females. By age 35 and beyond, the differences between men and women mostly even out. That said, men should expect to pay a bit more for their coverage. Insurance companies are allowed to set their own rates for non-binary drivers but only if it’s in line with what has been approved by provincial regulators. Insurance companies charge the low end of the average male or female rate.
          </li>
          <li>
            <strong>Marital status:</strong> In most of Canada, insurance companies are allowed to ask about your marital status to set your auto insurance premium. The exceptions are Manitoba, Nova Scotia, and B.C. One explanation why insurance companies care about your relationship status is that spouses likely take turns driving the vehicle, which changes the risk of insuring that vehicle. Luckily for single drivers, just because a company can ask about marital status doesn't mean they will. Insurers have slightly different formulas for evaluating risk and setting premiums. That’s why it’s crucial to compare rates from multiple companies to find the lowest one.
          </li>
          <li>
            <strong>FSA:</strong> This stands for Forward Sortation Area, which is represented by the first three characters of your postal code. Insurance providers look at these geographic markers to calculate risk. The number of vehicle thefts in the area, the amount the insurer has paid out to policyholders, and incidences of insurance fraud. Generally, drivers in commuter areas pay more for their premiums than drivers in rural areas.
          </li>
          <li>
            <strong>Driving experience:</strong> The longer you've held a license and car insurance, the cheaper your insurance will be. The inverse is also true: If you don’t have a lot of experience driving, insurers view you as riskier to insure. For example, if you get your driver’s license in your thirties, your rates may be comparable to drivers in their twenties.
          </li>
          <li>
            <strong>Claims history:</strong> An insurance claim is a request by a policyholder to the insurance provider for compensation for a covered loss. Insurers look at your history of claims and use it as an indicator of what to expect from you in the future. Suppose you have a history of making at-fault claims. In that case, your insurance company will view you as someone who is high-risk to insure. It will charge you non-standard (i.e., above average) rates for coverage. It’s important to note that this holds even if your insurer validates a claim and provides compensation. If you are at fault for the incident, your insurance rate will go up at renewal. (You can protect your record by purchasing an accident forgiveness endorsement.)
          </li>
        </ul>
        <a href="#table-of-contents" className="text-red-600 hover:underline block mt-8">Back to table of contents</a>
      </div>
    </section>
  );
};

export default FactorsSection;
