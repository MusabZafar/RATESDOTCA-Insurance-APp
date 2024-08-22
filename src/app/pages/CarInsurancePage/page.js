
import AwardsSection from '@/app/components/CarInsuranceComponents/AwardsSection'
import AwardsSlider from '@/app/components/CarInsuranceComponents/AwardsSilder'
import CarFAQItem from '@/app/components/CarInsuranceComponents/CarFAQItem'
import CarInsuranceCoverage from '@/app/components/CarInsuranceComponents/CarInsuranceCoverage'
import CheapestInsurance from '@/app/components/CarInsuranceComponents/CheapestInsurance'
import CompareInsuranceQuotes from '@/app/components/CarInsuranceComponents/CompareInsuranceQuotes'
import CompareRatesSection from '@/app/components/CarInsuranceComponents/CompareRatesSection'
import ContentSection from '@/app/components/CarInsuranceComponents/ContentSection'
import FactorsSection from '@/app/components/CarInsuranceComponents/FactorsSection'
import HowToUseSection from '@/app/components/CarInsuranceComponents/HowToUseSection'
import InsurancePremiumTable from '@/app/components/CarInsuranceComponents/InsurancePremiumTable'
import InsuranceProviders from '@/app/components/CarInsuranceComponents/InsuranceProviders'
import InsuranceQuoteTable from '@/app/components/CarInsuranceComponents/InsuranceQuoteTable'
import InsuranceQuoteTypes from '@/app/components/CarInsuranceComponents/InsuranceQuoteTypes'
import InsuranceRates from '@/app/components/CarInsuranceComponents/InsuranceRates'
import InsuranceSection from '@/app/components/CarInsuranceComponents/InsuranceSection'
import LatestArticlesSection from '@/app/components/CarInsuranceComponents/LatestArticlesSection'
import RecentQuotesSection from '@/app/components/CarInsuranceComponents/RecentQuotesSection'
import TableOfContents from '@/app/components/CarInsuranceComponents/TableOfContents'
import CarouselSection from '@/app/components/LandingPageComponents/CarouselSection'
import Footer from '@/app/components/LandingPageComponents/Footer'
import Header from '@/app/components/LandingPageComponents/Header'
import React from 'react'

const page = () => {
  return (
    <div className="flex flex-col justify-center">
      <Header />
    {/* Section 1 starts from here */}
    <section className="relative w-full h-auto ">
        {/* Content on top of SVG */}
        <div className="relative flex flex-col items-center justify-center z-0 text-center text-white p-10 bg-[#FF0000]">
          {/* Icons and labels */}
          <div className="flex  flex-wrap sm:text-black md:text-white">
            <div className="flex flex-col items-center">
              <img
                src="/car.webp"
                alt="Car Insurance"
                className="w-32 h-2w-32 mb-2"
              />
            </div>
          </div>
          <h1 className="text-5xl font-bold mb-4">Compare Canadian
             <span className="text-black"> Car Insurance </span>
             Quotes
          </h1>
          <p className="text-5xl mb-4 font-bold">
          Online
          </p>
          <p className="text-2xl mb-4">Drivers save $882* on average on car insurance with RATESDOTCA.</p>
          {/* Postal Code Input and Button */}
          <div className="flex flex-col items-center mt-4">
            <input
              type="text"
              placeholder="Postal Code"
              className="px-4 py-2 rounded-lg mb-4"
            />
            <button className="bg-gradient-to-r from-pink-600 to-red-600 text-white font-bold py-2 px-6 rounded-lg shadow-md">
              Get My Quote
            </button>
          </div>
        </div>
      </section>

      {/* Additional content below SVG */}
      <section className="w-full py-10  bg-[#FF0000]">
        <div className="text-center mb-24">
          <p className="text-3xl mb-6 font-semibold text-white">
          Compare car insurance quotes from companies across Canada
          </p>
          <div className="flex justify-center space-x-4 flex-wrap md:space-x-36 items-center">
            <img src="/BM1.svg" alt="CAA" className="h-10" />
            <img src="/BM2.webp" alt="Pembridge" className="h-3" />
            <img src="/BM3.svg" alt="Economical Insurance" className="h-10" />
            <img src="/BM4.webp" alt="Travelers" className="h-10" />
          </div>
        </div>
      </section>

      {/* Full list of providers */}

      <section className="flex justify-center items-center py-8">
        <button className="border border-red-500 text-red-500 py-2 px-6 rounded-full font-semibold hover:bg-red-500 hover:text-white transition duration-300">
          Full list of providers
        </button>
      </section>


        {/* Table of contents */}
        <TableOfContents/>

        {/* COnnection section  */}
        <ContentSection/>

        {/* Factors Section */}
        <FactorsSection/>

        {/* How to use section */}
        <HowToUseSection/>

        {/* Carousel Section */}
        <CarouselSection/>

        {/* RecentQuotes Section */}
        <RecentQuotesSection/>

        {/* Award Section */}
        <AwardsSection/>


        {/* Award Section  slider */}
        <AwardsSlider/>

        {/* InsuranceProviders section */}
        <InsuranceProviders/>


        {/* CompareInsuranceQuotes section */}
        <CompareInsuranceQuotes/>

        {/* InsuranceQuoteTypes section  */}
        <InsuranceQuoteTypes/>
        
        {/* CarInsuranceCoverage section */}
        <CarInsuranceCoverage/>
        
        {/* Insurance Section  */}
        <InsuranceSection/>
        
        {/* InsurancePremiumTable section */}
        <InsurancePremiumTable/>

        {/* InsuranceQuoteTable section */}
        <InsuranceQuoteTable/>

        {/* CheapestInsurance section  */}
        <CheapestInsurance/>

        {/* CarFAQItem section  */}
        <CarFAQItem/>

        {/* CompareRatesSection */}
        <CompareRatesSection/>

        {/* LatestArticlesSection  */}
        <LatestArticlesSection/>


        <InsuranceRates/>

        <Footer/>

        
    </div>
  )
}

export default page
