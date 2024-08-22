import AwardsSectionSlider from '@/app/components/CarInsuranceComponents/AwardsSection'
import AwardsSlider from '@/app/components/CarInsuranceComponents/AwardsSilder'
import InsuranceRates from '@/app/components/CarInsuranceComponents/InsuranceRates'
import LatestArticlesSection from '@/app/components/CarInsuranceComponents/LatestArticlesSection'
import RecentQuotesSection from '@/app/components/CarInsuranceComponents/RecentQuotesSection'
import CarouselSection from '@/app/components/LandingPageComponents/CarouselSection'
import Footer from '@/app/components/LandingPageComponents/Footer'
import Header from '@/app/components/LandingPageComponents/Header'
import AutoInsuranceTable from '@/app/components/OntarioCarInsurance/AutoInsuranceTable'
import CarInsuranceCostPage from '@/app/components/OntarioCarInsurance/CarInsuranceCostPage'
import CarInsurancePage from '@/app/components/OntarioCarInsurance/CarInsurancePage'
import CarInsuranceTable from '@/app/components/OntarioCarInsurance/CarInsuranceTable'
import FullWidthSection from '@/app/components/OntarioCarInsurance/FullWidthSection'
import InsuranceProvidersRanking from '@/app/components/OntarioCarInsurance/InsuranceProvidersRanking'
import OntarioAwardsSlider from '@/app/components/OntarioCarInsurance/OntarioAwardsSilder'
import OntarioCheapestInsurance from '@/app/components/OntarioCarInsurance/OntarioCheapestInsurance'
import OntarioCarFAQItem from '@/app/components/OntarioCarInsurance/OntarioFAQItem'
import OntarioInsuranceStats from '@/app/components/OntarioCarInsurance/OntarioInsuranceStats'
import OntarioTableOfContents from '@/app/components/OntarioCarInsurance/OntarioTableOfContents'
import ProfileCard from '@/app/components/OntarioCarInsurance/ProfileCard'
import React from 'react'

const page = () => {
  return (
    <div className='flex flex-col justify-center' >
        <Header />



            {/* Section 1 starts from here */}
             <section className='relative w-full h-auto '>
            {/* SVG Background */}
            {/* <div className='absolute inset-0'>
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
            </div> */}


            

            {/* Content on top of SVG */}
            <div className='relative flex flex-col items-center justify-center z-0 text-center text-white p-10 bg-[#FF0000]'>
                   {/* Icons and labels */}
               <div className='flex  flex-wrap sm:text-black md:text-white'>
                    <div className='flex flex-col items-center'>
                        <img src="/car.webp" alt="Car Insurance" className='w-32 h-2w-32 mb-2' />
                    </div>
                   
                </div>
                <h1 className='text-5xl font-bold mb-4'>Cheap Ontario <span className='text-black'>Car Insurance</span>Quotes </h1>
                <p className='text-2xl mb-4'>Ontario drivers save $877* on average by comparing car insurance</p>
                <p className='text-2xl mb-4'>quotes on RATESDOTCA.</p>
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
            <section className='w-full py-10  bg-[#FF0000]'>
            <div className='text-center'>
                <p className='text-3xl mb-6 font-semibold text-white'>Compare car insurance quotes from companies across Canada</p>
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



        {/* OntarioTableOfContents section */}
        <OntarioTableOfContents/>

        {/* CarInsurancePage section */}
        <CarInsurancePage/>


        {/* CarInsuranceCostPage section  */}
        <CarInsuranceCostPage/>


        {/* AutoInsuranceTable section */}
        <AutoInsuranceTable/>

        {/* RecentQuotesSection section */}
        <RecentQuotesSection/>

        {/* CarouselSection */}
        <CarouselSection/>

        <OntarioCarFAQItem/>

        {/* OntarioCheapestInsurance section  */}
        <OntarioCheapestInsurance/>

       
        {/*  */}
        <AwardsSectionSlider/>
        

        {/* AwardsSlider section */}
        <OntarioAwardsSlider/>

        <InsuranceProvidersRanking/>


        {/* CarInsuranceTable section */}
        <CarInsuranceTable/>

            
        <OntarioInsuranceStats/>

        <FullWidthSection/>

        <ProfileCard/>

        <LatestArticlesSection/>

        <InsuranceRates/>

        <Footer/>

    </div>
  )
}

export default page
