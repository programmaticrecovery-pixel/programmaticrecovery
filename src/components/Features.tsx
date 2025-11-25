

import React from 'react';
import { ShieldCheck, Wallet, Headphones, RefreshCw, Sliders, Rocket } from 'lucide-react';

const featuresData = [
  {
    title: "Safe & Secure",
    description: "We use state-of-the-art security measures to ensure that your recovered assets are protected and returned to you securely.",
    icon: <ShieldCheck className="w-10 h-10 text-white" strokeWidth={1.5} />,
  },
  {
    title: "Wallet Integration",
    description: "Once recovered, your cryptocurrencies can be directly transferred to your preferred wallet without any hassle.",
    icon: <Wallet className="w-10 h-10 text-white" strokeWidth={1.5} />,
  },
  {
    title: "Experts Support",
    description: "Our team of experts is available 24/7 to assist you with any questions or concerns you may have during the recovery process.",
    icon: <Headphones className="w-10 h-10 text-white" strokeWidth={1.5} />,
  },
  {
    title: "Efficient Recovery",
    description: "Our streamlined process ensures that your cryptocurrencies are recovered as quickly and efficiently as possible.",
    icon: <RefreshCw className="w-10 h-10 text-white" strokeWidth={1.5} />,
  },
  {
    title: "Detailed Reporting",
    description: "Receive detailed reports on the recovery process, giving you complete transparency and peace of mind.",
    icon: <Sliders className="w-10 h-10 text-white" strokeWidth={1.5} />,
  },
  {
    title: "Metasploit Integration",
    description: "Our advanced Metasploit integration enhances the security and efficiency of the recovery process, ensuring top-notch results.",
    icon: <Rocket className="w-10 h-10 text-white" strokeWidth={1.5} />,
  },
];

const FeaturesSection = () => {
  return (

    <section className="w-full py-20 bg-gradient-to-r from-[#2c24b3] to-[#20c4a6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-semibold text-white mb-6">
            Our Features
          </h2>
          <p className="text-white text-base md:text-lg max-w-3xl mx-auto leading-relaxed font-light opacity-90">
            We specialize in recovering lost cryptocurrencies, ensuring your digital assets are safe and secure.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {featuresData.map((feature, index) => (
            <div key={index} className="flex flex-col items-start text-left group">
              <div className="flex flex-row items-start gap-4">
                {/* Icon */}
                <div className="flex-shrink-0 mt-1">
                  {feature.icon}
                </div>
                
                {/* Text Content */}
                <div className="flex flex-col">
                  <h3 className="text-xl font-medium text-white mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-white/80 text-sm leading-relaxed mb-4 font-light">
                    {feature.description}
                  </p>
                  <a 
                    href="#readmore" 
                    className="text-white text-sm underline decoration-1 underline-offset-4 hover:text-gray-200 transition-colors"
                  >
                    Readmore
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default React.memo(FeaturesSection);