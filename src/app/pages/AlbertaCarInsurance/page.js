import AlbertaAwardsSectionSlider from "@/app/components/AlbertaCarInsurance/AlbertaAwardsSection";
import AlbertaAwardsSlider from "@/app/components/AlbertaCarInsurance/AlbertaAwardsSilder";
import AlbertaCityInsuranceRates from "@/app/components/AlbertaCarInsurance/AlbertaCityInsuranceRates";
import AlbertaFAQItem from "@/app/components/AlbertaCarInsurance/AlbertaFAQItem";
import AlbertaInsuranceCost from "@/app/components/AlbertaCarInsurance/AlbertaInsuranceCost";
import AlbertaInsuranceCost2 from "@/app/components/AlbertaCarInsurance/AlbertaInsuranceCost2";
import AlbertaInsuranceCoverageTable from "@/app/components/AlbertaCarInsurance/AlbertaInsuranceCoverageTable";
import AlbertaInsuranceInfo from "@/app/components/AlbertaCarInsurance/AlbertaInsuranceInfo";
import AlbertaInsurancePremiumComparison from "@/app/components/AlbertaCarInsurance/AlbertaInsurancePremiumComparison";
import AlbertaInsuranceQuotes from "@/app/components/AlbertaCarInsurance/AlbertaInsuranceQuotes";
import AlbertaInsuranceTips from "@/app/components/AlbertaCarInsurance/AlbertaInsuranceTips";
import AlbertaPolicyLimits from "@/app/components/AlbertaCarInsurance/AlbertaPolicyLimits";
import AlbertaTableOfContents from "@/app/components/AlbertaCarInsurance/AlbertaTableOfContents";
import AwardsSectionSlider from "@/app/components/CarInsuranceComponents/AwardsSection";
import AwardsSlider from "@/app/components/CarInsuranceComponents/AwardsSilder";
import InsuranceRates from "@/app/components/CarInsuranceComponents/InsuranceRates";
import LatestArticlesSection from "@/app/components/CarInsuranceComponents/LatestArticlesSection";
import CarouselSection from "@/app/components/LandingPageComponents/CarouselSection";
import Footer from "@/app/components/LandingPageComponents/Footer";
import Header from "@/app/components/LandingPageComponents/Header";
import ProfileCard from "@/app/components/OntarioCarInsurance/ProfileCard";
import React from "react";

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
          <h1 className="text-5xl font-bold mb-4">
            Cheap Alberta <span className="text-black">Car Insurance</span>
            Quotes{" "}
          </h1>
          <p className="text-2xl mb-4">
          Compare and save hundreds of dollars on Alberta car insurance with
          </p>
          <p className="text-2xl mb-4">RATESDOTCA. Get a better rate.</p>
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
          Compare Alberta insurance quotes from top providers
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



    {/* Alberta Table of ContentSection */}
    
    <AlbertaTableOfContents/>

    {/* AlbertaInsuranceInfo section  */}
    <AlbertaInsuranceInfo/>

    {/* AlbertaInsuranceCoverageTable section */}
    <AlbertaInsuranceCoverageTable/>

    {/* AlbertaPolicyLimits section */}
    <AlbertaPolicyLimits/>

    {/* AlbertaInsuranceQuotes section */}
    <AlbertaInsuranceQuotes/>

    <CarouselSection/>

    <AlbertaInsuranceCost/>


    {/* AlbertaCityInsuranceRates section */}
    <AlbertaCityInsuranceRates/>

    <AlbertaInsuranceCost2/>

    <AlbertaAwardsSectionSlider/>

    <AlbertaAwardsSlider/>


    <AlbertaInsuranceTips/>

    <AlbertaFAQItem/>


    <AlbertaInsurancePremiumComparison/>


    <ProfileCard/>
    <LatestArticlesSection/>
    <InsuranceRates/>
    <Footer/>

    </div>
  );
};

export default page;
