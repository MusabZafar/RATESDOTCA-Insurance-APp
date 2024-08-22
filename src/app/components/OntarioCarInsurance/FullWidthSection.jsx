import Image from 'next/image';
import React from 'react';

const FullWidthSection = () => {
  return (
    <section className='relative w-full h-auto bg-gradient-to-b from-[#CE0F69] to-[#DF3226] p-10'>
            
    <div className='flex flex-col lg:flex-row justify-between items-center lg:items-start max-w-7xl mx-auto'>
        {/* Text Content */}
        <div className='bg-white p-8 rounded-lg shadow-md lg:w-1/2 lg:mr-8 mb-8 lg:mb-0'>
            <h2 className='text-3xl font-semibold mb-4 text-gray-800'>Compare to save</h2>
            <h3 className='text-xl font-semibold text-gray-600 mb-4'>Who ever wants to shop for insurance?</h3>
            <p className='text-gray-600 mb-4'>
                Calling around for quotes with one, two, or fifty providers? No way! We’ve all got better things to do. Thankfully, RATESDOTCA makes it easy.
            </p>
            <p className='text-gray-600 mb-4'>
                Spare a few moments from the latest clickbait. Spare a few clicks to compare insurance rates. Pick the one that gives you the best coverage at the best price. And boom – you’re done!
            </p>
            <p className='text-gray-600 mb-8'>
                We’re all for the power of comparison because everyone deserves a better rate.
            </p>
            <button className='bg-red-500 text-white font-bold py-2 px-6 rounded-full shadow-lg'>Get Quotes</button>
        </div>

        {/* Image */}
        <div className='lg:w-1/2'>
            <img src="/family2.jpg" alt="Woman on phone and laptop" className='rounded-lg shadow-lg object-cover w-full h-auto' />
        </div>
    </div>
</section>
  );
};

export default FullWidthSection;
