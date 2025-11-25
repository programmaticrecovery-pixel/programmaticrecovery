

import React from 'react';
import Image from 'next/image'; 
import Link from 'next/link';


type SectionProps = {
    image: string;
    title: string;
    titleSub?: string;
    firstParagraph: string;
    secondParagraph: string;
    thirdParagraph: string;
    buttonText?: string;
    buttonLink?: string;
}


const CryptoRecoverySection = ({image, title, titleSub, firstParagraph, secondParagraph, thirdParagraph, buttonText, buttonLink}: SectionProps) => {
  return (
    <section className="py-16 px-4 md:px-8 lg:px-16 bg-white flex justify-center">
      <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        
        <div className="flex justify-center lg:justify-start">

          <Image
            src={image}
            alt="Illustration of a team recovering cryptocurrencies"
            width={600} 
            height={400} 
            layout="responsive" 
            className="rounded-lg shadow-lg" 
          />
        </div>

        {/* Right Side: Text Content */}
        <div className="flex flex-col text-center lg:text-left">
          <h2 className="text-3xl md:text-4xl font-extrabold text-blue-800 leading-tight mb-6">
            {title}: <span className="text-gray-700">{titleSub}</span>
          </h2>

          <p className="text-lg text-gray-700 leading-relaxed mb-4">
            {firstParagraph}
          </p>

          <p className="text-base text-gray-600 leading-relaxed mb-6">
            {secondParagraph}
          </p>

          <p className="text-base text-gray-600 leading-relaxed mb-8">
            {thirdParagraph}
          </p>

          {/* Read More Button */}
          {buttonText && buttonLink && (
          <div className="flex justify-center lg:justify-start">
            <Link
              href={buttonLink} // Link to your full "About Us" or "Services" page
              className="inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-full text-white bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 transition duration-300 ease-in-out shadow-md"
            >
              {buttonText}
            </Link>
          </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default React.memo(CryptoRecoverySection);