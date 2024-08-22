"use client";
import React from "react";
import family from '/public/family.jpg'

const OntarioInsuranceAnalysis = () => {
  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      {/* Container for the whole component */}
      <div className="container mx-auto max-w-5xl bg-white shadow-lg rounded-lg p-6">
        
        {/* First Section with the paragraph */}
        <section className="mb-8">
          <h3 className="text-xl md:text-2xl font-bold text-gray-800 mb-4">
            Analysis: Why car insurance costs differ across Ontario
          </h3>
          <p className="text-gray-700 mb-4">
            Car insurance in Ontario gets cheaper the further away you get from
            the Golden Horseshoe (the area that hugs the western end of Lake
            Ontario, stretching from Niagara Falls to Oshawa and extending north
            to Barrie and Peterborough).
          </p>
          <p className="text-gray-700 mb-4">
            The region is home to 54% of Ontario's population. Densely populated
            areas record higher theft rates, fraud, and collisions, increasing
            the average car insurance premium for drivers living within it.
          </p>
          <p className="text-gray-700 mb-4">
            For example, in Mississauga, drivers pay about $2,311 a year for
            insurance. But in Thunder Bay, in Northwestern Ontario, a person
            with an identical car and driving record pays $1,450, or 37% less
            than their counterpart in Mississauga.
          </p>
          <p className="text-gray-700 mb-4">
            Car insurance relies on pooled risk. When many people pay into the
            pool, the funds are used to compensate the few who file claims. If
            insurers didn’t have to recover as many losses from theft, fraud,
            and collisions in Mississauga, car insurance rates in Thunder Bay
            could be lower than they are now.
          </p>
          <p className="text-gray-700 mb-4">
            However, an unprecedented number of drivers in Ontario are filing
            claims for stolen cars, particularly in the Greater Toronto Area
            (GTA). The unprecedented volume of claims —{" "}
            <a href="#" className="text-red-600 underline">
              thefts rose 72% between 2014 and 2021
            </a>{" "}
            and by 14% in 2023 — is a leading reason that insurers are raising
            premiums for all drivers in the province.
          </p>
          <p className="text-gray-700">
            Find estimates of the average car insurance rate for your postal
            code using the{" "}
            <a href="#" className="text-red-600 underline">
              RATESDOTCA Auto Insuramap
            </a>
            .
          </p>
        </section>

        {/* First Table with Ontario car insurance premiums by age cohort */}
        <section className="mb-8">
          <h3 className="text-lg font-bold text-gray-800 mb-4">
            Ontario car insurance premiums by age cohort
          </h3>
          <div className="overflow-x-auto">
            <table className="table-auto w-full text-left border border-gray-200">
              <thead>
                <tr className="bg-gray-100">
                  <th className="px-4 py-2">Age</th>
                  <th className="px-4 py-2">Male premium</th>
                  <th className="px-4 py-2">Female premium</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border px-4 py-2">17</td>
                  <td className="border px-4 py-2">$7,824</td>
                  <td className="border px-4 py-2">$5,972</td>
                </tr>
                <tr>
                  <td className="border px-4 py-2">18</td>
                  <td className="border px-4 py-2">$5,323</td>
                  <td className="border px-4 py-2">$5,188</td>
                </tr>
                <tr>
                  <td className="border px-4 py-2">19</td>
                  <td className="border px-4 py-2">$4,954</td>
                  <td className="border px-4 py-2">$4,366</td>
                </tr>
                <tr>
                  <td className="border px-4 py-2">20</td>
                  <td className="border px-4 py-2">$3,772</td>
                  <td className="border px-4 py-2">$3,865</td>
                </tr>
                <tr>
                  <td className="border px-4 py-2">30</td>
                  <td className="border px-4 py-2">$2,069</td>
                  <td className="border px-4 py-2">$2,069</td>
                </tr>
                <tr>
                  <td className="border px-4 py-2">40</td>
                  <td className="border px-4 py-2">$1,363</td>
                  <td className="border px-4 py-2">$1,363</td>
                </tr>
                <tr>
                  <td className="border px-4 py-2">50</td>
                  <td className="border px-4 py-2">$1,096</td>
                  <td className="border px-4 py-2">$1,096</td>
                </tr>
                <tr>
                  <td className="border px-4 py-2">60</td>
                  <td className="border px-4 py-2">$1,096</td>
                  <td className="border px-4 py-2">$1,096</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Second Section with Paragraph and Table */}
        <section>
          <h3 className="text-lg font-bold text-gray-800 mb-4">
            Ontario's average car insurance rate (2012-2023)
          </h3>
          <p className="text-gray-700 mb-4">
            A driver’s age and gender are two factors that significantly impact
            insurance costs. These rating factors hold the most weight for young
            drivers, especially males.
          </p>
          <p className="text-gray-700 mb-4">
            We pulled quotes for drivers of different ages to illustrate this.
            Except for age, each applicant:
          </p>
          <ul className="list-disc pl-6 mb-4 text-gray-700">
            <li>Drove a 2022 four-door Honda Civic</li>
            <li>Parked in a private driveway</li>
            <li>Drove five kilometres daily</li>
            <li>Has a clean driving record</li>
            <li>Standard insurance with no optional coverages and no discounts applied</li>
            <li>No collision and comprehensive coverage</li>
          </ul>
          <p className="text-gray-700 mb-4">
            All things equal, a 17-year-old boy with a G2 licence would pay an
            eye-watering $8,000 a year for an insurance policy, and a girl of
            the same age would pay $6,000, according to RATESDOTCA data.
          </p>
          <p className="text-gray-700 mb-4">
            However, each year they remain claims and are free of traffic
            convictions, premiums decrease by hundreds of dollars.
          </p>
          <p className="text-gray-700 mb-4">
            Men and women end up paying equal rates by age 30. Premiums continue
            to decrease each decade if they remain claims and conviction-free.
          </p>

          {/* Second Table */}
          <div className="overflow-x-auto">
            <table className="table-auto w-full text-left border border-gray-200">
              <thead>
                <tr className="bg-gray-100">
                  <th className="px-4 py-2">Year</th>
                  <th className="px-4 py-2">Average car insurance premium</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border px-4 py-2">2023</td>
                  <td className="border px-4 py-2">$1,796*</td>
                </tr>
                <tr>
                  <td className="border px-4 py-2">2022</td>
                  <td className="border px-4 py-2">$1,674</td>
                </tr>
                <tr>
                  <td className="border px-4 py-2">2021</td>
                  <td className="border px-4 py-2">$1,651</td>
                </tr>
                <tr>
                  <td className="border px-4 py-2">2020</td>
                  <td className="border px-4 py-2">$1,655</td>
                </tr>
                <tr>
                  <td className="border px-4 py-2">2019</td>
                  <td className="border px-4 py-2">$1,634</td>
                </tr>
                <tr>
                  <td className="border px-4 py-2">2018</td>
                  <td className="border px-4 py-2">$1,505</td>
                </tr>
                <tr>
                  <td className="border px-4 py-2">2017</td>
                  <td className="border px-4 py-2">$1,445</td>
                </tr>
                <tr>
                  <td className="border px-4 py-2">2016</td>
                  <td className="border px-4 py-2">$1,432</td>
                </tr>
                <tr>
                  <td className="border px-4 py-2">2015</td>
                  <td className="border px-4 py-2">$1,455</td>
                </tr>
                <tr>
                  <td className="border px-4 py-2">2014</td>
                  <td className="border px-4 py-2">$1,486</td>
                </tr>
                <tr>
                  <td className="border px-4 py-2">2013</td>
                  <td className="border px-4 py-2">$1,540</td>
                </tr>
                <tr>
                  <td className="border px-4 py-2">2012</td>
                  <td className="border px-4 py-2">$1,549</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="max-w-7xl mx-auto p-4 mt-y">
  <div className="mb-6">
    <h2 className="text-xl font-bold text-gray-800 mb-4">
      Understanding Ontario’s high auto insurance premiums
    </h2>
    <p className="text-gray-600 leading-relaxed mb-4">
      At $1,796 per year or about $150 per month, Ontario's average auto insurance premium is higher than that of other provinces.
    </p>
    <p className="text-gray-600 leading-relaxed mb-4">
      There are many reasons for this. Ontario, being Canada’s most populous province, has a high concentration of people living in urban areas. This density results in more insurance claims, which ultimately contributes to higher car insurance premiums for everyone.
    </p>
    <p className="text-gray-600 leading-relaxed mb-4">
      Another factor is that a standard auto insurance policy in Ontario offers substantial benefits, including the following:
    </p>
    <ul className="list-disc ml-6 mb-4 text-gray-600">
      <li>Third-party liability coverage</li>
      <li>Accident benefits</li>
      <li>Uninsured automobile protection</li>
      <li>Direct compensation for property damage (also known as DCPD; as of 2024, Ontarians can apply to remove it from a standard auto insurance policy)</li>
    </ul>
    <p className="text-gray-600 leading-relaxed mb-4">
      In Ontario, drivers can also sue for damages after a car accident. Depending on your car insurance, your provider may cover all (or a portion) of your legal fees, which can cost insurance companies millions. To cover their costs, insurers need to increase auto insurance rates.
    </p>
    <p className="text-gray-600 leading-relaxed mb-4">
      Car theft and insurance fraud are twin pressures that lead to increased premiums, and both are exceptionally high in Ontario. According to the Insurance Bureau of Canada, fraud costs each Ontario driver an estimated $236 a year and theft adds an extra $130.
    </p>
    <p className="text-gray-600 leading-relaxed mb-4">
      More factors that could trigger rate increases in 2024 and beyond include:
    </p>
    <ul className="list-disc ml-6 text-gray-600">
      <li>Vehicle theft remains a concern.</li>
      <li>Car insurance fraud is also on the rise.</li>
      <li>The demand for parts and labour exceed Ontario’s supply.</li>
      <li>Inflation poses a challenge to the investments of insurance companies, which primarily consist of bonds.</li>
      <li>The frequency of fatal car accidents is increasing in Ontario.</li>
    </ul>
    <p className="text-gray-600 leading-relaxed mt-4">
      When the price of everything is going up, it's essential to keep an eye on how your premium compares to the average and to shop around for a better deal.
    </p>
  </div>
