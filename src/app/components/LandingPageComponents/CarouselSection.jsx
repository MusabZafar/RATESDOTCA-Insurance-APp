"use client"
import React, { useState } from 'react';

const CarouselSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const reviews = [
    [
      {
        content: 'Very convenient and easy questions to answer.',
        author: 'Deborah',
        date: '4 days ago',
      },
      {
        content: 'The rep was more than helpful and knowledgeable',
        author: 'Mike Burke',
        date: '6 days, 3 hours ago',
      },
      {
        content: 'Great service and fast. Beat my last insurance rates by $80/month!',
        author: 'Tyler Andersen',
        date: '1 week, 2 days ago',
      },
    ],
    [
      {
        content: 'Both reps were very patient and helpful...',
        author: 'Jean DeRossi',
        date: '1 week, 2 days ago',
      },
      {
        content: 'Had a good conversation with the agent...',
        author: 'Joseph DeCroos',
        date: '1 week, 2 days ago',
      },
      {
        content: 'Very helpful and knowledgeable people...',
        author: 'Lily',
        date: '1 week, 4 days ago',
      },
    ],
    [
      {
        content: 'Very professional',
        author: 'Joseph Balogh',
        date: '1 week, 5 days ago',
      },
      {
        content: 'Good customer service',
        author: 'Roberto Carrillo',
        date: '1 week, 5 days ago',
      },
      {
        content: 'Found us a very reasonable quote...',
        author: 'RICHARD WESSEL',
        date: '1 week, 6 days ago',
      },
    ],
    [
      {
        content: 'Found us a very reasonable quote...',
        author: 'RICHARD WESSEL',
        date: '1 week, 6 days ago',
      },
      {
        content: 'Amazing service Efficient and effective...',
        author: 'Luciano Veta',
        date: '2 weeks, 1 day ago',
      },
      {
        content: 'He was passionate and answered all my questions...',
        author: 'Saedeh Tootia',
        date: '2 weeks, 2 days ago',
      },
    ],
  ];

  const handleDotClick = (index) => {
    setActiveIndex(index);
  };

  return (
    <section className="py-8 bg-gray-100 mt-10" >
      <div className="text-center mb-8">
        <h2 className="text-3xl font-semibold">What people say about our quotes</h2>
        <p className="text-sm text-gray-600">Based on 6,300 reviews <span className="text-green-500 font-bold">★</span><span className="text-green-500 font-bold">Trustpilot</span></p>
      </div>
      <div className="flex flex-wrap justify-center items-center mx-auto max-w-screen-lg">
        {reviews[activeIndex].map((review, idx) => (
          <div key={idx} className="p-4 m-2 bg-white rounded-lg shadow-md flex flex-col w-full md:w-1/3">
            <p className="text-gray-800 mb-2">{review.content}</p>
            <p className="font-semibold text-gray-800">{review.author}</p>
            <p className="text-gray-500 text-sm">{review.date}</p>
            <p className="text-green-500 font-bold mt-auto">Trustpilot</p>
          </div>
        ))}
      </div>
      <div className="flex justify-center mt-6">
        {reviews.map((_, idx) => (
          <button
            key={idx}
            onClick={() => handleDotClick(idx)}
            className={`w-3 h-3 mx-1 rounded-full ${activeIndex === idx ? 'bg-red-500' : 'bg-gray-300'}`}
          />
        ))}
      </div>
    </section>
  );
};

export default CarouselSection;
