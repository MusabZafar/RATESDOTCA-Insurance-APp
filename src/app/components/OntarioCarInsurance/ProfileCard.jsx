import Image from 'next/image';
import React from 'react';
import { FaLinkedin, FaEnvelope } from 'react-icons/fa';

const ProfileCard = () => {
  return (
    <div className="max-w-6xl mx-auto my-10 p-6 md:p-10 bg-white rounded-lg shadow-md flex flex-col md:flex-row items-center">
      {/* Profile Image */}
      <div className="w-28 h-28 md:w-32 md:h-32 rounded-full overflow-hidden flex-shrink-0 mb-4 md:mb-0 md:mr-6 flex flex-col">
        <Image
          src="/Alex.webp"  // Replace this with your actual image path
          alt="Alexandra Bosanac"
          width={128}
          height={128}
          objectFit="cover"
          className="rounded-full"
        />
        
      </div>

      {/* Content */}
      <div className="flex-grow">
        {/* Header */}
        <h3 className="text-xl font-bold mb-2">Alexandra Bosanac, Content Manager</h3>
        <p className="text-gray-600 mb-4">
          Alexandra Bosanac has been a content manager for RATESDOTCA since 2021, specializing in auto insurance. She began covering auto insurance in 2017. Alexandra has a bachelor's degree in journalism from Toronto Metropolitan University. Before joining the RATESDOTCA editorial team, she reported for the Canadian Business, the Toronto Star, the National Post, and the CBC.
        </p>

        {/* Social Icons */}
        <div className="flex items-center space-x-4 mb-4">
          <a href="#" className="text-red-500 hover:text-red-700">
            <FaLinkedin size={24} />
          </a>
          <a href="#" className="text-red-500 hover:text-red-700">
            <FaEnvelope size={24} />
          </a>
        </div>

        {/* Info Sections */}
        <div className="flex flex-wrap justify-between text-center md:text-left ">
          <div className="w-full md:w-1/3 mb-4">
            <h4 className="font-semibold mb-2">Experience</h4>
            <ul>
              <li>Car Insurance</li>
            </ul>
          </div>
          <div className="w-full md:w-1/3 mb-4">
            <h4 className="font-semibold mb-2">Education</h4>
            <ul>
              <li>Bachelor of Journalism, Toronto Metropolitan University</li>
            </ul>
          </div>
          <div className="w-full md:w-1/3 mb-4">
            <h4 className="font-semibold mb-2">Featured in</h4>
            <ul>
              <li>Investigative researcher at CBC</li>
              <li>Breaking news reporter at Toronto Star</li>
              <li>General assignment reporter at National Post</li>
              <li>Writer at Canadian Business</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileCard;
