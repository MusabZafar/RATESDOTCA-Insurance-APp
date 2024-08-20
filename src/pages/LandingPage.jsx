"use client"
import BetterRateSection from '@/app/components/LandingPageComponents/BetterRateSection';
import CarouselSection from '@/app/components/LandingPageComponents/CarouselSection';
import CreditCardCarousel from '@/app/components/LandingPageComponents/CreditCardCarousel';
import FAQSection from '@/app/components/LandingPageComponents/FAQSection';
import Footer from '@/app/components/LandingPageComponents/Footer';
import Header from '@/app/components/LandingPageComponents/Header'
import InsuranceSection from '@/app/components/LandingPageComponents/InsuranceSection';
import MortgageCalculatorCarousel from '@/app/components/LandingPageComponents/MortgageCalculatorCarousel';
import React, { useState } from 'react';


const LandingPage = () => {
    const [isOpen, setIsOpen] = useState(false);
  return (
    <main className='flex flex-col justify-center'>
        <Header/>

        {/* Section 1 starts from here */}
        <section className='relative w-full h-auto '>
            {/* SVG Background */}
            <div className='absolute inset-0'>
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 1440 476" className='w-full h-auto'>
                    <g clipPath="url(#a)">
                        <circle cx="720" cy="-2024" r="2500" fill="url(#b)" transform="rotate(-180 720 -2024)" />
                    </g>
                    <defs>
                        <linearGradient id="b" x1="720" x2="720" y1="-4524" y2="-4051" gradientUnits="userSpaceOnUse">
                            <stop stopColor="#CE0F69" />
                            <stop offset="1" stopColor="#DF3226" />
                        </linearGradient>
                        <clipPath id="a">
                            <path fill="#fff" d="M0 0h1440v476H0z" />
                        </clipPath>
                    </defs>
                </svg>
            </div>

            {/* Content on top of SVG */}
            <div className='relative flex flex-col items-center justify-center z-10 text-center text-white p-10'>
                <h1 className='text-6xl font-bold mb-4'>Get a <span className='text-black'>better rate</span></h1>
                <p className='text-3xl mb-4'>Compare car insurance, mortgages and credit cards in just a few clicks.</p>

                {/* Icons and labels */}
                <div className='flex space-x-6 mb-8 mt-4 flex-wrap sm:text-black md:text-white'>
                    <div className='flex flex-col items-center'>
                        <img src="/car.webp" alt="Car Insurance" className='w-32 h-2w-32 mb-2' />
                        <p>Car Insurance</p>
                    </div>
                    <div className='flex flex-col items-center'>
                        <img src="/Home.webp" alt="Home Insurance" className='w-32 h-2w-32 mb-2' />
                        <p>Home Insurance</p>
                    </div>
                    <div className='flex flex-col items-center'>
                        <img src="/Travel.webp" alt="Travel Insurance" className='w-32 h-2w-32 mb-2' />
                        <p>Travel Insurance</p>
                    </div>
                    <div className='flex flex-col items-center'>
                        <img src="/Mortgage.webp" alt="Mortgage Rates" className='w-32 h-2w-32 mb-2' />
                        <p>Mortgage Rates</p>
                    </div>
                    <div className='flex flex-col items-center'>
                        <img src="/credit.webp" alt="Credit Cards" className='w-32 h-2w-32 mb-2' />
                        <p>Credit Cards</p>
                    </div>
                </div>

                {/* Postal Code Input and Button */}
                <div className='flex flex-col items-center mt-4'>
                    <input type='text' placeholder='Postal Code' className='px-4 py-2 rounded-lg mb-4' />
                    <button className='bg-gradient-to-r from-pink-600 to-red-600 text-white font-bold py-2 px-6 rounded-lg shadow-md'>
                        Get My Quote
                    </button>
                </div>
            </div>
        </section>

        {/* Additional content below SVG */}
        <section className='w-full py-10 bg-white mt-28'>
            <div className='text-center'>
                <p className='text-3xl mb-6 font-semibold'>RATESDOTCA helps you compare rates from more providers than </p>
                <span className='relative bottom-4 text-3xl  font-semibold mt-3'>anyone else</span>
                <div className='flex justify-center space-x-4 flex-wrap md:space-x-36 items-center' >
                    <img src="/BM1.svg" alt="CAA" className='h-10' />
                    <img src="/BM2.webp" alt="Pembridge" className='h-3' />
                    <img src="/BM3.svg" alt="Economical Insurance" className='h-10' />
                    <img src="/BM4.webp" alt="Travelers" className='h-10' />
                </div>
            </div>
        </section>

        {/* Full list of providers */}

        <section className='flex justify-center items-center py-8'>
            <button className='border border-red-500 text-red-500 py-2 px-6 rounded-full font-semibold hover:bg-red-500 hover:text-white transition duration-300'>
                Full list of providers
            </button>
        </section>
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
                    <img src="/card1.webp" alt="Woman on phone and laptop" className='rounded-lg shadow-lg object-cover w-full h-auto' />
                </div>
            </div>
        </section>

        {/* FAQ Section  */}
        <FAQSection/>

        {/* better Rate  */}
        <BetterRateSection/>

        {/* Insurance Section  */}
        <InsuranceSection/>

        {/* CreditCardCarousel section */}
        <CreditCardCarousel/>

        {/* MortgageCalculatorCarousel section  */}
        <MortgageCalculatorCarousel/>

        {/* Carousel Section part 2 */}
        <CarouselSection/>

        {/* Footer goes here  */}
        <Footer/>
    </main>
  )
}

export default LandingPage
