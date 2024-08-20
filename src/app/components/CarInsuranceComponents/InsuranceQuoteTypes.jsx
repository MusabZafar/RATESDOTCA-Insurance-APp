import React from 'react';

const InsuranceQuoteTypes = () => {
  return (
    <div className="container p-10 mx-auto md:p-16 text-left mt-14 border border-red-500 shadow-xl ">
      <h2 className="text-xl md:text-2xl font-bold mb-4">Types of car insurance quotes</h2>
      <section className="mb-6">
        <h3 className="text-lg md:text-xl font-semibold">Private vs. public car insurance quotes</h3>
        <p className="text-sm md:text-base mt-2">
          Ontario, Alberta, the Maritimes, and the territories have private insurance markets, meaning you can get quotes from multiple insurance companies. Ontario’s car insurance market is the largest in Canada, with the most insurance companies competing for business.
        </p>
        <p className="text-sm md:text-base mt-2">
          British Columbia, Saskatchewan, and Manitoba have public insurance systems, meaning that Crown corporations provide driver coverage.
        </p>
        <p className="text-sm md:text-base mt-2">
          Quebec has a hybrid system. The Société de l’assurance automobile du Québec, a Crown corporation, provides partial accident benefits, and private insurance companies provide the rest of your coverage. Quebec drivers only buy optional car insurance coverages from private insurance companies.
        </p>
        <p className="text-sm md:text-base mt-2">
          Regardless of whether your province has a private, public, or hybrid system, drivers in Canada end up with insurance policies that mostly resemble each other. The process of obtaining a quote depends on which regime exists in your province. The insurance-buying process in public car insurance systems happens when you register your vehicle. Whatever the province charges you is the final price — you can’t shop around.
        </p>
        <p className="text-sm md:text-base mt-2">
          In the private system, vehicle registration takes place separately from the insurance-buying process. You can buy insurance directly from an insurance company or shop around using a rate comparison site and see which provider offers the lowest rate.
        </p>
      </section>

      <section className="mb-6">
        <h3 className="text-lg md:text-xl font-semibold">Personal vs. commercial vs. ride-sharing car insurance quotes</h3>
        <p className="text-sm md:text-base mt-2">
          There are different types of quotes you can get depending on how you use your car. We’ll explore each one.
        </p>
        <p className="text-sm md:text-base mt-2 font-semibold">Personal car insurance quote</p>
        <p className="text-sm md:text-base mt-2">
          Car insurance for personal use goes by different terms in the insurance industry. You might hear an agent or broker refer to it as insurance for a "private personal vehicle" (PPV) or as a "personal-use vehicle." Most people need this type of car insurance. A personal-use vehicle is for driving to and from work, running errands, and pleasure (road trips, for instance). Rate comparison sites mainly cater to people seeking insurance for their own cars.
        </p>
        <p className="text-sm md:text-base mt-2 font-semibold">Commercial car insurance quote</p>
        <p className="text-sm md:text-base mt-2">
          If you own a business that requires the daily use of a company-owned vehicle, you need commercial car insurance. A personal car insurance policy won’t provide coverage if you’re involved in an accident with the company car. Rate comparison sites often don’t offer quotes for such policies. Still, they can refer you to a broker who specializes in commercial insurance. The broker can then show you quotes from various commercial car insurance companies.
        </p>
        <p className="text-sm md:text-base mt-2 font-semibold">Ride-sharing car insurance quote</p>
        <p className="text-sm md:text-base mt-2">
          This insurance product is a complicated one. Think of ride-sharing insurance as more akin to an endorsement (an optional coverage that you layer on top of your standard policy). Because of that, you can’t purchase it from the app the one that provides your base policy. This makes it challenging to shop the market for the lowest ride-sharing quote. However, some ride-sharing platforms have taken the initiative to extend insurance coverage to drivers, making getting insurance less of a hassle.
        </p>
        <p className="text-sm md:text-base mt-2">
          Suppose you’re driving for a platform that does not offer insurance through the app. The insurance company that provides your personal policy might agree to extend some coverage when you drive for the app. Still, you must notify your insurance company before you become a driver for the ride-sharing platform.
        </p>
        <p className="text-sm md:text-base mt-2">
          Even if you drive for an app that provides insurance, you still need to notify your car insurance company before becoming a rideshare driver. Your insurance company could cancel your coverage otherwise.
        </p>
      </section>

      <section className="mb-6">
        <h3 className="text-lg md:text-xl font-semibold">Standard and non-standard car insurance quotes</h3>
        <p className="text-sm md:text-base mt-2">
          A standard quote can refer to a standard auto insurance policy or a customer deemed to be at average risk to insure.
        </p>
        <p className="text-sm md:text-base mt-2">
          There are three tiers of clients in the insurance world: preferred, standard, and non-standard.
        </p>
        <p className="text-sm md:text-base mt-2">
          Preferred clients will receive a preferred auto insurance policy. They have a long insurance history and have had no accidents or only one or two minor ones.
        </p>
      </section>
    </div>
  );
};

export default InsuranceQuoteTypes;
