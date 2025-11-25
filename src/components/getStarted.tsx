


import React from 'react';
import { Wallet, CreditCard, Globe, ChevronDown } from 'lucide-react';

const steps = [
  {
    id: 1,
    title: "Contact Support",
    description: "Reach out to our support team with details about the cryptocurrency you need to recover.",
    icon: <Wallet className="w-10 h-10 text-white" strokeWidth={1.5} />,
  },
  {
    id: 2,
    title: "Provide Details",
    description: "Provide the necessary details and make the required payment to initiate the recovery process.",
    icon: <CreditCard className="w-10 h-10 text-white" strokeWidth={1.5} />,
  },
  {
    id: 3,
    title: "Wait for Completion",
    description: "Our experts will work on recovering your assets. Sit back and relax while we do the job.",
    icon: <Globe className="w-10 h-10 text-white" strokeWidth={1.5} />,
  },
];

// SVG component for the curved dashed arrow
const CurvedArrow = () => (
  <svg 
    className="hidden lg:block absolute top-1/2 -right-2/3 w-full h-12 text-blue-700/60 transform -translate-y-full pointer-events-none" 
    viewBox="0 0 100 50" 
    preserveAspectRatio="none"
    fill="none"
  >
    <path 
      d="M0,45 Q50,-10 100,45" 
      stroke="currentColor" 
      strokeWidth="1.5" 
      strokeDasharray="4 4" 
      fill="none"
      markerEnd="url(#arrowhead)"
    />
    <defs>
      <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
        <polygon points="0 0, 10 3.5, 0 7" fill="currentColor" />
      </marker>
    </defs>
  </svg>
);

const GetStartedSection = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Heading */}
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-semibold text-[#1e3a8a] mb-6">
            Get Started With Crypto Recovery
          </h2>
          <p className="text-gray-500 text-lg">
            Recover your lost cryptocurrencies with our simple and efficient process.
          </p>
        </div>

        
        <div className="relative grid grid-cols-1 md:grid-cols-1 lg:grid-cols-3 gap-12">
          {steps.map((step, index) => (
            <div key={step.id} className="relative flex flex-col items-center text-center group process-container">

              {index !== steps.length - 1 && (
                <div className="lg:hidden my-4 text-blue-300">
                  <ChevronDown className="w-8 h-8 animate-bounce" />
                </div>
              )}

              {/* Card Content */}
              <div className="relative z-10 bg-white p-8 rounded-2xl shadow-[0_10px_40px_-10px_rgba(0,0,0,0.08)] border border-gray-100 hover:shadow-xl transition-shadow duration-300 flex flex-col items-center h-full max-w-sm w-full">
                
                {/* Icon Container with Gradient */}
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center mb-8 shadow-lg transform group-hover:scale-110 transition-transform duration-300">
                  {step.icon}
                </div>

                <h3 className="text-xl font-bold text-[#1e3a8a] mb-4">
                  {step.title}
                </h3>
                
                <p className="text-gray-500 leading-relaxed text-sm">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default React.memo(GetStartedSection);