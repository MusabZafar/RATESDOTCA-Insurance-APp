"use client"
import React, { useState } from 'react';
import QM from "/public/questionmark.png";
import Image from 'next/image';

// FAQItem Component
const FAQItem = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className='border-b'>
      <div
        className='flex justify-between items-center py-4 cursor-pointer'
        onClick={() => setIsOpen(!isOpen)}
      >
        <h4 className='text-lg font-semibold text-gray-800'>{question}</h4>
        <span className='text-red-500 text-xl'>{isOpen ? '-' : '+'}</span>
      </div>
      {isOpen && <p className='text-gray-600 mb-4'>{answer}</p>}
    </div>
  );
};

// FAQSection Component
const FAQSection = () => {
  return (
    <section className='max-w-7xl mx-auto px-4 lg:px-8 py-10 mt-8 mb-8'>
      <div className='lg:flex lg:items-start'>
        {/* Left side with the question mark and introductory text */}
        <div className='lg:w-1/3 mb-8 lg:mb-0 md:mr-16'>
          <div className='flex items-start space-x-4 md:flex-col '>
            <div className='text-red-500 sm:text-4xl'>
              <span className='material-icons'><Image src={QM} alt='error' height={50} width={50}/></span>
            </div>
            <div>
              <h3 className='text-3xl font-bold text-gray-800 mb-2'>Got questions about what we do?</h3>
              <p className='text-gray-600'>We help Canadians make better insurance and money decisions.</p>
            </div>
          </div>
        </div>

        {/* Right side with FAQ items */}
        <div className='lg:w-2/3'>
          <FAQItem
            question='Is RATESDOTCA a broker?'
            answer='No, RATESDOTCA is a comparison website, not a broker...'
          />
          <FAQItem
            question='Are there any fees associated with using RATESDOTCA?'
            answer='No, using RATESDOTCA to compare insurance rates is free.'
          />
          <FAQItem
            question='What products can I compare on RATESDOTCA?'
            answer='You can compare a wide range of insurance products, including car insurance, home insurance, travel insurance, and more.'
          />
          <FAQItem
            question='What provinces is RATESDOTCA available in?'
            answer='RATESDOTCA is available in all provinces across Canada.'
          />
          <FAQItem
            question='How will the information I provide on the site be used?'
            answer='The information you provide is used to find the best available rates tailored to your specific needs. We do not sell your information to third parties.'
          />
          <FAQItem
            question='How do I get the best rates?'
            answer='To get the best rates, compare the available options on RATESDOTCA, and choose the one that best meets your needs...'
          />
        </div>
      </div>
    </section>
  );
};
export default FAQSection
