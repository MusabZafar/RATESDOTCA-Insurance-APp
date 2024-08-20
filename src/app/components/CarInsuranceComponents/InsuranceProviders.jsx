import React from 'react';

const InsuranceProviders = () => {
  return (
    <section className="py-8 bg-white">
      <div className="container mx-auto px-4">
        <div className="border border-red-400 p-6 rounded-md shadow-lg">
          <h2 className="text-xl md:text-2xl font-bold text-gray-800 mb-4">Who provides car insurance quotes?</h2>
          <p className="text-sm md:text-base text-gray-600 mb-6">
            There are more ways than ever to get car insurance in Canada. Here’s an overview of the four primary providers of car insurance quotes in today’s marketplace.
          </p>
          <ul className="list-disc list-inside space-y-4">
            <li className="relative">
              <span className="text-sm md:text-base font-semibold text-gray-800">Insurance brokers.</span> 
              <p className="text-sm md:text-base text-gray-600">
                Brokers sell insurance, but they’re not tied to an insurance company. Brokers are self-employed professionals who can show you quotes from multiple companies; it’s the old-school way to shop the market. One pro of using a broker is that they still work in person. A downside to doing things the old-school way is that brokers charge fees for their services, which could diminish any savings you may find by working with them. They earn commissions from insurance companies; however, the law prevents brokers from recommending one insurance company over another if it’s not in your best interest.
              </p>
            </li>
            <li className="relative">
              <span className="text-sm md:text-base font-semibold text-gray-800">Insurance agents.</span> 
              <p className="text-sm md:text-base text-gray-600">
                An agent is an employee of an insurance company. They can only show you the products from the company that employs them. The upside is that agents always have the most up-to-date information on the company’s latest products and discounts. Agents also work on commission, but unlike brokers who must work with insurance companies to complete a policy purchase, insurance agents have the power to complete the sale on their own.
              </p>
            </li>
            <li className="relative">
              <span className="text-sm md:text-base font-semibold text-gray-800">Direct writers.</span> 
              <p className="text-sm md:text-base text-gray-600">
                A direct writer is a type of insurance company. They only sell their own insurance products. The experience of buying insurance from a direct writer is more hands-off. Direct writers exist as online entities that call centres support. Since they have fewer staff and no brick-and-mortar operations open to the public, insurance from a direct writer is often cheaper. Like an insurance agent, a direct writer is limited to selling products from one provider. This means they’re restricted from helping you shop the whole market.
              </p>
            </li>
            <li className="relative">
              <span className="text-sm md:text-base font-semibold text-gray-800">Insurance comparison site.</span> 
              <p className="text-sm md:text-base text-gray-600">
                An insurance comparison website is a term that can refer to a site like RATESDOTCA, also known as an insurance aggregator site. Comparison sites act as a one-stop shop for insurance seekers. They gather rates from different sources — brokerages, insurance companies, direct writers — and organize them in one place, displaying the lowest rates first. The service is free to consumers, while insurance providers pay aggregation sites after getting a new client.
              </p>
            </li>
          </ul>
          <a href="#toc" className="block mt-6 text-red-500 hover:text-red-700">Back to table of contents</a>
        </div>
      </div>
    </section>
  );
};

export default InsuranceProviders;
