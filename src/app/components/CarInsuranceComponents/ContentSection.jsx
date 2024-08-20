import React from 'react';

const ContentSection = () => {
  return (
    <section className="py-10 px-6 md:px-16 lg:px-32 bg-gradient-to-r from-red-500 to-pink-500 text-white mt-10">
      <div className="bg-white text-gray-900 p-8 rounded-lg shadow-md">
        <h1 className="text-2xl font-bold mb-4">What is a car insurance quote?</h1>
        <p className="mb-4">
          A car insurance quote estimates your premium for a car insurance policy. Insurance companies calculate the quote using the information you provide, such as your age, the car you drive, your driving history, and your postal code. Every insurer uses a unique formula to calculate your car insurance quote, so even if you provide the same information to different insurance companies, no two quotes will look the same.
        </p>
        <p className="mb-4">
          After applying for a policy, an insurance company's next step is to figure out how much risk you pose to them — what is the likelihood of you getting into a car accident, and how expensive will the damage be?
        </p>
        <p className="mb-4">Insurance companies use roughly the same methodology to assess risk. Here are the main things that influence your rate:</p>
        <ul className="list-disc list-inside mb-4">
          <li>Your age</li>
          <li>Your forward sortation area (the first three letters of your postal code)</li>
          <li>How long you've had your license</li>
          <li>The type of car you're looking to insure</li>
          <li>Your insurance history</li>
        </ul>
        <p className="mb-4">
          In addition to the criteria above, car insurance companies in Ontario can also use the following factors to calculate your rate:
        </p>
        <ul className="list-disc list-inside mb-4">
          <li>Your gender</li>
          <li>Your license level</li>
        </ul>
        <p className="mb-4">
          Depending on your answers, insurers will place you in a specific rating group (people with similar profiles). Your rating group determines how much you pay for coverage.
        </p>
        <p className="mb-4">
          Insurance companies have an ideal customer they want to attract. Most insurers reserve their lowest rates for experienced drivers over 50.
        </p>
        <p className="mb-4">
          On the other hand, some companies are willing to assume more risk, so they offer inexperienced drivers coverage at competitive rates. You can't tell which insurer will provide you with the lowest rate based on their advertisements. It's better to compare rates from multiple insurance companies.
        </p>
        <p className="mb-4">
          Use our <a href="#" className="text-red-600 hover:underline">car insurance calculator</a> to calculate and compare 50+ auto insurance quotes from Canadian car insurance companies to find your best quote.
        </p>
        <a href="#table-of-contents" className="text-red-600 hover:underline">Back to table of contents</a>
      </div>
    </section>
  );
};

export default ContentSection;
