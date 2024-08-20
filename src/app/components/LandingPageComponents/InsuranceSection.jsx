import React from 'react';

const InsuranceSection = () => {
  return (
    <section className="flex flex-col  items-center justify-around w-full py-16 px-8 space-y-16 lg:space-y-0 lg:space-x-16">
      
      {/* Car Insurance Section */}
      <div className="flex flex-col lg:flex-row items-center lg:items-start w-full lg:w-[1000px] md:mb-24 md:space-x-24 ">
        <div className="w-64 h-64 flex-shrink-0 mb-8 lg:mb-0 lg:mr-8 bg-red-600 rounded-full">
          <img src="/car.webp" alt="Car Insurance" className="w-full h-full rounded-full object-cover" />
        </div>
        <div className="bg-white p-8 rounded-lg shadow-lg ">
          <h3 className="text-2xl font-bold text-gray-800 mb-4">Car Insurance</h3>
          <h4 className="text-xl font-semibold text-gray-600 mb-4">Find the cheapest car insurance rates.</h4>
          <p className="text-gray-600 mb-4">
            Did you know car insurance rates can vary widely from one provider to the next? By comparing quotes from multiple companies, you can easily see if you’re still getting the best rate on your auto insurance. Compare quotes, benefits, and discounts offered by each provider, and choose the policy that suits your budget and needs.
          </p>
          <button className="bg-red-500 text-white font-bold py-2 px-6 rounded-full shadow-md">Learn More</button>
        </div>
      </div>

      {/* Mortgage Rates Section */}
      <div className="flex flex-col-reverse lg:flex-row items-center lg:items-start lg:w-[1000px] md:space-x-24 ">
        
        <div className="bg-white p-8 rounded-lg shadow-lg">
          <h3 className="text-2xl font-bold text-gray-800 mb-4">Mortgage Rates</h3>
          <h4 className="text-xl font-semibold text-gray-600 mb-4">Find today’s best mortgage rates in one place.</h4>
          <p className="text-gray-600 mb-4">
            With rates always changing, knowing that you have the best mortgage rate is top priority for Canadians. We publish competing mortgage rates from a wide variety of brokers and financial institutions so you can easily compare today’s lowest mortgage rates and filter your results by the mortgage type and term to get the best mortgage product for your needs. Once you’ve landed on a mortgage rate that you want, get connected directly with that mortgage provider to secure your rate.
          </p>
          <button className="bg-red-500 text-white font-bold py-2 px-6 rounded-full shadow-md">Learn More</button>
        </div>

        <div className="w-64 h-64 flex-shrink-0 mb-8 lg:mb-0 lg:mr-8 order-last lg:order-none bg-red-600 rounded-full ">
          <img src="/Mortgage.webp" alt="Mortgage Rates" className="w-full h-full rounded-full object-cover" />
        </div>
      </div>
      
    </section>
  );
};

export default InsuranceSection;
