"use client"
import React, { useState } from 'react';

const creditCardLists = [
  [
    { label: 'Best Rewards Card', name: 'American Express Cobalt® Credit Card', image: '/credit1.webp' },
    { label: 'Best Travel Card', name: 'CIBC Aventura® Visa Infinite* Card', image: '/credit1.webp' },
    { label: 'Best Travel Card With No Foreign Transaction Fees', name: 'Scotiabank®* Gold American Express® Card', image: '/credit1.webp' },
    { label: 'Best Card for Earning Travel Points', name: 'American Express Cobalt® Credit Card', image: '/credit1.webp' },
    { label: 'Best Balance Transfer Credit Card', name: 'MBNA True Line Mastercard', image: '/credit1.webp' },
  ],
  [
    { label: 'Best Low Interest Credit Card', name: 'Scotiabank Platinum American Express Card', image: '/credit1.webp' },
    { label: 'Best Overall Cash Back Credit Card', name: 'AMEX SimplyCash Preferred Card', image: '/credit1.webp' },
    { label: 'Best No Fee Cash Back Credit Card', name: 'Tangerine World Mastercard®', image: '/credit1.webp' },
    { label: 'Best No Fee Travel Credit Card', name: 'MBNA Rewards Platinum Plus® Mastercard®', image: '/credit1.webp' },
    { label: 'Best Secured Credit Card', name: 'Neo Secured Credit', image: '/credit1.webp' },
  ],
  [
    { label: 'Best Student Credit Card', name: 'Tangerine Money-Back Card', image: '/credit1.webp' },
    { label: 'Best Family Rewards Card for Gas and Groceries', name: 'President’s Choice Financial® World Elite Mastercard®', image: '/credit1.webp' },
    { label: 'Best Credit Card for Subscriptions', name: 'Scotiabank®* Gold American Express® Card', image: '/credit1.webp' },
    { label: 'Best Rewards Card for Young Professionals', name: 'American Express Cobalt® Credit Card', image: '/credit1.webp' },
    { label: 'Best Prepaid Card', name: 'KOHO Prepaid Mastercard® (KOHO Easy)', image: '/credit1.webp' },
  ],
  [
    { label: 'Best Overall Mastercard', name: 'MBNA Rewards World Elite® Mastercard®', image: '/credit1.webp' },
    { label: 'Best Overall Visa', name: 'CIBC Aventura® Visa Infinite* Card', image: '/credit1.webp' },
    { label: 'Best Credit Card for Newcomers to Canada', name: 'BMO CashBack® Mastercard®', image: '/credit1.webp' },
    { label: 'Best Overall American Express Card', name: 'American Express Cobalt® Card', image: '/credit1.webp' },
    { label: 'Best Overall Aeroplan Credit Card', name: 'TD® Aeroplan® Visa Infinite* Card', image: '/credit1.webp' },
  ],
];

const CreditCardCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % creditCardLists.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + creditCardLists.length) % creditCardLists.length);
  };

  return (
    <section className="w-full h-auto bg-gradient-to-r from-[#CE0F69] to-[#DF3226] p-10">
      <div className="bg-white p-8 rounded-lg shadow-lg max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold text-gray-800 mb-4 text-center">Best Credit Cards in Canada for 2024</h2>
        <p className="text-center text-gray-600 mb-8">
          Finding a credit card that complements your lifestyle and spending habits can be daunting. There are so many to choose from, and nobody has time for all that fine print — well, no one except us. Our team analyzed over 80 credit cards across 20 categories for the best value to help take the guesswork out of shopping for a new card.
          <br />
          Scroll through the categories below, or <span className="text-red-500 cursor-pointer">click here for the full list of Best Credit Cards 2024 award winners.</span>
        </p>

        <div className="space-y-6">
          {creditCardLists[currentIndex].map((card, index) => (
            <div key={index} className="flex justify-between items-center border-b pb-4">
              <div className="flex items-center">
                <img src={card.image} alt={card.name} className="w-16 h-16 mr-4" />
                <div>
                  <span className="bg-red-500 text-white px-2 py-1 text-xs rounded-full">{card.label}</span>
                  <h3 className="text-lg font-semibold text-gray-800">{card.name}</h3>
                </div>
              </div>
              <button className="bg-black text-white font-bold py-2 px-6 rounded-full shadow-md">Learn More</button>
            </div>
          ))}
        </div>

        <div className="flex justify-between items-center mt-8">
          <button onClick={handlePrev} className="bg-white text-red-500 font-bold py-2 px-4 rounded-full shadow-md hover:bg-red-500 hover:text-white transition duration-300">{"<"}</button>
          <button onClick={handleNext} className="bg-white text-red-500 font-bold py-2 px-4 rounded-full shadow-md hover:bg-red-500 hover:text-white transition duration-300">{">"}</button>
        </div>
      </div>
    </section>
  );
};

export default CreditCardCarousel;
