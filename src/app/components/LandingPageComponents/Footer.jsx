import React from 'react';
import Image from 'next/image';
import mail from "/public/mail.png"

const Footer = () => {
  return (
    <footer className="bg-white py-10">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 flex flex-wrap justify-between items-start">
        {/* Newsletter Section */}
        <div className="w-full md:w-1/2 lg:w-1/3 mb-8 lg:mb-0 relative md:right-14 bottom-2">
          <div className="flex items-center mb-4">
            <div className="text-red-500 text-4xl">
              <span className="material-icons"><Image src={mail} alt='error' height={40} width={40}/></span>
            </div>
            <h3 className="ml-4 text-2xl font-semibold text-gray-800">Subscribe to our newsletter</h3>
          </div>
          <p className="text-gray-600 mb-4">
            Stay on top of our latest offers, relevant news, and tips!
          </p>
          <div className="flex">
            <input
              type="email"
              placeholder="name@example.com"
              className="px-4 py-2 border border-gray-300 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-red-500 flex-grow"
            />
            <button className="bg-red-500 text-white font-semibold py-2 px-6 rounded-r-lg">
              Sign Up
            </button>
          </div>
          <p className="text-xs text-gray-500 mt-2">
            Yes, I’d like to receive offers and newsletters via email from RATESDOTCA. I may unsubscribe at any time.
          </p>
        </div>

        {/* Footer Links */}
        <div className="w-full md:w-1/2 lg:w-2/3 flex flex-wrap justify-between">
          <div className="w-1/2 md:w-1/4 mb-8">
            <h4 className="font-semibold text-gray-800 mb-2">Our Company</h4>
            <ul className="text-gray-600">
              <li className="mb-2"><a href="#">About Us</a></li>
              <li className="mb-2"><a href="#">Careers</a></li>
              <li className="mb-2"><a href="#">Contact Us</a></li>
              <li className="mb-2"><a href="#">Media</a></li>
            </ul>
          </div>
          <div className="w-1/2 md:w-1/4 mb-8">
            <h4 className="font-semibold text-gray-800 mb-2">News & Resources</h4>
            <ul className="text-gray-600">
              <li className="mb-2"><a href="#">News & Resources</a></li>
              <li className="mb-2"><a href="#">Affiliates & Partners</a></li>
              <li className="mb-2"><a href="#">Français</a></li>
              <li className="mb-2"><a href="#">Corporate</a></li>
            </ul>
          </div>
          <div className="w-full md:w-1/2 lg:w-1/4 mb-8">
            <h4 className="font-semibold text-gray-800 mb-2">Social</h4>
            <ul className="text-gray-600">
              <li className="mb-2"><a href="#">Instagram</a></li>
              <li className="mb-2"><a href="#">Facebook</a></li>
              <li className="mb-2"><a href="#">Twitter</a></li>
              <li className="mb-2"><a href="#">YouTube</a></li>
            </ul>
          </div>
          <div className="w-full md:w-1/2 lg:w-1/4">
            <h4 className="font-semibold text-gray-800 mb-2">RATESDOTCA</h4>
            <p className="text-gray-600 mb-2">
              225 King St W, Suite 1000, Toronto, ON, M5V 3M2
            </p>
            <p className="text-gray-600 mb-2">
              300 Lincoln St. Unit 22, Welland, ON L3B 4N4
            </p>
            <p className="text-gray-600 mb-2">
              <span>📞</span> 1-844-726-0907
            </p>
            <p className="text-gray-600 mb-2">
              <span>📧</span> support@rates.ca
            </p>
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="bg-gradient-to-r from-pink-600 to-red-600 py-4 mt-8">
        <div className="text-center text-white text-sm">
          <p>© 2024 RATESDOTCA | a RATESDOTCA Group Ltd. company. All Rights Reserved.</p>
          <div className="flex justify-center space-x-4 mt-2">
            <a href="#" className="hover:text-gray-300">Terms of Use</a>
            <span>|</span>
            <a href="#" className="hover:text-gray-300">Security</a>
            <span>|</span>
            <a href="#" className="hover:text-gray-300">Accessibility</a>
            <span>|</span>
            <a href="#" className="hover:text-gray-300">Privacy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
