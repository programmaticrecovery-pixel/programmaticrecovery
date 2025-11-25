

import React from 'react';
import { Globe, BarChart3, TrendingUp, UserCheck } from 'lucide-react';

const statsData = [
  {
    id: 1,
    value: "46",
    label: "SUPPORT COUNTRIES",
    icon: <Globe className="w-24 h-24 text-white opacity-10 absolute right-0 top-0 -mr-4 -mt-2" strokeWidth={1} />,
  },
  {
    id: 2,
    value: "8K",
    label: "TRANSACTIONS PER HOUR",
    icon: <BarChart3 className="w-24 h-24 text-white opacity-10 absolute right-0 top-0 -mr-4 -mt-2" strokeWidth={1} />,
  },
  {
    id: 3,
    value: "5B",
    label: "LARGEST RECOVERED TRANSACTIONS",
    icon: <TrendingUp className="w-24 h-24 text-white opacity-10 absolute right-0 top-0 -mr-4 -mt-2" strokeWidth={1} />,
  },
  {
    id: 4,
    value: "10",
    label: "YEARS OF EXPERIENCE",
    icon: <UserCheck className="w-24 h-24 text-white opacity-10 absolute right-0 top-0 -mr-4 -mt-2" strokeWidth={1} />,
  },
];

const StatsSection = () => {
  return (
    <section className="w-full py-16 bg-gradient-to-r from-[#2c24b3] to-[#20c4a6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {statsData.map((stat) => (
            <div key={stat.id} className="relative flex items-center p-4 overflow-hidden">
              {/* Background Icon */}
              {stat.icon}
              
              {/* Content */}
              <div className="relative z-10 flex items-center gap-4">
                <span className="text-5xl md:text-6xl font-light text-[#20c4a6]">{stat.value}</span>
                <span className="text-white text-sm font-medium uppercase leading-tight tracking-wide max-w-[100px]">
                  {stat.label}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default React.memo(StatsSection);