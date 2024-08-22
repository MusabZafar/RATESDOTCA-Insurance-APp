"use client"
import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

const Header = () => {
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    {
      name: 'Car Insurance',
      dropdownItems: [
        { label: 'Car Insurance', href: '/pages/CarInsurancePage' },
        { label: 'Ontario Car Insurance', href: '/pages/OntarioCarInsurance' },
        { label: 'Alberta Car Insurance', href: '/pages/AlbertaCarInsurance' },
        { label: 'Quebec Car Insurance', href: '/pages/QuebecCarInsurance' },
        { label: 'Bundle Home & Car Insurance', href: '/pages/HomeAndCarInsurance' }
      ],
      image: { src: '/cartoonlogo.png', alt: 'Ratesbot', text: 'Automated car insurance shopping' },
      href: '/CarInsuranceComponents'
    },
    {
      name: 'Home Insurance',
      dropdownItems: [
        { label: 'Home Insurance', href: '/home-insurance' },
        { label: 'Alberta Home Insurance', href: '/alberta-home-insurance' },
        { label: 'Condo Insurance', href: '/condo-insurance' },
        { label: 'Tenant Insurance', href: '/tenant-insurance' },
        { label: 'Ontario Home Insurance', href: '/ontario-home-insurance' },
        { label: 'BC Home Insurance', href: '/bc-home-insurance' },
        { label: 'Contents Insurance', href: '/contents-insurance' }
      ],
    },
    {
      name: 'Travel Insurance',
      dropdownItems: [
        { label: 'Travel Insurance', href: '/travel-insurance' },
        { label: 'Visitors to Canada', href: '/visitors-to-canada' },
        { label: 'International Students Travel Insurance', href: '/international-students-travel-insurance' },
        { label: 'Super Visa', href: '/super-visa' },
        { label: 'Snowbird Insurance', href: '/snowbird-insurance' }
      ],
    },
    {
      name: 'Mortgage Rates',
      dropdownItems: [
        { label: 'Best Mortgage Rates', href: '/best-mortgage-rates' },
        { label: 'Alberta Mortgage Rates', href: '/alberta-mortgage-rates' },
        { label: 'Ontario Mortgage Rates', href: '/ontario-mortgage-rates' },
        { label: 'British Columbia Mortgage Rates', href: '/british-columbia-mortgage-rates' }
      ],
    },
    {
      name: 'More Options',
      dropdownItems: [
        { label: 'BANKING', href: '/banking' },
        { label: 'Bank Accounts', href: '/bank-accounts' },
        { label: 'Chequing Accounts', href: '/chequing-accounts' },
        { label: 'Savings Accounts', href: '/savings-accounts' },
        { label: 'TFSAs', href: '/tfsas' },
        { label: 'Special Offers', href: '/special-offers' },
        { label: 'INVESTING', href: '/investing' },
        { label: 'GICs', href: '/gics' },
        { label: 'RRSPs', href: '/rrsps' },
        { label: 'COMMERCIAL INSURANCE', href: '/commercial-insurance' },
        { label: 'Commercial Auto', href: '/commercial-auto' },
        { label: 'Commercial Property', href: '/commercial-property' },
        { label: 'LIFE INSURANCE', href: '/life-insurance' },
        { label: 'Life Insurance', href: '/life-insurance' },
        { label: 'OTHER PRODUCTS', href: '/other-products' },
        { label: 'Motorcycle Insurance', href: '/motorcycle-insurance' }
      ],
    },
    {
      name: 'Resources',
      dropdownItems: [
        { label: 'CAR INSURANCE RESOURCES', href: '/car-insurance-resources' },
        { label: 'Rates by Location', href: '/rates-by-location' },
        { label: 'Insurance Guides', href: '/insurance-guides' },
        { label: 'Insurance Calculator', href: '/insurance-calculator' },
        { label: 'Ontario Rate Tracker', href: '/ontario-rate-tracker' },
        { label: 'Alberta Rate Tracker', href: '/alberta-rate-tracker' },
        { label: 'HOME INSURANCE RESOURCES', href: '/home-insurance-resources' },
        { label: 'Rates by Location', href: '/home-insurance-rates-by-location' },
        { label: 'Home Insurance Guides', href: '/home-insurance-guides' },
        { label: 'MORTGAGE RESOURCES', href: '/mortgage-resources' },
        { label: 'Mortgage Calculators', href: '/mortgage-calculators' },
        { label: 'Mortgage Guides', href: '/mortgage-guides' },
        { label: 'Mortgage Report 2024', href: '/mortgage-report-2024' },
        { label: 'CREDIT CARD RESOURCES', href: '/credit-card-resources' },
        { label: 'Credit Card Guides', href: '/credit-card-guides' }
      ],
    },
  ];

  return (
    <header className="bg-white border-b border-gray-200 p-3 z-20">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <Link href="/" className="text-2xl font-extrabold text-red-600">
              RATES<span className="text-black font-extrabold">DOT</span>CA
            </Link>
          </div>
          <nav className="hidden md:flex">  
            {navItems.map((item, index) => (
              <div
                key={index}
                className="relative"
                onMouseEnter={() => setActiveDropdown(index)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <button className="px-3 py-2 text-sm font-medium text-gray-700 hover:text-red-600">
                  {item.name}
                </button>
                {activeDropdown === index && item.dropdownItems.length > 0 && (
                  <div className="absolute z-10 left-0 mt-2 w-full min-w-max bg-white border border-gray-200 rounded-md shadow-lg">
                    <div className="grid grid-cols-3 gap-4 p-4">
                      {item.dropdownItems.map((dropdownItem, dropdownIndex) => (
                        <Link key={dropdownIndex} href={dropdownItem.href} className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                          {dropdownItem.label}
                        </Link>
                      ))}
                    </div>
                    {item.image && (
                      <div className="mt-4 p-4 border-t border-gray-200 flex items-center">
                        <Image src={item.image.src} alt={item.image.alt} width={70} height={70} />
                        <div className="ml-3">
                          <p className="font-bold">{item.image.alt}</p>
                          <p className="text-sm text-gray-500">{item.image.text}</p>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </nav>
          <div className="flex items-center">
            <button className="p-2 md:hidden" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
              <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
              </svg>
            </button>
            <button className="p-2">
              <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>
          </div>
        </div>
      </div>
      {/* Mobile menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <div className="mb-4">
              <input type="text" placeholder="Search RATESDOT.CA" className="w-full p-2 border border-gray-300 rounded-md" />
            </div>
            {navItems.map((item, index) => (
              <div key={index} className="py-2">
                <button
                  className="flex justify-between items-center w-full text-left px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50"
                  onClick={() => setActiveDropdown(activeDropdown === index ? null : index)}
                >
                  {item.name}
                  <span>{activeDropdown === index ? '-' : '+'}</span>
                </button>
                {activeDropdown === index && (
                  <div className="pl-4 mt-2 space-y-2">
                    {item.dropdownItems.map((dropdownItem, dropdownIndex) => (
                      <Link key={dropdownIndex} href={dropdownItem.href} className="block px-3 py-2 rounded-md text-base font-medium text-gray-500 hover:text-gray-900 hover:bg-gray-50">
                        {dropdownItem.label}
                      </Link>
                    ))}
                    {item.image && (
                      <div className="mt-4 flex items-center">
                        <Image src={item.image.src} alt={item.image.alt} width={50} height={50} />
                        <div className="ml-3">
                          <p className="font-bold">{item.image.alt}</p>
                          <p className="text-sm text-gray-500">{item.image.text}</p>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
