import React from 'react';

const BetterRateSection = () => {
  return (
    <section className="flex flex-col lg:flex-row mt-8 mb-8 w-full h-auto bg-gradient-to-r from-[#CE0F69] to-[#DF3226] p-10 items-center justify-between">
      
      {/* Left side content */}
      <div className="lg:w-1/2 bg-white p-8 rounded-lg shadow-lg mb-8 lg:mb-0 lg:mr-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-4">Get a better rate</h2>
        <h3 className="text-xl font-semibold text-gray-600 mb-4">Shopping for insurance and financial services is never fun. We make it easy.</h3>
        <p className="text-gray-600 mb-4">
          With easy-to-use, flexible online tools that let you search the entire market, you can compare the best rates on insurance, mortgages and credit cards in Canada. In just a few clicks you’ll be matched with a wide range of quotes from Canada’s top providers – the names you know and trust – so you can move on and do something else with your time. Just as easy as it is to search for a hotel on a comparison website, you can now do the same for your car or home insurance, your mortgage and the credit cards you want in your wallet.
        </p>
        <p className="text-gray-600 mb-8">
          RATESDOTCA users save an average of $882 on car insurance.*
        </p>
        <button className="bg-red-500 text-white font-bold py-2 px-6 rounded-full shadow-lg">Learn More</button>
      </div>

      {/* Right side content */}
      <div className="lg:w-1/2 text-center lg:text-left text-white">
        <h3 className="text-3xl font-semibold mb-2">More quotes </h3>
        <h3 className="text-3xl font-semibold mb-2">than anyone </h3>
        <h3 className="text-3xl font-semibold mb-2"> else</h3>
        <p className="text-5xl font-bold mb-4">50+</p>
        <p className="text-lg">Insurance quotes </p>
        <p className="text-lg">to compare from </p>
        <p className="text-lg"> providers!</p>
      </div>
      
    </section>
  );
};

export default BetterRateSection;