</section>
<section className="max-w-7xl mx-auto p-4">
  <div className="mb-6">
    <h2 className="text-xl font-bold text-gray-800 mb-4">
      Ontario car insurance rate changes by company 2024
    </h2>
    <p className="text-gray-600 leading-relaxed mb-4">
      In Ontario, car insurance companies must get approval from the province's insurance regulator before changing rates. Current policyholders will feel the effects of the rate changes when their policy renews, while new policyholders are immediately affected.
    </p>
    <p className="text-gray-600 leading-relaxed mb-4">
      Rate increases don't affect policyholders equally. For example, suppose a company raises premiums by 5%. In that case, policyholders with poor driving and insurance histories may see their rate rise by that much. At the same time, long-time customers with good track records may only see a slight change in their premium, if at all.
    </p>
    <p className="text-gray-600 leading-relaxed mb-4">
      The table below outlines the rate changes approved by the Financial Services Regulatory of Ontario (FSRA) set to take effect in 2024.
    </p>
  </div>

  <div className="overflow-x-auto shadow-md rounded-lg">
    <table className="min-w-full bg-white">
      <thead>
        <tr className="font-bold">
          <th className="px-4 font-bold py-2 text-left  text-gray-700">Company</th>
          <th className="px-4 font-bold py-2 text-left  text-gray-700">Abbreviation</th>
          <th className="px-4 font-bold py-2 text-left  text-gray-700">Rate Change (%)</th>
          <th className="px-4 font-bold py-2 text-left  text-gray-700">Effective Date</th>
        </tr>
      </thead>
      <tbody>
        {[
          ["Allstate Insurance Company of Canada", "Allstate", "3.24", "Mar 1, 2024"],
          ["Co-operators General Insurance Company", "Co-op", "0.00", "Mar 8, 2024"],
          ["Gore Mutual Insurance Company", "Gore", "0.91", "Mar 9, 2024"],
          ["TD General Insurance Company", "TD", "8.96", "Mar 23, 2024"],
          ["Primmum Insurance Company", "TD", "9.76", "Mar 23, 2024"],
          ["Traders General Insurance Company", "Aviva", "6.53", "Apr 1, 2024"],
          ["Facility Association", "FA", "9.83", "Apr 1, 2024"],
          ["Aviva Insurance Company of Canada", "Aviva", "6.52", "Apr 1, 2024"],
          ["Commonwell Mutual Insurance Group (The)", "Commonwell", "4.68", "Apr 1, 2024"],
          ["Zurich Insurance Company", "Zurich", "-1.18", "Apr 1, 2024"],
          ["Wawanesa Mutual Insurance Company (The)", "Wawanesa", "6.02", "Apr 1, 2024"],
          // Add more rows as needed
        ].map((item, index) => (
          <tr key={index} className="hover:bg-gray-100">
            <td className="px-4 py-2 border-t">{item[0]}</td>
            <td className="px-4 py-2 border-t">{item[1]}</td>
            <td className="px-4 py-2 border-t">{item[2]}</td>
            <td className="px-4 py-2 border-t">{item[3]}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>

  <p className="text-gray-500 mt-4 text-sm">Source: Financial Services Regulatory Authority of Ontario</p>
</section>


<section className="max-w-7xl mx-auto p-4">
  <h2 className="text-xl font-bold text-gray-800 mb-4">
    Analysis: 2024 car insurance rate trends in Ontario
  </h2>
  <p className="text-gray-600 leading-relaxed mb-4">
    Car insurance rates are expected to continue rising in Ontario in 2024 due to inflation, supply shortages, and concerning levels of car thefts.
  </p>
  <p className="text-gray-600 leading-relaxed mb-4">
    The same issues drove the substantial rebound of rates in 2023. They still need to be resolved, which is why RATESDOTCA predicts drivers should gear up for more increases. Already, FSRA has approved some insurers for rate increases as high as 25%.
  </p>
  <p className="text-gray-600 leading-relaxed mb-4">
    Province proposes solutions to unaffordability in 2024 budget
  </p>
  <p className="text-gray-600 leading-relaxed mb-4">
    However, the government, police forces, car manufacturers, and the insurance industry have banded together to propose solutions to the issues driving unaffordability.
  </p>
  <p className="text-gray-600 leading-relaxed mb-4">
    In 2024, the Ontario government made direct compensation property damage (DCPD) coverage optional. You can remove it from your policy by applying for an endorsement, OPCF 49. This could help you save some money, but it means you won’t be entitled to have your insurance company pay for physical damage caused to your car by an accident you’re not at fault for.
  </p>
  <p className="text-gray-600 leading-relaxed mb-4">
    The 2024 provincial budget also outlined plans to make some aspects of mandatory accident benefits coverage optional, which would lower the premiums of people who apply to remove the coverage. However, the government acknowledges that this change will occur in stages and will involve consultation with the auto insurance industry. The expected date for these changes to be fully implemented is sometime in 2026.
  </p>
  <p className="text-gray-600 leading-relaxed mb-4">
    Governments unleash funds to combat auto theft
  </p>
  <p className="text-gray-600 leading-relaxed mb-4">
    The government of Canada has announced $15 million in funding to fight auto theft. Some of the funds will be allocated to INTERPOL to help retrieve stolen vehicles from Canada that have been shipped abroad, but the majority will go to provincial, territorial, and municipal law enforcement agencies through the Contribution Program to Combat Serious and Organized Crime (CPCSOC).
  </p>
  <p className="text-gray-600 leading-relaxed mb-4">
    The 2024 Ontario budget earmarked $49 million for the Ontario Provincial Police’s auto theft team, tasked with analyzing and identifying trends related to auto theft.
  </p>
  <p className="text-gray-600 leading-relaxed mb-4">
    Another $46 million is reserved for the purchase of four helicopters, which the government says is essential to help police forces stop car thefts in progress.
  </p>
  <p className="text-gray-600 leading-relaxed mb-4">
    From quarantine-era rate freezes to 2022 reversal
  </p>
  <p className="text-gray-600 leading-relaxed mb-4">
    Ontario car insurance rates were static during 2020 and 2021 as pandemic restrictions altered our collective driving habits. There were fewer collisions, drivers decreased their coverage, and insurance companies issued rate rebates, pandemic discounts and rebates.
  </p>
  <p className="text-gray-600 leading-relaxed mb-4">
    The reversal began in the spring of 2022 following seven consecutive quarters of little to no change and has maintained momentum since.
  </p>
  <p className="text-gray-600 leading-relaxed mb-4">
    If your car insurance policy is renewing soon and you’re concerned about rising prices, shopping around and comparing quotes from multiple insurance companies can help you save money. Don’t just take our word for it: comparing quotes is recommended by Ontario’s regulator of car insurance prices, the Financial Services Regulatory Authority of Ontario (FSRA), and the Financial Consumer Agency of Canada (FCAC), the federal government’s consumer watchdog.
  </p>
</section>





      </div>
    </div>
  );
};

export default OntarioInsuranceAnalysis;
